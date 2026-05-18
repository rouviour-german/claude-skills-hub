import * as fs from 'fs';
import * as path from 'path';
import * as tar from 'tar';
import chalk from 'chalk';
import { skillFrontmatterSchema } from '../../../schema/ts/skillSchema';

export async function publish(directory: string): Promise<void> {
  const targetDir = path.resolve(process.cwd(), directory);
  const skillMdPath = path.join(targetDir, 'SKILL.md');

  if (!fs.existsSync(skillMdPath)) {
    console.error(chalk.red(`Error: SKILL.md not found in ${targetDir}`));
    process.exit(1);
  }

  // A real implementation would parse YAML frontmatter here using gray-matter
  // For the MVP, we just assume the file exists and is parsable on the server.
  // We'll create a tarball of the directory.

  const tarballPath = path.join(process.cwd(), 'cskill-pack.tar.gz');
  console.log(chalk.blue(`Packing ${targetDir} into ${tarballPath}...`));
  
  await tar.c(
    {
      gzip: true,
      file: tarballPath,
      cwd: targetDir,
    },
    fs.readdirSync(targetDir)
  );

  console.log(chalk.green(`Tarball created successfully at ${tarballPath}`));

  // Real implementation: POST to /v1/publish using multipart/form-data
  console.log("Mocking POST to API...");
  // We'll stop here for the CLI MVP since the e2e test will orchestrate the real POST using httpx or similar for now to test the API directly if the CLI is just a shell for now, OR we can use fetch here.
  // Let's implement the fetch:
  
  const formData = new FormData();
  const fileBuffer = fs.readFileSync(tarballPath);
  formData.append('tarball', new Blob([fileBuffer]), 'cskill-pack.tar.gz');

  try {
    const res = await fetch('http://127.0.0.1:8000/v1/publish', {
      method: 'POST',
      body: formData as any,
    });
    
    const data = await res.json();
    if (!res.ok) {
      console.error(chalk.red(`Publish Failed: ${JSON.stringify(data)}`));
      process.exit(1);
    }
    
    console.log(chalk.green(`Successfully published! Hash: ${data.hash}`));
  } catch (err: any) {
    console.error(chalk.red(`Publish action crashed: ${err.message}`));
    process.exit(1);
  } finally {
    fs.unlinkSync(tarballPath); // Cleanup
  }
}
