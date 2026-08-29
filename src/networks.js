// https://en.bitcoin.it/wiki/List_of_address_prefixes
// Dogecoin BIP32 is a proposed standard: https://bitcointalk.org/index.php?topic=409731

module.exports = {
  bitcoin: {
    messagePrefix: '\x18Bitcoin Signed Message:\n',
    bech32: 'bc',
    bip32: {
      public: 0x0488b21e,
      private: 0x0488ade4
    },
    pubKeyHash: 0x00,
    scriptHash: 0x05,
    wif: 0x80,
    isPoS: false
  },
  testnet: {
    messagePrefix: '\x18Bitcoin Signed Message:\n',
    bech32: 'tb',
    bip32: {
      public: 0x043587cf,
      private: 0x04358394
    },
    pubKeyHash: 0x6f,
    scriptHash: 0xc4,
    wif: 0xef,
    isPoS: false
  },
  litecoin: {
    messagePrefix: '\x19Litecoin Signed Message:\n',
    bip32: {
      public: 0x019da462,
      private: 0x019d9cfe
    },
    pubKeyHash: 0x30,
    scriptHash: 0x32,
    wif: 0xb0,
    isPoS: false
  },
  maza: {
    messagePrefix: 'unused',
    bip32: {
      public: 0x0488b21e,
      private: 0x0488ade4
    },
    pubKeyHash: 0x32,
    scriptHash: 0x09,
    wif: 0xe0,
    HD: 13,
    isPoS: true
  },
  bolivarcoin: {
    messagePrefix: 'Bolivarcoin Signed Message:\n',
    bip32: {
      public: 0x0488b21e,
      private: 0x0488ade4
    },
    pubKeyHash: 0x55,
    scriptHash: 0x05,
    wif: 0xD5,
    HD: 278,
    isPoS: false
  },
  fujicoin: {
    messagePrefix: '\x19FujiCoin Signed Message:\n',
    bip32: {
      public: 0x0488b21e,
      private: 0x0488ade4
    },
    pubKeyHash: 0x24,
    scriptHash: 0x10,
    wif: 0xa4,
    HD: 75,
    isPoS: false
  },
  auroracoin: {
    messagePrefix: '\x18AuroraCoin Signed Message:\n',
    bip32: {
      public: 0x0488b21e,
      private: 0x0488ade4,
    },
    pubKeyHash: 0x17,
    scriptHash: 0x05,
    wif: 0x97,
    HD: 85,
    isPoS: false
  },
  canadaecoin: {
    messagePrefix: '\x18Canada eCoin Signed Message:\n',
    bip32: {
      public: 0x0488b21e,
      private: 0x0488ade4,
    },
    pubKeyHash: 0x1c,
    scriptHash: 0x05,
    wif: 0x9c,
    HD: 34,
    isPoS: false
  },
  cryptoescudo: {
    messagePrefix: '\x18Cryptoescudo Signed Message:\n',
    bip32: {
      public: 0x0488b21e,
      private: 0x0488ade4,
    },
    pubKeyHash: 0x1c,
    scriptHash: 0x05,
    wif: 0x9c,
    HD: 111,
    isPoS: false
  },
  egulden: {
    messagePrefix: '\x18Egulden Signed Message:\n',
    bip32: {
      public: 0x0488B21E,
      private: 0x0488ADE4,
    },
    pubKeyHash: 0x30,
    scriptHash: 0x05,
    wif: 0xb0,
    HD: 78,
    isPoS: false
  },
  komodo: {
    messagePrefix: '\x18Komodo Signed Message:\n',
    bip32: {
      public: 0x0488B21E,
      private: 0x0488ADE4
    },
    pubKeyHash: 0x3c,
    scriptHash: 0x55,
    wif: 0xbc,
    HD: 141,
    isPoS: true
  },
  emark: {
    messagePrefix: '\x18eMark Signed Message:\n',
    bip32: {
      public: 0x0488B21E,
      private: 0x0488ADE4,
    },
    pubKeyHash: 0x35,
    scriptHash: 0x1e,
    wif: 0xb5,
    HD: 1500,
    isPoS: true,
    hasTransactionComment: true
  }
}
