const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function(file) {
        file = dir + '/' + file;
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(file));
        } else if (file.endsWith('page.tsx')) {
            results.push(file);
        }
    });
    return results;
}

const files = walk('e:/projects/online coach/front-end/app/admin/(dashboard)/coaching');

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    content = content.replace('import { Button } from "@/components/ui/Button";\nimport { Input } from "@/components/ui/Input";', 'import { Button, Input } from "@/components/ui";');
    fs.writeFileSync(file, content, 'utf8');
});
console.log('Fixed imports!');
