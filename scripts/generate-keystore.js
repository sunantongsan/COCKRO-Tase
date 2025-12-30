const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

/**
 * Script สำหรับสร้าง Java Keystore (.jks) สำหรับ Android
 * หมายเหตุ: เครื่องที่รันต้องติดตั้ง Java JDK และมี 'keytool' ใน PATH
 */

const KEYSTORE_NAME = 'keystore.jks';
const ALIAS = 'cockro-key';
const PASSWORD = 'Dang.2519';
const DNAME = 'CN=Cockro Network, OU=Development, O=Cockro, L=Bangkok, S=Bangkok, C=TH';

function generateKeystore() {
  const filePath = path.join(__dirname, '..', KEYSTORE_NAME);

  if (fs.existsSync(filePath)) {
    console.log(`⚠️  File ${KEYSTORE_NAME} already exists. Skipping generation.`);
    return;
  }

  console.log(`🚀 Generating ${KEYSTORE_NAME}...`);
  console.log(`-----------------------------------`);

  const command = [
    'keytool',
    '-genkey',
    '-v',
    '-keystore', KEYSTORE_NAME,
    '-alias', ALIAS,
    '-keyalg', 'RSA',
    '-keysize', '2048',
    '-validity', '10000',
    '-storepass', PASSWORD,
    '-keypass', PASSWORD,
    '-dname', `"${DNAME}"`
  ].join(' ');

  try {
    execSync(command, { stdio: 'inherit', cwd: path.join(__dirname, '..') });
    console.log(`\n✅ SUCCESSFULLY CREATED: ${filePath}`);
    console.log(`🔑 Alias: ${ALIAS}`);
    console.log(`🔒 Password: ${PASSWORD}`);
    console.log(`-----------------------------------`);
    console.log(`💡 You can now run "eas build --platform android"`);
  } catch (error) {
    console.error('\n❌ ERROR GENERATING KEYSTORE:', error.message);
    console.log('\n💡 Tip: Ensure Java JDK is installed and "keytool" is in your system PATH.');
  }
}

generateKeystore();