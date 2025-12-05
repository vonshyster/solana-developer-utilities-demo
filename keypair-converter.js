#!/usr/bin/env node
/**
 * Keypair Converter Utility
 * Converts Solana keypair JSON files to various formats
 */

const fs = require('fs');
const { Keypair } = require('@solana/web3.js');

// Check if bs58 is installed
let bs58;
try {
  bs58 = require('bs58');
} catch (e) {
  console.log('⚠️  bs58 module not found. Installing...\n');
  require('child_process').execSync('npm install bs58', { stdio: 'inherit' });
  bs58 = require('bs58');
}

function convertKeypair(keypairPath) {
  console.log('═══════════════════════════════════════════════════════');
  console.log(`Converting: ${keypairPath}`);
  console.log('═══════════════════════════════════════════════════════\n');

  // Load keypair
  if (!fs.existsSync(keypairPath)) {
    console.error(`❌ File not found: ${keypairPath}`);
    return;
  }

  const keypairJson = JSON.parse(fs.readFileSync(keypairPath, 'utf8'));
  const keypair = Keypair.fromSecretKey(Uint8Array.from(keypairJson));

  // Extract keys
  const publicKey = keypair.publicKey.toString();
  const privateKeyBytes = keypair.secretKey;
  const privateKeyBase58 = bs58.encode(privateKeyBytes);
  const privateKeyHex = Buffer.from(privateKeyBytes).toString('hex');

  // Display information
  console.log('📍 PUBLIC KEY (Wallet Address):');
  console.log('   ' + publicKey);
  console.log('   This is your wallet address - safe to share publicly\n');

  console.log('🔑 PRIVATE KEY FORMATS:\n');

  console.log('1. Base58 Format (for wallet import):');
  console.log('   ' + privateKeyBase58);
  console.log('   Use this to import into Phantom/Solflare\n');

  console.log('2. Hexadecimal Format:');
  console.log('   ' + privateKeyHex);
  console.log('   Alternative format, rarely used\n');

  console.log('3. Byte Array Format (current):');
  console.log('   [' + keypairJson.slice(0, 10).join(',') + '...' + keypairJson.slice(-3).join(',') + ']');
  console.log('   Your current JSON format\n');

  console.log('4. Private Key Only (first 32 bytes):');
  const privateKeyOnly = Array.from(privateKeyBytes.slice(0, 32));
  console.log('   [' + privateKeyOnly.slice(0, 10).join(',') + '...' + privateKeyOnly.slice(-3).join(',') + ']');
  console.log('   The secret portion only\n');

  console.log('═══════════════════════════════════════════════════════');
  console.log('⚠️  SECURITY WARNING');
  console.log('═══════════════════════════════════════════════════════');
  console.log('ALL formats above (except public key) give COMPLETE control');
  console.log('of this wallet. NEVER share with anyone!\n');

  // Offer to save
  const baseName = keypairPath.replace('.json', '');
  const base58File = `${baseName}-base58.txt`;
  const hexFile = `${baseName}-hex.txt`;
  const infoFile = `${baseName}-info.txt`;

  console.log('💾 Save to files? (y/n)');
  const readline = require('readline');
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  rl.question('> ', (answer) => {
    if (answer.toLowerCase() === 'y' || answer.toLowerCase() === 'yes') {
      // Save Base58
      fs.writeFileSync(base58File, privateKeyBase58);
      console.log(`✅ Base58 saved to: ${base58File}`);

      // Save Hex
      fs.writeFileSync(hexFile, privateKeyHex);
      console.log(`✅ Hex saved to: ${hexFile}`);

      // Save Info
      const info = `Solana Wallet Information
Generated: ${new Date().toISOString()}

Public Key (Wallet Address):
${publicKey}

Private Key (Base58):
${privateKeyBase58}

Private Key (Hex):
${privateKeyHex}

⚠️  KEEP THIS FILE SECURE - NEVER SHARE WITH ANYONE!
Anyone with this information has COMPLETE control of this wallet.
`;
      fs.writeFileSync(infoFile, info);
      console.log(`✅ Complete info saved to: ${infoFile}`);

      console.log('\n🔒 Make sure to secure these files!');
    } else {
      console.log('\nNo files saved.');
    }
    rl.close();
  });
}

// Check command line arguments
const args = process.argv.slice(2);

if (args.length === 0) {
  console.log('╔═══════════════════════════════════════════════════════╗');
  console.log('║         Solana Keypair Converter Utility             ║');
  console.log('╚═══════════════════════════════════════════════════════╝\n');
  console.log('Usage: node keypair-converter.js <keypair-file.json>\n');
  console.log('Examples:');
  console.log('  node keypair-converter.js payer-keypair.json');
  console.log('  node keypair-converter.js mint-keypair.json\n');
  console.log('Available keypairs in this directory:');

  // List JSON files
  const jsonFiles = fs.readdirSync('.')
    .filter(f => f.endsWith('-keypair.json') || f.endsWith('keypair.json'));

  if (jsonFiles.length > 0) {
    jsonFiles.forEach(f => console.log(`  - ${f}`));
  } else {
    console.log('  (none found)');
  }
  process.exit(0);
}

// Convert the specified keypair
convertKeypair(args[0]);
