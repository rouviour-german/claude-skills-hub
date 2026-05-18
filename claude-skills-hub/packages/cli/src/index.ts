import { Command } from 'commander';

const program = new Command();

program
  .name('cskill')
  .description('The registry CLI for Claude Skills')
import { publish } from './commands/publish';
import { linkSkill } from './commands/link';

program.command('publish')
  .description('Publish a skill to the registry')
  .argument('[dir]', 'directory to publish', '.')
  .action(async (dir) => {
    await publish(dir);
  });

program.command('install')
  .description('Install a skill from the registry')
  .argument('<skill>', 'skill name with optional @version')
  .action(async (skill) => {
    console.log(`Installing ${skill}... (MVP Mock)`);
    // In real implementation:
    // 1. GET /v1/skills/{name}/{version}/tarball
    // 2. Unpack to current working directory or target (via link)
    console.log('Install mock complete.');
  });

program.command('link')
  .description('Link an installed skill to a target Claude environment')
  .argument('<skillName>', 'Name of the skill to link')
  .option('--to <target>', 'Target environment: claude-code|desktop|api-cwd', 'api-cwd')
  .action(async (skillName, options) => {
    await linkSkill(skillName, options.to);
  });

program.parse();
