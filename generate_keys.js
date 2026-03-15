const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicKeyEncoding: {
        type: 'spki',
        format: 'pem'
    },
    privateKeyEncoding: {
        type: 'pkcs8',
        format: 'pem'
    }
});

const dir = path.join('e:', 'Code', 'NgonNguMoi', 'Tuan5', 'NNPTUD-C3', 'keys');
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir);
}

fs.writeFileSync(path.join(dir, 'private.key'), privateKey);
fs.writeFileSync(path.join(dir, 'public.key'), publicKey);

console.log('Keys generated successfully in /keys folder');
