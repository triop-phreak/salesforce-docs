---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 128b379fbd5717ab4ec7800cf9b6a388f84ee87ec15fce926054c6891a3d9367
title: Class WeakCipher
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.crypto.WeakCipher.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 793f0d0f49649545a6456f4181de820d17c11f13eacbe96367bf511832ae69fa
products:
  - B2C Commerce
---

# Class WeakCipher

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.crypto.WeakCipher](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md)

This API provides access to Deprecated algorithms.


See [Cipher](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md) for full documentation. WeakCipher is simply a drop-in replacement that **only** supports
deprecated algorithms and key lengths. This is helpful when you need to deal with weak algorithms for backward
compatibility purposes, but Cipher should always be used for new development and for anything intended to be secure.


**Note:** this class handles sensitive security-related data. Pay special attention to PCI DSS v3 requirements 2,
4, and 12.



## Constant Summary

| Constant | Description |
| --- | --- |
| [CHAR_ENCODING](#char_encoding): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "UTF8" | Strings containing keys, plain texts, cipher texts etc. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [WeakCipher](#weakcipher)() |  |

## Method Summary

| Method | Description |
| --- | --- |
| [decryptBytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptbytesbytes-keyref-string-string-number---variant-1)([Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Alternative method to [decryptBytes(Bytes, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptbytesbytes-string-string-string-number---variant-1), which allows to use a key in  the keystore for the decryption. |
| [decryptBytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptbytesbytes-string-string-string-number---variant-1)([Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Lower-level decryption API. |
| [decryptBytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptbytesbytes-keyref-string-string-number---variant-2)([Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Alternative method to [decryptBytes(Bytes, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptbytesbytes-string-string-string-number---variant-2), which allows to use a key in  the keystore for the decryption. |
| [decryptBytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptbytesbytes-string-string-string-number---variant-2)([Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Lower-level decryption API. |
| [decryptBytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptbytesbytes-keyref-string-string-number---variant-3)([Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Alternative method to [decryptBytes(Bytes, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptbytesbytes-string-string-string-number---variant-3), which allows to use a key in  the keystore for the decryption. |
| [decryptBytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptbytesbytes-string-string-string-number---variant-3)([Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Lower-level decryption API. |
| [decrypt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptstring-keyref-string-string-number---variant-1)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Alternative method to [decrypt(String, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptstring-string-string-string-number---variant-1), which allows using a key in the  keystore for the decryption. |
| [decrypt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptstring-string-string-string-number---variant-1)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Decrypts the message using the given parameters. |
| [decrypt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptstring-keyref-string-string-number---variant-2)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Alternative method to [decrypt(String, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptstring-string-string-string-number---variant-2), which allows using a key in the  keystore for the decryption. |
| [decrypt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptstring-string-string-string-number---variant-2)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Decrypts the message using the given parameters. |
| [decrypt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptstring-keyref-string-string-number---variant-3)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Alternative method to [decrypt(String, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptstring-string-string-string-number---variant-3), which allows using a key in the  keystore for the decryption. |
| [decrypt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptstring-string-string-string-number---variant-3)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Decrypts the message using the given parameters. |
| [encryptBytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptbytesbytes-certificateref-string-string-number---variant-1)([Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Alternative method to [encryptBytes(Bytes, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptbytesbytes-string-string-string-number---variant-1), which allows  to use a key in the keystore for the encryption. |
| [encryptBytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptbytesbytes-string-string-string-number---variant-1)([Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Lower-level encryption API. |
| [encryptBytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptbytesbytes-certificateref-string-string-number---variant-2)([Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Alternative method to [encryptBytes(Bytes, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptbytesbytes-string-string-string-number---variant-2), which allows  to use a key in the keystore for the encryption. |
| [encryptBytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptbytesbytes-string-string-string-number---variant-2)([Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Lower-level encryption API. |
| [encryptBytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptbytesbytes-certificateref-string-string-number---variant-3)([Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Alternative method to [encryptBytes(Bytes, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptbytesbytes-string-string-string-number---variant-3), which allows  to use a key in the keystore for the encryption. |
| [encryptBytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptbytesbytes-string-string-string-number---variant-3)([Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Lower-level encryption API. |
| [encrypt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptstring-certificateref-string-string-number---variant-1)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Encrypt the passed message by using the specified key and applying the  transformations described by the specified parameters. |
| [encrypt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptstring-string-string-string-number---variant-1)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Encrypt the passed message by using the specified key and applying the  transformations described by the specified parameters. |
| [encrypt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptstring-certificateref-string-string-number---variant-2)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Encrypt the passed message by using the specified key and applying the  transformations described by the specified parameters. |
| [encrypt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptstring-string-string-string-number---variant-2)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Encrypt the passed message by using the specified key and applying the  transformations described by the specified parameters. |
| [encrypt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptstring-certificateref-string-string-number---variant-3)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Encrypt the passed message by using the specified key and applying the  transformations described by the specified parameters. |
| [encrypt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptstring-string-string-string-number---variant-3)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Encrypt the passed message by using the specified key and applying the  transformations described by the specified parameters. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### CHAR_ENCODING

- CHAR_ENCODING: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "UTF8"
  - : Strings containing keys, plain texts, cipher texts etc. are internally
      converted into byte arrays using this encoding (currently UTF8).



---

## Constructor Details

### WeakCipher()
- WeakCipher()
  - : 


---

## Method Details

### decryptBytes(Bytes, KeyRef, String, String, Number) - Variant 1
- decryptBytes(encryptedBytes: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), privateKey: [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)
  - : Alternative method to [decryptBytes(Bytes, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptbytesbytes-string-string-string-number---variant-1), which allows to use a key in
      the keystore for the decryption. See [Cipher.decryptBytes(Bytes, KeyRef, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#decryptbytesbytes-keyref-string-string-number---variant-1) for full
      documentation.


    **Parameters:**
    - encryptedBytes - The bytes to decrypt.
    - privateKey - A reference to a private key in the key store.
    - transformation - The transformation used to originally encrypt.
    - saltOrIV - the salt or IV to use.
    - iterations - the iterations to use.

    **Returns:**
    - The decrypted bytes.

    **API Version:**
**note:** No longer available as of version 15.5.
Under some conditions this method allowed a non-Base64 encrypted value for the salt parameter.

---

### decryptBytes(Bytes, String, String, String, Number) - Variant 1
- decryptBytes(encryptedBytes: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)
  - : Lower-level decryption API. Decrypts the passed bytes using the specified
      key and applying the transformations described by the specified
      parameters. See [Cipher.decryptBytes(Bytes, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#decryptbytesbytes-string-string-string-number---variant-1) for full
      documentation.


    **Parameters:**
    - encryptedBytes - The bytes to decrypt.
    - key - The key to use for decryption.
    - transformation - The transformation used to originally encrypt.
    - saltOrIV - the salt or IV to use.
    - iterations - the iterations to use.

    **Returns:**
    - The decrypted bytes.

    **See Also:**
    - [decrypt(String, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptstring-string-string-string-number---variant-1)

    **API Version:**
**note:** No longer available as of version 15.5.
Under some conditions this method allowed a non-Base64 encrypted value for the salt parameter.

---

### decryptBytes(Bytes, KeyRef, String, String, Number) - Variant 2
- decryptBytes(encryptedBytes: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), privateKey: [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)
  - : Alternative method to [decryptBytes(Bytes, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptbytesbytes-string-string-string-number---variant-2), which allows to use a key in
      the keystore for the decryption. See [Cipher.decryptBytes(Bytes, KeyRef, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#decryptbytesbytes-keyref-string-string-number---variant-2) for full
      documentation.


    **Parameters:**
    - encryptedBytes - The bytes to decrypt.
    - privateKey - A reference to a private key in the key store.
    - transformation - The transformation used to originally encrypt.
    - saltOrIV - the salt or IV to use.
    - iterations - the iterations to use.

    **Returns:**
    - The decrypted bytes.

    **API Version:**
**note:** Available from version 15.5.
No longer available as of version 16.2.
Requires Base64-encryption for the salt parameter.

---

### decryptBytes(Bytes, String, String, String, Number) - Variant 2
- decryptBytes(encryptedBytes: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)
  - : Lower-level decryption API. Decrypts the passed bytes using the specified
      key and applying the transformations described by the specified
      parameters. See [Cipher.decryptBytes(Bytes, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#decryptbytesbytes-string-string-string-number---variant-2) for full
      documentation.


    **Parameters:**
    - encryptedBytes - The bytes to decrypt.
    - key - The key to use for decryption.
    - transformation - The transformation used to originally encrypt.
    - saltOrIV - the salt or IV to use.
    - iterations - the iterations to use.

    **Returns:**
    - The decrypted bytes.

    **See Also:**
    - [decrypt(String, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptstring-string-string-string-number---variant-2)

    **API Version:**
**note:** Available from version 15.5.
No longer available as of version 16.2.
Requires Base64-encryption for the salt parameter.

---

### decryptBytes(Bytes, KeyRef, String, String, Number) - Variant 3
- decryptBytes(encryptedBytes: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), privateKey: [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)
  - : Alternative method to [decryptBytes(Bytes, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptbytesbytes-string-string-string-number---variant-3), which allows to use a key in
      the keystore for the decryption. See [Cipher.decryptBytes(Bytes, KeyRef, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#decryptbytesbytes-keyref-string-string-number---variant-3) for full
      documentation.


    **Parameters:**
    - encryptedBytes - The bytes to decrypt.
    - privateKey - A reference to a private key in the key store.
    - transformation - The transformation used to originally encrypt.
    - saltOrIV - the salt or IV to use.
    - iterations - the iterations to use.

    **Returns:**
    - The decrypted bytes.

    **API Version:**
**note:** Available from version 16.2.
Does not use a default initialization vector.

---

### decryptBytes(Bytes, String, String, String, Number) - Variant 3
- decryptBytes(encryptedBytes: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)
  - : Lower-level decryption API. Decrypts the passed bytes using the specified
      key and applying the transformations described by the specified
      parameters. See [Cipher.decryptBytes(Bytes, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#decryptbytesbytes-string-string-string-number---variant-3) for full
      documentation.


    **Parameters:**
    - encryptedBytes - The bytes to decrypt.
    - key - The key to use for decryption.
    - transformation - The transformation used to originally encrypt.
    - saltOrIV - the salt or IV to use.
    - iterations - the iterations to use.

    **Returns:**
    - The decrypted bytes.

    **See Also:**
    - [decrypt(String, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptstring-string-string-string-number---variant-3)

    **API Version:**
**note:** Available from version 16.2.
Does not use a default initialization vector.

---

### decrypt(String, KeyRef, String, String, Number) - Variant 1
- decrypt(base64Msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), privateKey: [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Alternative method to [decrypt(String, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptstring-string-string-string-number---variant-1), which allows using a key in the
      keystore for the decryption. See [Cipher.decrypt(String, KeyRef, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#decryptstring-keyref-string-string-number---variant-1) for full
      documentation.


    **Parameters:**
    - base64Msg - the base64 encoded data to decrypt
    - privateKey - A reference to a private key in the key store.
    - transformation - Transformation in _"algorithm/mode/padding"_ format.
    - saltOrIV - Initialization value appropriate for the algorithm.
    - iterations - The number of passes to make when turning a passphrase into a key, if applicable

    **Returns:**
    - the original plaintext message.

    **API Version:**
**note:** No longer available as of version 15.5.
Under some conditions this method allowed a non-Base64 encrypted value for the salt parameter.

---

### decrypt(String, String, String, String, Number) - Variant 1
- decrypt(base64Msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Decrypts the message using the given parameters. See
      [Cipher.decrypt(String, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#decryptstring-string-string-string-number---variant-1) for full documentation.


    **Parameters:**
    - base64Msg - the base64 encoded data to decrypt
    - key - The decryption key
    - transformation - Transformation in _"algorithm/mode/padding"_ format.
    - saltOrIV - Initialization value appropriate for the algorithm.
    - iterations - The number of passes to make when turning a passphrase into a key, if applicable

    **Returns:**
    - the original plaintext message.

    **API Version:**
**note:** No longer available as of version 15.5.
Under some conditions this method allowed a non-Base64 encrypted value for the salt parameter.

---

### decrypt(String, KeyRef, String, String, Number) - Variant 2
- decrypt(base64Msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), privateKey: [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Alternative method to [decrypt(String, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptstring-string-string-string-number---variant-2), which allows using a key in the
      keystore for the decryption. See [Cipher.decrypt(String, KeyRef, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#decryptstring-keyref-string-string-number---variant-2) for full
      documentation.


    **Parameters:**
    - base64Msg - the base64 encoded data to decrypt
    - privateKey - A reference to a private key in the key store.
    - transformation - Transformation in _"algorithm/mode/padding"_ format.
    - saltOrIV - Initialization value appropriate for the algorithm.
    - iterations - The number of passes to make when turning a passphrase into a key, if applicable

    **Returns:**
    - the original plaintext message.

    **API Version:**
**note:** Available from version 15.5.
No longer available as of version 16.2.
Requires Base64-encryption for the salt parameter.

---

### decrypt(String, String, String, String, Number) - Variant 2
- decrypt(base64Msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Decrypts the message using the given parameters. See
      [Cipher.decrypt(String, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#decryptstring-string-string-string-number---variant-2) for full documentation.


    **Parameters:**
    - base64Msg - the base64 encoded data to decrypt
    - key - The decryption key
    - transformation - Transformation in _"algorithm/mode/padding"_ format.
    - saltOrIV - Initialization value appropriate for the algorithm.
    - iterations - The number of passes to make when turning a passphrase into a key, if applicable

    **Returns:**
    - the original plaintext message.

    **API Version:**
**note:** Available from version 15.5.
No longer available as of version 16.2.
Requires Base64-encryption for the salt parameter.

---

### decrypt(String, KeyRef, String, String, Number) - Variant 3
- decrypt(base64Msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), privateKey: [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Alternative method to [decrypt(String, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#decryptstring-string-string-string-number---variant-3), which allows using a key in the
      keystore for the decryption. See [Cipher.decrypt(String, KeyRef, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#decryptstring-keyref-string-string-number---variant-3) for full
      documentation.


    **Parameters:**
    - base64Msg - the base64 encoded data to decrypt
    - privateKey - A reference to a private key in the key store.
    - transformation - Transformation in _"algorithm/mode/padding"_ format.
    - saltOrIV - Initialization value appropriate for the algorithm.
    - iterations - The number of passes to make when turning a passphrase into a key, if applicable

    **Returns:**
    - the original plaintext message.

    **API Version:**
**note:** Available from version 16.2.
Does not use a default initialization vector.

---

### decrypt(String, String, String, String, Number) - Variant 3
- decrypt(base64Msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Decrypts the message using the given parameters. See
      [Cipher.decrypt(String, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#decryptstring-string-string-string-number---variant-3) for full documentation.


    **Parameters:**
    - base64Msg - the base64 encoded data to decrypt
    - key - The decryption key
    - transformation - Transformation in _"algorithm/mode/padding"_ format.
    - saltOrIV - Initialization value appropriate for the algorithm.
    - iterations - The number of passes to make when turning a passphrase into a key, if applicable

    **Returns:**
    - the original plaintext message.

    **API Version:**
**note:** Available from version 16.2.
Does not use a default initialization vector.

---

### encryptBytes(Bytes, CertificateRef, String, String, Number) - Variant 1
- encryptBytes(messageBytes: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), publicKey: [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)
  - : Alternative method to [encryptBytes(Bytes, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptbytesbytes-string-string-string-number---variant-1), which allows
      to use a key in the keystore for the encryption. See [Cipher.encryptBytes(Bytes, CertificateRef, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#encryptbytesbytes-certificateref-string-string-number---variant-1) for full documentation.


    **Parameters:**
    - messageBytes - The bytes to encrypt.
    - publicKey - A reference to a public key
    - transformation - Transformation in _"algorithm/mode/padding"_ format.
    - saltOrIV - Initialization value appropriate for the algorithm.
    - iterations - The number of passes to make when turning a passphrase into a key.

    **Returns:**
    - the encrypted bytes.

    **See Also:**
    - [encrypt(String, CertificateRef, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptstring-certificateref-string-string-number---variant-1)

    **API Version:**
**note:** No longer available as of version 15.5.
Under some conditions this method allowed a non-Base64 encrypted value for the salt parameter.

---

### encryptBytes(Bytes, String, String, String, Number) - Variant 1
- encryptBytes(messageBytes: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)
  - : Lower-level encryption API. Encrypts the passed bytes by using the specified key and applying the transformations
      described by the specified parameters. See [Cipher.encryptBytes(Bytes, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#encryptbytesbytes-string-string-string-number---variant-1)
      for full documentation.


    **Parameters:**
    - messageBytes - The bytes to encrypt.
    - key - The key to use for encryption.
    - transformation - Transformation in _"algorithm/mode/padding"_ format.
    - saltOrIV - Initialization value appropriate for the algorithm.
    - iterations - The number of passes to make when turning a passphrase into a key.

    **Returns:**
    - the encrypted bytes.

    **See Also:**
    - [encrypt(String, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptstring-string-string-string-number---variant-1)

    **API Version:**
**note:** No longer available as of version 15.5.
Under some conditions this method allowed a non-Base64 encrypted value for the salt parameter.

---

### encryptBytes(Bytes, CertificateRef, String, String, Number) - Variant 2
- encryptBytes(messageBytes: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), publicKey: [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)
  - : Alternative method to [encryptBytes(Bytes, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptbytesbytes-string-string-string-number---variant-2), which allows
      to use a key in the keystore for the encryption. See [Cipher.encryptBytes(Bytes, CertificateRef, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#encryptbytesbytes-certificateref-string-string-number---variant-2) for full documentation.


    **Parameters:**
    - messageBytes - The bytes to encrypt.
    - publicKey - A reference to a public key.
    - transformation - Transformation in _"algorithm/mode/padding"_ format.
    - saltOrIV - Initialization value appropriate for the algorithm.
    - iterations - The number of passes to make when turning a passphrase into a key.

    **Returns:**
    - the encrypted bytes.

    **See Also:**
    - [encrypt(String, CertificateRef, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptstring-certificateref-string-string-number---variant-2)

    **API Version:**
**note:** Available from version 15.5.
No longer available as of version 16.2.
Requires Base64-encryption for the salt parameter.

---

### encryptBytes(Bytes, String, String, String, Number) - Variant 2
- encryptBytes(messageBytes: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)
  - : Lower-level encryption API. Encrypts the passed bytes by using the specified key and applying the transformations
      described by the specified parameters. See [Cipher.encryptBytes(Bytes, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#encryptbytesbytes-string-string-string-number---variant-2)
      for full documentation.


    **Parameters:**
    - messageBytes - The bytes to encrypt.
    - key - The key to use for encryption.
    - transformation - Transformation in _"algorithm/mode/padding"_ format.
    - saltOrIV - Initialization value appropriate for the algorithm.
    - iterations - The number of passes to make when turning a passphrase into a key.

    **Returns:**
    - the encrypted bytes.

    **See Also:**
    - [encrypt(String, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptstring-string-string-string-number---variant-2)

    **API Version:**
**note:** Available from version 15.5.
No longer available as of version 16.2.
Requires Base64-encryption for the salt parameter.

---

### encryptBytes(Bytes, CertificateRef, String, String, Number) - Variant 3
- encryptBytes(messageBytes: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), publicKey: [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)
  - : Alternative method to [encryptBytes(Bytes, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptbytesbytes-string-string-string-number---variant-3), which allows
      to use a key in the keystore for the encryption. See [Cipher.encryptBytes(Bytes, CertificateRef, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#encryptbytesbytes-certificateref-string-string-number---variant-3) for full documentation.


    **Parameters:**
    - messageBytes - The bytes to encrypt.
    - publicKey - A reference to a public key.
    - transformation - Transformation in _"algorithm/mode/padding"_ format.
    - saltOrIV - Initialization value appropriate for the algorithm.
    - iterations - The number of passes to make when turning a passphrase into a key.

    **Returns:**
    - the encrypted bytes.

    **See Also:**
    - [encrypt(String, CertificateRef, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptstring-certificateref-string-string-number---variant-3)

    **API Version:**
**note:** Available from version 16.2.
Does not use a default initialization vector.

---

### encryptBytes(Bytes, String, String, String, Number) - Variant 3
- encryptBytes(messageBytes: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)
  - : Lower-level encryption API. Encrypts the passed bytes by using the specified key and applying the transformations
      described by the specified parameters. See [Cipher.encryptBytes(Bytes, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#encryptbytesbytes-string-string-string-number---variant-3)
      for full documentation.


    **Parameters:**
    - messageBytes - The bytes to encrypt.
    - key - The key to use for encryption.
    - transformation - Transformation in _"algorithm/mode/padding"_ format.
    - saltOrIV - Initialization value appropriate for the algorithm.
    - iterations - The number of passes to make when turning a passphrase into a key.

    **Returns:**
    - the encrypted bytes.

    **See Also:**
    - [encrypt(String, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.WeakCipher.md#encryptstring-string-string-string-number---variant-3)

    **API Version:**
**note:** Available from version 16.2.
Does not use a default initialization vector.

---

### encrypt(String, CertificateRef, String, String, Number) - Variant 1
- encrypt(message: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), publicKey: [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Encrypt the passed message by using the specified key and applying the
      transformations described by the specified parameters.
      
      See [Cipher.encrypt(String, CertificateRef, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#encryptstring-certificateref-string-string-number---variant-1) for full documentation.


    **Parameters:**
    - message - Message to encrypt (this will be converted to UTF-8 first)
    - publicKey - A reference to a public key
    - transformation - Transformation in _"algorithm/mode/padding"_ format
    - saltOrIV - Initialization value appropriate for the algorithm
    - iterations - The number of passes to make when turning a passphrase into a key, if applicable

    **Returns:**
    - Base64-encoded encrypted data

    **API Version:**
**note:** No longer available as of version 15.5.
Under some conditions this method allowed a non-Base64 encrypted value for the salt parameter.

---

### encrypt(String, String, String, String, Number) - Variant 1
- encrypt(message: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Encrypt the passed message by using the specified key and applying the
      transformations described by the specified parameters.
      
      See [Cipher.encrypt(String, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#encryptstring-string-string-string-number---variant-1) for full documentation.


    **Parameters:**
    - message - Message to encrypt (this will be converted to UTF-8 first)
    - key - Key
    - transformation - Transformation in _"algorithm/mode/padding"_ format
    - saltOrIV - Initialization value appropriate for the algorithm
    - iterations - The number of passes to make when turning a passphrase into a key, if applicable

    **Returns:**
    - Base64-encoded encrypted data

    **API Version:**
**note:** No longer available as of version 15.5.
Under some conditions this method allowed a non-Base64 encrypted value for the salt parameter.

---

### encrypt(String, CertificateRef, String, String, Number) - Variant 2
- encrypt(message: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), publicKey: [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Encrypt the passed message by using the specified key and applying the
      transformations described by the specified parameters.
      
      See [Cipher.encrypt(String, CertificateRef, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#encryptstring-certificateref-string-string-number---variant-2) for full documentation.


    **Parameters:**
    - message - Message to encrypt (this will be converted to UTF-8 first)
    - publicKey - A reference to a public key
    - transformation - Transformation in _"algorithm/mode/padding"_ format
    - saltOrIV - Initialization value appropriate for the algorithm
    - iterations - The number of passes to make when turning a passphrase into a key, if applicable

    **Returns:**
    - Base64-encoded encrypted data

    **API Version:**
**note:** Available from version 15.5.
No longer available as of version 16.2.
Requires Base64-encryption for the salt parameter.

---

### encrypt(String, String, String, String, Number) - Variant 2
- encrypt(message: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Encrypt the passed message by using the specified key and applying the
      transformations described by the specified parameters.
      
      See [Cipher.encrypt(String, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#encryptstring-string-string-string-number---variant-2) for full documentation.


    **Parameters:**
    - message - Message to encrypt (this will be converted to UTF-8 first)
    - key - Key
    - transformation - Transformation in _"algorithm/mode/padding"_ format
    - saltOrIV - Initialization value appropriate for the algorithm
    - iterations - The number of passes to make when turning a passphrase into a key, if applicable

    **Returns:**
    - Base64-encoded encrypted data

    **API Version:**
**note:** Available from version 15.5.
No longer available as of version 16.2.
Requires Base64-encryption for the salt parameter.

---

### encrypt(String, CertificateRef, String, String, Number) - Variant 3
- encrypt(message: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), publicKey: [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Encrypt the passed message by using the specified key and applying the
      transformations described by the specified parameters.
      
      See [Cipher.encrypt(String, CertificateRef, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#encryptstring-certificateref-string-string-number---variant-3) for full documentation.


    **Parameters:**
    - message - Message to encrypt (this will be converted to UTF-8 first)
    - publicKey - A reference to a public key
    - transformation - Transformation in _"algorithm/mode/padding"_ format
    - saltOrIV - Initialization value appropriate for the algorithm
    - iterations - The number of passes to make when turning a passphrase into a key, if applicable

    **Returns:**
    - Base64-encoded encrypted data

    **API Version:**
**note:** Available from version 16.2.
Does not use a default initialization vector.

---

### encrypt(String, String, String, String, Number) - Variant 3
- encrypt(message: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), transformation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), saltOrIV: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), iterations: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Encrypt the passed message by using the specified key and applying the
      transformations described by the specified parameters.
      
      See [Cipher.encrypt(String, String, String, String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Cipher.md#encryptstring-string-string-string-number---variant-3) for full documentation.


    **Parameters:**
    - message - Message to encrypt (this will be converted to UTF-8 first)
    - key - Key
    - transformation - Transformation in _"algorithm/mode/padding"_ format
    - saltOrIV - Initialization value appropriate for the algorithm
    - iterations - The number of passes to make when turning a passphrase into a key, if applicable

    **Returns:**
    - Base64-encoded encrypted data

    **API Version:**
**note:** Available from version 16.2.
Does not use a default initialization vector.

---


