# Solana Developer Utilities

Essential command-line utilities for Solana blockchain developers. These tools help with common development tasks like keypair management, format conversion, and wallet operations.

## 🚀 Features

- **Keypair Converter**: Convert Solana keypair files between multiple formats (Base58, Hex, Byte Array)
- **Security-Focused**: Built-in warnings and best practices for handling private keys
- **Interactive CLI**: User-friendly command-line interface with clear output
- **Multiple Export Formats**: Export keys in formats compatible with various wallets and tools

## 📦 Installation

```bash
npm install
```

## 🔧 Usage

### Keypair Converter

Convert Solana keypair JSON files to various formats for wallet import or development use.

```bash
node keypair-converter.js <keypair-file.json>
```

**Example:**
```bash
node keypair-converter.js my-wallet-keypair.json
```

**Output Formats:**

1. **Base58** - For importing into Phantom, Solflare, and other wallets
2. **Hexadecimal** - Alternative format for some tools
3. **Byte Array** - Standard Solana keypair format
4. **Public Key** - Your wallet address (safe to share)

**Features:**
- Interactive file saving option
- Automatic format detection
- Security warnings for private key handling
- Lists available keypair files in current directory

## 🔐 Security Best Practices

⚠️ **IMPORTANT:** Private keys give complete control of wallets and funds.

- ✅ Never share private keys with anyone
- ✅ Store keypair files securely
- ✅ Use hardware wallets for production/mainnet
- ✅ Keep backups in secure locations
- ✅ Only use test wallets for development

## 🛠️ Technical Details

### Keypair Format

Solana keypairs are 64 bytes:
- First 32 bytes: Private key (secret)
- Last 32 bytes: Public key (wallet address)

### Supported Formats

| Format | Use Case | Example |
|--------|----------|---------|
| **Base58** | Wallet import (Phantom, Solflare) | `5J7W8...` (88 chars) |
| **Hex** | Alternative encoding | `a3f2c1...` (128 chars) |
| **Byte Array** | Solana SDK standard | `[1,2,3,...,64]` |
| **Public Key** | Wallet address | `7xJ9F2...` (Base58, 44 chars) |

## 📚 Use Cases

### Development
- Convert keypairs between different tools and SDKs
- Extract public keys for testing
- Prepare keys for deployment scripts

### Wallet Management
- Import generated keypairs into browser wallets
- Export wallet keys for backup
- Convert formats for different wallet software

### Testing
- Quickly check keypair information
- Verify public key matches
- Prepare test wallets for devnet/testnet

## 🤝 Contributing

Contributions welcome! This is an open-source utility for the Solana developer community.

## 📄 License

MIT License - Free to use, modify, and distribute.

## ⚡ Tech Stack

- **Node.js** - Runtime environment
- **@solana/web3.js** - Solana JavaScript SDK
- **bs58** - Base58 encoding/decoding

## 🔗 Related Tools

- [Solana CLI](https://docs.solana.com/cli) - Official Solana command-line tools
- [Solana Web3.js](https://solana-labs.github.io/solana-web3.js/) - JavaScript SDK
- [Phantom Wallet](https://phantom.app/) - Popular Solana wallet

## 💡 Future Enhancements

Potential additions to this toolkit:
- Token balance checker
- Transaction builder
- Airdrop utility for devnet
- Keypair generator
- Multi-signature wallet utilities

## 📞 Support

For issues, questions, or contributions, please open an issue on GitHub.

---

**Note:** These utilities are for development and educational purposes. Always use proper security practices when handling private keys and real funds.
