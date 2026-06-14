
const https = require('http');

const code = '005827';
const url = `http://fundgz.1234567.com.cn/js/${code}.js?rt=${Date.now()}`;

console.log(`Fetching ${url}...`);

const req = https.get(url, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        console.log('Response:', data);
        const match = data.match(/jsonpgz\((.*)\);/);
        if (match && match[1]) {
            try {
                const json = JSON.parse(match[1]);
                console.log('Parsed JSON:', json);
            } catch (e) {
                console.error('Parse error:', e);
            }
        } else {
            console.error('Regex match failed');
        }
    });
});

req.on('error', (e) => {
    console.error('Request error:', e);
});
