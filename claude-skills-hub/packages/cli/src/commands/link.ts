import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';
import chalk from 'chalk';

type Target = 'claude-code' | 'desktop' | 'api-cwd';

export async function linkSkill(skillName: string, target?: Target): Promise<void> {
  const sourcePath = path.resolve(process.cwd(), 'skills', skillName);
  
  if (!fs.existsSync(sourcePath)) {
    // In a real flow, if it doesn't exist locally, we'd trigger an 'install' first
    console.error(chalk.red(`Error: Skill '${skillName}' not found locally. Please run 'cskill install ${skillName}' first.`));
    process.exit(1);
  }

  let finalTargetDir = '';

  switch (target) {
    case 'claude-code':
      // claude-code config path detection
      const ccConfigDir = os.platform() === 'win32' 
        ? path.join(os.homedir(), 'AppData', 'Roaming', 'Claude Code', 'skills')
        : path.join(os.homedir(), '.claude_code', 'skills');
      finalTargetDir = ccConfigDir;
      break;
    
    case 'desktop':
      const desktopDir = os.platform() === 'win32'
        ? path.join(os.homedir(), 'AppData', 'Roaming', 'Claude', 'skills')
        : path.join(os.homedir(), 'Library', 'Application Support', 'Claude', 'skills');
      finalTargetDir = desktopDir;
      break;

    case 'api-cwd':
    default:
      finalTargetDir = path.join(process.cwd(), '.claude', 'skills');
      break;
  }

  // Create target directory if it doesn't exist
  if (!fs.existsSync(finalTargetDir)) {
    fs.mkdirSync(finalTargetDir, { recursive: true });
  }

  const symlinkTarget = path.join(finalTargetDir, skillName);

  try {
    if (fs.existsSync(symlinkTarget)) {
      console.log(chalk.yellow(`Link already exists at ${symlinkTarget}, overwriting...`));
      fs.unlinkSync(symlinkTarget);
    }
    
    // Windows requires administrative privileges to create native symlinks by default unless using junctions
    fs.symlinkSync(sourcePath, symlinkTarget, 'junction');
    console.log(chalk.green(`✔ Linked successfully to ${target || 'api-cwd'}`));
    console.log(chalk.gray(`  Path: ${symlinkTarget}`));
  } catch (err: any) {
    console.error(chalk.red(`Failed to link skill: ${err.message}`));
    process.exit(1);
  }
}
