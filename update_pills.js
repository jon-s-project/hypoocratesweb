const fs = require('fs');
const path = require('path');

const solutionsDir = path.join(__dirname, 'src/app/solutions');

function updateFiles() {
  const folders = fs.readdirSync(solutionsDir);
  for (const folder of folders) {
    const pagePath = path.join(solutionsDir, folder, 'page.js');
    const cssPath = path.join(solutionsDir, folder, 'page.module.css');

    if (fs.existsSync(pagePath) && fs.existsSync(cssPath)) {
      // Update page.js
      let pageContent = fs.readFileSync(pagePath, 'utf8');
      const targetJS = `<strong>Interacts With:</strong> <span>{agent.interacts}</span>`;
      const replacementJS = `<strong>Interacts With:</strong>
                  {agent.interacts.split(', ').map((ai, idx) => (
                    <span key={idx} className={styles.aiPill}>{ai}</span>
                  ))}`;
      
      if (pageContent.includes(targetJS)) {
        pageContent = pageContent.replace(targetJS, replacementJS);
        fs.writeFileSync(pagePath, pageContent, 'utf8');
        console.log(`Updated ${pagePath}`);
      } else {
        console.log(`targetJS not found in ${pagePath}`);
      }

      // Update CSS
      let cssContent = fs.readFileSync(cssPath, 'utf8');
      
      const targetCSSClass = `.agentInteracts {`;
      const replacementCSSClass = `.agentInteracts {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;`;

      const targetCSSSpan = `.agentInteracts span {
  color: var(--primary-accent);
  font-weight: 500;
}`;
      const replacementCSSSpan = `.aiPill {
  display: inline-flex;
  align-items: center;
  padding: 0.2rem 0.6rem;
  background: rgba(7, 169, 150, 0.08);
  color: var(--primary-accent);
  border: 1px solid rgba(7, 169, 150, 0.25);
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.8rem;
}`;

      let updated = false;
      if (cssContent.includes(targetCSSSpan)) {
        cssContent = cssContent.replace(targetCSSSpan, replacementCSSSpan);
        updated = true;
      }
      if (cssContent.includes('.agentInteracts {\n  font-size: 0.85rem;')) {
         // modify to include flex styles.
         cssContent = cssContent.replace('display: inline-block;', 'display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.4rem;');
         updated = true;
      }

      if (updated) {
        fs.writeFileSync(cssPath, cssContent, 'utf8');
        console.log(`Updated ${cssPath}`);
      }
    }
  }
}

updateFiles();
