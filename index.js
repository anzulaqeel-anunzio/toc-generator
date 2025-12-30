#!/usr/bin/env node
// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel

/*
 * Developed for Anunzio International by Anzul Aqeel
 * Contact +971545822608 or +971585515742
 */

const fs = require('fs');
const path = require('path');
const chalk = require('chalk');
const { program } = require('commander');
const GithubSlugger = require('github-slugger');

program
    .version('1.0.0')
    .argument('<file>', 'Markdown file')
    .option('-i, --inject', 'Inject TOC between <!-- TOC --> markers', false)
    .option('-d, --depth <n>', 'Header depth to include', '3')
    .action((file, options) => {
        run(file, options);
    });

program.parse(process.argv);

function run(filePath, options) {
    const fullPath = path.resolve(process.cwd(), filePath);
    const slugger = new GithubSlugger();

    if (!fs.existsSync(fullPath)) {
        console.error(chalk.red(`File not found: ${fullPath}`));
        process.exit(1);
    }

    const content = fs.readFileSync(fullPath, 'utf8');
    const lines = content.split('\n');
    let toc = [];

    const headerRegex = /^(#{2,6})\s+(.*)$/;

    for (const line of lines) {
        const match = line.match(headerRegex);
        if (match) {
            const level = match[1].length;
            if (level > parseInt(options.depth)) continue;

            const title = match[2].trim();
            const slug = slugger.slug(title);
            const indent = '  '.repeat(level - 2); // Start at h2 = 0 indent

            toc.push(`${indent}- [${title}](#${slug})`);
        }
    }

    const tocContent = toc.join('\n');

    if (options.inject) {
        const startMarker = '<!-- TOC -->';
        const endMarker = '<!-- /TOC -->';

        const startIndex = content.indexOf(startMarker);
        const endIndex = content.indexOf(endMarker);

        if (startIndex !== -1 && endIndex !== -1) {
            const pre = content.substring(0, startIndex + startMarker.length);
            const post = content.substring(endIndex);
            const newContent = `${pre}\n${tocContent}\n${post}`;

            fs.writeFileSync(fullPath, newContent);
            console.log(chalk.green('TOC injected successfully!'));
        } else {
            console.error(chalk.yellow('Markers <!-- TOC --> and <!-- /TOC --> not found. Printing to console instead:'));
            console.log(tocContent);
        }
    } else {
        console.log(tocContent);
    }
}

// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel
