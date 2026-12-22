const {execFileSync} = require('child_process');

if (process.platform === 'darwin') {
  execFileSync('npx', ['react-native', 'spm'], {stdio: 'inherit'});
}
