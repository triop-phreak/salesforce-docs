---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 154735758a4225897dcbf94ff2cc3f2b7f2c9ea6890072765e6903371bef5943
title: Crypto Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/crypto/apex-classes-restful-crypto.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-restful-crypto.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49669a3bccdc360ad37f710c664e37baa099f09e3250b97dc78f0f853e258adf
products:
  - Salesforce Platform
---

# Crypto Class

Provides methods for creating digests, message authentication codes, and signatures, as well as encrypting and decrypting information.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

The methods in the `Crypto` class can be used for securing content in Lightning Platform, or for integrating with external services such as Google or Amazon WebServices (AWS).

Each method in this class supports a unique set of AES encryption algorithms, depending on its purpose. To confirm which algorithms are available for the action that you want to do, check each method.

## Using Encryption Algorithms

The Crypto class supports Galois Counter Mode (GCM) and Cipher Block Chaining mode (CBC). The GCM AES256-GCM algorithm is valid in all encrypt and decrypt variants Currently, only the 256-bit size is supported for GCM. CBC algorithms in 128-bit, 192-bit, and 256-bit sizes are valid in all variants except those that expect additional authentication data (an _aaD_ parameter).

- When you use CBC with encrypt and decrypt, you provide a 16-bit initialization vector (IV).
- When you use GCM with encrypt and decrypt, you provide no initialization vector (IV).
- When you use CBC with encryptWithManagedIV and decryptWithManagedIV, Salesforce provides the IV. You provide no additional authentication data (aaData). You can only use CBC with encryptWithManagedIV and decryptWithManagedIV if you use the version which does not expect aaData.
- When you use GCM with encryptWithManagedIV and decryptWithManagedIV, Salesforce provides an IV. and you can optionally provide the aaData

When use the Crypto class to encrypt using GCM, the final encrypted content includes the length of the IV (always 12), the Salesforce-generated 12-byte IV, and the cipher text.

## Encryption Algorithms

The Crypto class supports these encryption algorithms.

| MODE                        | VARIANT                | DESCRIPTION                                                                                       |
| --------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------- |
| CBC (Cipher Block Chaining) | `AES128`, `AES128-CBC` | AES 128-bit with CBC mode with PKCS7 padding. Use either of these two values.                     |
|                             | `AES192`,`AES192-CBC`  | AES 192-bit with CBC mode with PKCS7 padding. Use either of these two values.                     |
|                             | `AES256`,`AES256-CBC`  | AES 256-bit with CBC mode with PKCS7 padding. Use either of these two values.                     |
| GCM (Galois Counter Mode)   | `AES256-GCM`           | AES 256-bit with GCM mode with no padding. Currently, only the 256-bit size is supported for GCM. |

## Signing Algorithms

The Crypto class supports these signing algorithms.

| mode          | VARIANT              | DESCRIPTION                                                                                                             |
| ------------- | -------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| RSA           | `RSA`, `RSA-SHA1`    | An RSA signature (with an asymmetric key pair) of an SHA1 hash. Use either of these two values.                         |
|               | `RSA-SHA256`         | RSA signature of an SHA256 hash                                                                                         |
|               | `RSA-SHA384`         | RSA signature of an SHA384 hash                                                                                         |
|               | `RSA-SHA512`         | RSA signature of an SHA512 hash                                                                                         |
| ECDSA (DER)   | `ECDSA-SHA256`       | ECDSA signature of an SHA256 hash                                                                                       |
|               | `ECDSA-SHA384`       | ECDSA signature of an SHA384 hash                                                                                       |
|               | `ECDSA-SHA512`       | ECDSA signature of an SHA512 hash                                                                                       |
| ECDSA (P1363) | `ECDSA-SHA256-P1363` | ECDSA signature of an SHA256 hash (P1363 format)                                                                        |
|               | `ECDSA-SHA256-PLAIN` | ECDSA signature of an SHA256 hash (P1363 format). Use if the JWT returns invalid_client. See Other Errors on this page. |
|               | `ECDSA-SHA384-P1363` | ECDSA signature of an SHA256 hash (P1363 format)                                                                        |
|               | `ECDSA-SHA512-P1363` | ECDSA signature of an SHA512 hash (P1363 format)                                                                        |
| ECDSA         | `ES256`              | Signs data using ECDSA over the P-256 curve with a SHA-256 hash.                                                        |
|               | `ES384`              | Signs data using ECDSA over the P-384 curve with a SHA-384 hash.                                                        |
|               | `ES512`              | Signs data using ECDSA over the P-521 curve with a SHA-512 hash.                                                        |

## Key Management Algorithms

The Crypto class supports these key management algorithms.

| mode         | VARIANT          | DESCRIPTION                                                                                                                                                                                           |
| ------------ | ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Key Wrapping | `ECDH-ES+A128KW` | Derives a 128-bit key using Elliptic Curve Diffie-Hellman Ephemeral-Static (ECDH-ES) key agreement, then uses that derived key to encrypt the content encryption key with the AES Key Wrap algorithm. |
|              | `ECDH-ES+A192KW` | Derives a 192-bit key using Elliptic Curve Diffie-Hellman Ephemeral-Static (ECDH-ES) key agreement, then uses that derived key to encrypt the content encryption key with the AES Key Wrap algorithm. |
|              | `ECDH-ES+A256KW` | Derives a 256-bit key using Elliptic Curve Diffie-Hellman Ephemeral-Static (ECDH-ES) key agreement, then uses that derived key to encrypt the content encryption key with the AES Key Wrap algorithm. |

## Curve and Key Type Algorithms

The Crypto class supports these curve and key type algorithms.

| mode           | VARIANT              | DESCRIPTION                                                                                                             |
| -------------- | -------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Elliptic Curve | `EC-P256`            | Identifies an elliptic curve key pair generated on the P-256 (secp256r1) curve.                                         |
|                | `EC-P384`            | Identifies an elliptic curve key pair generated on the P-384 (secp384r1) curve.                                         |
|                | `EC-P521`            | Identifies an elliptic curve key pair generated on the P-521 (secp521r1) curve.                                         |
|                | `P-256`              | NIST-standardized elliptic curve providing a 256-bit key size, used as the basis for EC-P256 keys and ES256 signatures. |
|                | `P-384`              | NIST-standardized elliptic curve providing a 384-bit key size, used as the basis for EC-P384 keys and ES384 signatures. |
|                | `P-521`              | NIST-standardized elliptic curve providing a 521-bit key size, used as the basis for EC-P521 keys and ES512 signatures. |
|                | `RSA-3072`           | Identifies an RSA key pair using a 3072-bit modulus.                                                                    |
|                | `RSA-4096`           | Identifies an RSA key pair using a 4096-bit modulus.                                                                    |
|                | `ECDSA-SHA512`       | ECDSA signature of an SHA512 hash                                                                                       |
| ECDSA (P1363)  | `ECDSA-SHA256-P1363` | ECDSA signature of an SHA256 hash (P1363 format)                                                                        |
|                | `ECDSA-SHA256-PLAIN` | ECDSA signature of an SHA256 hash (P1363 format). Use if the JWT returns invalid_client. See Other Errors on this page. |
|                | `ECDSA-SHA384-P1363` | ECDSA signature of an SHA384 hash (P1363 format)                                                                        |
|                | `ECDSA-SHA512-P1363` | ECDSA signature of an SHA512 hash (P1363 format)                                                                        |

## Encrypt and Decrypt Exceptions

These exceptions can be thrown for these methods.

- `decrypt`
- `encrypt`
- `decryptWithManagedIV`
- `encryptWithManagedIV`

| Exception                             | Message                                                                                       | Description                                                                                                                                                                                         |
| ------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `InvalidParameterValue`               | Unable to parse the initialization vector from encrypted data.                                | Thrown if you’re using managed initialization vectors, and the cipher text is less than 16 bytes.                                                                                                   |
|                                       | Invalid algorithm _algoName_. Must be one of the suported AES algorithms listed on this page. | Thrown if the algorithm name isn’t one of the valid values.                                                                                                                                         |
|                                       | Invalid private key. Must be _size_ bytes.                                                    | Thrown if the size of the private key doesn’t match the specified algorithm.                                                                                                                        |
|                                       | Invalid initialization vector. For CBC, this must be 16 bytes. For GCM, the IV is 12 bytes.   | Thrown if the initialization vector provided for a CBC encryption isn’t 16 bytes.                                                                                                                   |
|                                       | AAD can only be used with AESGCM algorithms.                                                  | Thrown if a value is supplied for _aaData_, but the encryption algorithm isn’t a GCM type.                                                                                                          |
|                                       | Invalid data. Input data is _size_ bytes, which exceeds the limit of 1,048,576 bytes.         | Thrown if the data is greater than 1 MB. For decryption, 1,048,608 bytes are allowed for the initialization vector header, plus any additional padding the encryption added to align to block size. |
| `NullPointerException`                | _Argument_ can’t be null.                                                                     | Thrown if one of the required method arguments is null.                                                                                                                                             |
| `SecurityException`                   | Given final block isn’t properly padded.                                                      | Thrown if the data isn’t properly block-aligned or similar issues occur during encryption or decryption.                                                                                            |
|                                       | _Message Varies_                                                                              | Thrown if something goes wrong during either encryption or decryption.                                                                                                                              |
|                                       | This crypto method is unavailable. Contact your Salesforce administrator.                     | Thrown if any of the gated crypto methods are called when the gate `platform.encryption.apexcrypto` is closed.                                                                                      |
|                                       | This crypto method is temporarily unavailable. Contact your Salesforce administrator.         | Thrown if any of the gated crypto methods are called when the gater service is unavailable or there is a temporary glitch in the system.                                                            |
| `SystemExceptionType`                 | Invalid data. Input data is %d bytes, which exceeds the limit of %d bytes.                    | Thrown if the input blob to encrypt and decrypt has exceeded a certain limit in size.                                                                                                               |
| `INVALID_PARAMETER_VALUE`             | Unsupported RSA algorithm.                                                                    | Thrown if RSA algorithm string doesn't match supported formats.                                                                                                                                     |
|                                       | Unsupported algorithm.                                                                        | Thrown if algorithm not in the supported list.                                                                                                                                                      |
|                                       | Invalid EC key pair blob: too small to contain length prefix.                                 | Thrown if key pair blob is less than 4 bytes.                                                                                                                                                       |
|                                       | Invalid EC key pair blob: private key length out of range.                                    | Thrown if private key length is invalid or exceeds blob size.                                                                                                                                       |
|                                       | Invalid EC key pair blob: no public key data after private key.                               | Thrown if public key data is missing from the key pair blob.                                                                                                                                        |
|                                       | JWE token exceeds maximum size of 1048576 bytes.                                              | Thrown if JWE token exceeds 1 MB limit.                                                                                                                                                             |
|                                       | Unsupported content encryption algorithm.                                                     | Thrown if content encryption algorithm isn’t supported.                                                                                                                                             |
|                                       | Unsupported algorithm for ECDH-ES encryption.                                                 | Thrown if algorithm is not a supported ECDH-ES key wrap algorithm.                                                                                                                                  |
|                                       | Additional AAD isn’t supported in JWE compact serialization. Use empty AAD.                   | Thrown if caller provides non-empty AAD (JWE compact serialization only uses protected header as AAD).                                                                                              |
|                                       | CEK length mismatch: expected {expected} bytes for `{enc}`, got {actual}.                     | Thrown if provided CEK length doesn't match the content encryption algorithm requirements.                                                                                                          |
| `SECURITY`                            | Exception message from underlying Java security framework.                                    | Thrown if GeneralSecurityException during key pair generation.                                                                                                                                      |
|                                       | Invalid JWE compact serialization. Expected 5 dot-separated parts, got {actual_count}.        | Thrown if JWE doesn't have exactly 5 dot-separated parts.                                                                                                                                           |
|                                       | JWE header missing required alg field.                                                        | Thrown if JWE protected header lacks `alg` field.                                                                                                                                                   |
|                                       | JWE header missing required `enc` field.                                                      | Thrown if JWE protected header lacks `enc` field.                                                                                                                                                   |
|                                       | JWE header missing required `epk` (ephemeral public key) field.                               | Thrown if JWE protected header lacks `epk` field.                                                                                                                                                   |
|                                       | JWE parsing failed: {exception_message}.                                                      | Thrown if any GeneralSecurityException, IOException, or IllegalArgumentException during JWE parsing.                                                                                                |
|                                       | Decryption failed: {exception_class}: {exception_message}.                                    | Thrown if any GeneralSecurityException or IllegalArgumentException during decryption.                                                                                                               |
|                                       | Encryption failed: {exception_class}: {exception_message}.                                    | Thrown if any GeneralSecurityException or IllegalArgumentException during encryption.                                                                                                               |
| `SECURITY (InvalidKeySpecException)`  | EPK JWK kty must be EC, got: {kty_value}.                                                     | Thrown when the EPK JWK key type is not EC.                                                                                                                                                         |
|                                       | EPK JWK missing required fields (`crv`, `x`, `y`).                                            | Thrown if EPK JWK lacks required EC coordinate fields.                                                                                                                                              |
|                                       | Unsupported EPK curve: {crv_value}.                                                           | Thrown if EPK curve is not P-256, P-384, or P-521.                                                                                                                                                  |
|                                       | Ephemeral key curve does not match recipient public key curve.                                | Thrown if ephemeral key pair curve doesn't match recipient's public key curve.                                                                                                                      |
| `SECURITY (GeneralSecurityException)` | Encrypted key must not be empty for key-wrap algorithms.                                      | Thrown if encrypted key blob is empty for key-wrap algorithms.                                                                                                                                      |
|                                       | AES-GCM IV must be 96 bits (12 bytes), got {actual_length}                                    | Thrown if IV for AES-GCM is not 12 bytes.                                                                                                                                                           |
| `SECURITY (AEADBadTagException)`      | Authentication tag verification failed.                                                       | Thrown if HMAC tag verification fails during AES-CBC-HS decryption.                                                                                                                                 |
| `SECURITY (NoSuchAlgorithmException)` | Unsupported content encryption: {enc_value}.                                                  | Thrown if internal routing doesn't recognize content encryption algorithm.                                                                                                                          |

These exceptions are a subset of the exceptions that can be thrown from the System namespace. Refer to [Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/exception/apex-classes-exception-methods.md)

For CBC, the `Crypto` class uses AES / CBC / PKCS7 padding, which is vulnerable to a [Padding Oracle](https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/09-Testing_for_Weak_Cryptography/02-Testing_for_Padding_Oracle) attack. You can protect against a Padding Oracle attack by using the Encrypt-then-MAC method. In this method, you encrypt the cipher text and MAC separately.

- For encryption, first encrypt the data with AES by using one encryption key. Then, with a different encryption key, use the [generateMac(algorithmName, input, privateKey)](#generatemacalgorithmname-input-privatekey) method to generate a message authentication code (MAC) for the cipher text. Append the MAC to the cipher text before sending it to its recipient.
- For decryption, start by checking the authenticity and integrity of the cipher text by using the [verifyHMac(algorithmName, data, privateKey, macToVerify)](#verifyhmacalgorithmname-data-privatekey-mactoverify) method. If either the authenticity or integrity check fails, throw an exception and don’t decrypt the cipher text. The decryption of the cipher text must only happen in a second step, after the message authenticity and integrity has been verified.

You can also protect against a Padding Oracle attack by using a GCM encryption algorithm.

## Other Errors

Under rare conditions you may encounter the `invalid_client` error from the JSON Web Tokens (JWT) service.

| Error            | Message                                                                                 | Description                                                                                                       |
| ---------------- | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `invalid_client` | The actual text varies, but describes the inability to validate the client credentials. | The JWT public certificate in the Salesforce Connected Application doesn’t appear to match the known private key. |

For Shield Platform Encryption, this error can happen when you use a custom JWT implementation that uses the P11363 format, and you also want to use the `ECDSA-SHA256` algorithm. The solution is to specify the `ECDSA-SHA256-PLAIN` algorithm instead. The `ECDSA-SHA256-PLAIN` is available to the several `sign()` and `verify()` methods.

For example, in order to comply with your program requirements, you sign your token using the Elliptic Curve Digital Signature Algorithm (ECDSA) with the P-256 curve. This algorithm is in the P1363 format, so when you try to use `Crypto.verify()` using the `ECDSA SHA256`, you receive a response containing `invalid_client`. You change `ECDSA-SHA256` to `ECDSA-SHA256-PLAIN` and the error is resolved.

## Running the Crypto Class Samples

Each of the methods in this section contains a code sample to demonstrate the method's use. The samples use curl to make calls into your Salesforce org. Use your preferred developer environment to run the samples. Use the Salesforce developer [Introduction to REST API](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/intro_rest.htm) for basic information on making REST calls into Salesforce. Also, [Introducing the Salesforce Shield Platform Encryption REST API](https://developer.salesforce.com/docs/atlas.en-us.platform_encryption_rest_api_guide.meta/platform_encryption_rest_api_guide/api_rest_encryption.htm) gives you starter information on using REST to work with Shield Platform Encryption.

**See Also**

- [Encrypt-then-MAC (EtM)](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/%3Chttps://en.wikipedia.org/wiki/Authenticated_encryption#Encrypt-then-MAC_(EtM)>)
- [ISO/IEC 19772:2020 - Information Security Authenticated Encryption](https://www.iso.org/standard/81550.html)
- [Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/exception/apex-classes-exception-methods.md)

## Crypto Methods

The following are methods for `Crypto`. All methods are static.

- **[decrypt(algorithm, enc, privateKey, ephemeralPublicKey, encryptedKey, iv, ciphertext, tag, aad)](#decryptalgorithm-enc-privatekey-ephemeralpublickey-encryptedkey-iv-ciphertext-tag-aad)**


    Decrypts a JWE (JSON Web Encryption) token using ECDH-ES key agreement with AES Key Wrap algorithms. Use this method to decrypt ID tokens from identity providers (e.g., Singpass, Corppass) that use JWE for additional security.

- **[decrypt(algorithmName, secretKey, initializationVector, encryptedData)](#decryptalgorithmname-secretkey-initializationvector-encrypteddata)**


    Decrypts the _encryptedData_ blob by using the specified algorithm, private key, and initialization vector. Use this method to decrypt blobs encrypted by using a third-party application or the `encrypt` method.

- **[decryptWithManagedIV(algorithmName, secretKey, IVAndCipherText)](#decryptwithmanagedivalgorithmname-secretkey-ivandciphertext)**


    Decrypts the _IVAndCipherText_ blob by using the specified algorithm and private key. Use this method to decrypt blobs encrypted by using a third-party application or the `encryptWithManagedIV` method. This version of decryptWithManagedIV doesn’t use additional authentication data.

- **[decryptWithManagedIV(algorithmName, secretKey, IVAndCipherText, aaData)](#decryptwithmanagedivalgorithmname-secretkey-ivandciphertext-aadata)**


    Decrypts the _IVAndCipherText_ blob by using the specified algorithm and private key. Use this method to decrypt blobs encrypted by using a third-party application or the `encryptWithManagedIV` method. This version of decryptWithManagedIV uses additional authentication data. CBC isn’t supported for this method.

- **[encrypt(algorithm, enc, recipientPublicKey, ephemeralPrivateKey, ephemeralPublicKey, cek, iv, plaintext, aad)](#encryptalgorithm-enc-recipientpublickey-ephemeralprivatekey-ephemeralpublickey-cek-iv-plaintext-aad)**


    Encrypts plaintext using ECDH-ES key agreement with AES Key Wrap algorithms, producing a JWE token. Use this method for encrypting sensitive data that only the recipient can decrypt.

- **[encrypt(algorithmName, secretKey, initializationVector, clearData)](#encryptalgorithmname-secretkey-initializationvector-cleardata)**


    Encrypts the _clearData_ blob by using the specified algorithm, private key, and initialization vector. Use this method when you want to specify your own initialization vector.

- **[encryptWithManagedIV(algorithmName, secretKey, clearText)](#encryptwithmanagedivalgorithmname-secretkey-cleartext)**


    Encrypts the _clearText_ blob by using the specified algorithm and private key. Use this method when you want Salesforce to generate the initialization vector. This version of encryptWithManagedIV doesn’t use additional authentication data.

- **[encryptWithManagedIV(algorithmName, secretKey, clearText, aaData)](#encryptwithmanagedivalgorithmname-secretkey-cleartext-aadata)**


    Encrypts the _clearText_ blob by using the specified algorithm and private key. Use this method when you want Salesforce to generate the initialization vector. This version of encryptWithManagedIV uses additional authentication data. CBC isn’t supported for this method.

- **[generateAesKey(size)](#generateaeskeysize)**


    Generates an Advanced Encryption Standard (AES) key.

- **[generateDigest(algorithmName, input)](#generatedigestalgorithmname-input)**


    Computes a secure, one-way hash digest using the specified algorithm on the supplied _input_ blob.

- **[generateKeyPair(algorithm)](#generatekeypairalgorithm)**


    Generates an asymmetric cryptographic key pair for digital signatures, key agreement protocols (ECDH), or DPoP token generation. The returned blob contains both keys; extract them using `getPrivateKey()` and `getPublicKey()` methods.

- **[generateMac(algorithmName, input, privateKey)](#generatemacalgorithmname-input-privatekey)**


    Computes a message authentication code (MAC) for the _input_ blob value using the private key and the specified algorithm.

- **[getPrivateKey(keyPairBlob)](#getprivatekeykeypairblob)**


    Extracts the private key from a combined key pair blob returned by `generateKeyPair()`.

- **[getPublicKey(keyPairBlob)](#getpublickeykeypairblob)**


    Extracts the public key from a combined key pair blob returned by `generateKeyPair()`.

- **[getRandomInteger()](#getrandominteger)**


    Returns a random integer value.

- **[getRandomLong()](#getrandomlong)**


    Returns a random long value.

- **[parseJwe(jweToken)](#parsejwejwetoken)**


    Parses a JWE (JSON Web Encryption) compact serialization token and returns a structured JweToken object containing all components needed for decryption. Use this method as an alternative to manually parsing the JWE compact serialization string.

- **[sign(algorithmName, input, privateKey)](#signalgorithmname-input-privatekey)**


    Computes a unique digital signature for the _input_ blob value, using the specified algorithm and the supplied private key.

- **[signWithCertificate(algorithmName, input, certDevName)](#signwithcertificatealgorithmname-input-certdevname)**


    Computes a unique digital signature for the input blob value, using the specified algorithm and the supplied certificate and key pair.

- **[signXML(algorithmName, node, idAttributeName, certDevName)](#signxmlalgorithmname-node-idattributename-certdevname)**


    Envelops the signature into an XML document.

- **[signXML(algorithmName, node, idAttributeName, certDevName, refChild)](#signxmlalgorithmname-node-idattributename-certdevname-refchild)**


    Inserts the signature envelope before the specified child node.

- **[verify(algorithmName, data, signature, publicKey)](#verifyalgorithmname-data-signature-publickey)**


    Verifies the digital signature for the _data_ blob using the specified algorithm and the supplied public key. Use this method to verify a blob signed by a digital signature created using a third-party application or the sign method.

- **[verify(algorithmName, data, signature, certDevName)](#verifyalgorithmname-data-signature-certdevname)**


    Verifies the digital signature for the _data_ blob using the specified algorithm and the public key associated with _certDevName_. Use this method to verify a blob signed by a digital signature created using a third-party application or the `signWithCertificate` method.

- **[verifyHMac(algorithmName, data, privateKey, macToVerify)](#verifyhmacalgorithmname-data-privatekey-mactoverify)**


    Verifies the HMAC signature for the _data_ blob using the specified algorithm, input data, private key, and the mac. Use this method to verify a blob signed by a digital signature created using a third-party application or the sign method.

### `decrypt(algorithm, enc, privateKey, ephemeralPublicKey, encryptedKey, iv, ciphertext, tag, aad)`

Decrypts a JWE (JSON Web Encryption) token using ECDH-ES key agreement with AES Key Wrap algorithms. Use this method to decrypt ID tokens from identity providers (e.g., Singpass, Corppass) that use JWE for additional security.

#### Signature

`public static Blob decrypt( String algorithm, String enc, Blob privateKey, Blob ephemeralPublicKey, Blob encryptedKey, Blob iv, Blob ciphertext, Blob tag, Blob aad )`


#### Parameters

- **_algorithm_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

  The JWE key agreement algorithm supports these values for _algorithm_. See [Crypto Class](#crypto-class) for details on each algorithm.

  - `ECDH-ES+A128KW`
  - `ECDH-ES+A192KW`
  - `ECDH-ES+A256KW`

- **_enc_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

  The content encryption algorithm used to encrypt the JWE payload supports these values for _enc_. See [Crypto Class](#crypto-class) for details on each algorithm.

  - `A128GCM`
  - `A192GCM`
  - `A256GCM`
  - `A128CBC-HS256`
  - `A192CBC-HS384`
  - `A256CBC-HS512`

- **_privateKey_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  Your static private key (PKCS\#8 DER format) for ECDH key agreement.

- **_ephemeralPublicKey_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  The sender's ephemeral public key (X.509 DER format) from the JWE header.

- **_encryptedKey_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  The wrapped Content Encryption Key (CEK) from the JWE.

- **_iv_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  The initialization vector from the JWE.

- **_ciphertext_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  The encrypted payload from the JWE.

- **_tag_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  The GCM authentication tag from the JWE.

- **_aad_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  The Additional Authenticated Data (typically the base64url-encoded JWE header).

#### Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

The decrypted plaintext. For OAuth/OIDC flows, this is typically a JWS (signed JWT) that requires additional verification.

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to test this function. Create this Apex class.



```apex

public class TestDecryptJwe {
public void testDecryptJwe() {

// Recipient key pair (needed for decryption)
Blob recipientKeyPair = Crypto.generateKeyPair('EC-P256'); Blob recipientPrivateKey = Crypto.getPrivateKey(recipientKeyPair); Blob recipientPublicKey  = Crypto.getPublicKey(recipientKeyPair);
  // Ephemeral key pair used for ECDH-ES key agreement
  Blob ephemeralKeyPair = Crypto.generateKeyPair('EC-P256');
  Blob ephemeralPrivateKey = Crypto.getPrivateKey(ephemeralKeyPair);
  Blob ephemeralPublicKey  = Crypto.getPublicKey(ephemeralKeyPair);

  Blob cek = Crypto.generateAesKey(128);
  Blob iv  = EncodingUtil.convertFromHex('a0a1a2a3a4a5a6a7a8a9aaab');
  Blob aad = Blob.valueOf('');
  String message = 'This is a secret message encrypted with JWE!';
  Blob plaintext = Blob.valueOf(message);

  // Produce a JWE compact token
  Blob jweBlob = Crypto.encrypt(
      'ECDH-ES+A128KW',
      'A128GCM',
      recipientPublicKey,
      ephemeralPrivateKey,
      ephemeralPublicKey,
      cek,
      iv,
      plaintext,
      aad
  );

  // Step 1: parseJwe() to unpack the token components
  JweToken token = Crypto.parseJwe(jweBlob);
  System.debug('Parsed JWE alg=' + token.getAlgorithm()
             + ', enc=' + token.getEncryptionAlgorithm());

  // Step 2: decrypt() using the parsed fields
  Blob decrypted = Crypto.decrypt(
      token.getAlgorithm(),
      token.getEncryptionAlgorithm(),
      recipientPrivateKey,
      token.getEphemeralPublicKey(),
      token.getEncryptedKey(),
      token.getIv(),
      token.getCiphertext(),
      token.getTag(),
      token.getAad()
  );

  System.debug('Decrypted Payload: ');
  System.debug(decrypted.toString());
  System.debug('Round-trip match: ' + (message == decrypted.toString()));
}
}
```

To invoke this method, run:



```apex
TestDecryptJwe tdj = new TestDecryptJwe();
tdj.testDecryptJwe();

```

### `decrypt(algorithmName, secretKey, initializationVector, encryptedData)`

Decrypts the _encryptedData_ blob by using the specified algorithm, private key, and initialization vector. Use this method to decrypt blobs encrypted by using a third-party application or the `encrypt` method.

#### Signature

`public static Blob decrypt(String algorithmName, Blob secretKey, Blob initializationVector, Blob cipherText)`


#### Parameters

- **_algorithmName_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

  This version of decrypt supports these values for _algorithmName_. See [Crypto Class](#crypto-class) for details on each algorithm.

  - `AES128`, `AES128-CBC`
  - `AES192`, `AES192-CBC`
  - `AES256`, `AES256-CBC`
  - `AES256-GCM`

- **_secretKey_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  Private key text. The length of _secretKey_ must match the size required by _algorithmName_: 128 bits, 192 bits, or 256 bits, which is 16 bytes, 24 bytes, or 32 bytes, respectively. You can use a third-party application or the `generateAesKey` method to generate this key.

- **_initializationVector_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  - For CBC, the 128 bit (16 byte) IV. The IV must be 128 bits (16 bytes.)
  - For GCM, don’t provide an IV. Any non-null IV will result in an error.

- **_encryptedData_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  The content to decrypt.

#### Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

Contains the decrypted contents of _cipherText_.

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to test this function. Create this Apex class.



```kotlin

    public with sharing class TestDecrypt {

        public void testDecrypt(){
            // 16-byte string
            Blob exampleIv = Blob.valueOf('Example of IV123');
            Blob key = Crypto.generateAesKey(128);
            Blob data = Blob.valueOf('Data to be encrypted');
            Blob encrypted = Crypto.encrypt('AES128', key, exampleIv, data);

            Blob decrypted = Crypto.decrypt('AES128', key, exampleIv, encrypted);
            String decryptedString = decrypted.toString();
            System.debug('Decrypted Value: ' + decryptedString);
            Assert.areEqual('Data to be encrypted', decryptedString, 'Error: not equal!');
            return;
        }
    }
```

To invoke this method, run:



```apex
TestDecrypt td = new TestDecrypt();
td.testDecrypt();
```

### `decryptWithManagedIV(algorithmName, secretKey, IVAndCipherText)`

Decrypts the _IVAndCipherText_ blob by using the specified algorithm and private key. Use this method to decrypt blobs encrypted by using a third-party application or the `encryptWithManagedIV` method. This version of decryptWithManagedIV doesn’t use additional authentication data.

#### Signature

`public static Blob decryptWithManagedIV(String algorithmName, Blob secretKey, Blob IVAndCipherText)`


#### Parameters

- **_algorithmName_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

  decryptWithManagedIV supports all these values for _algorithmName_. See [Crypto Class](#crypto-class) for details on each algorithm.

  - `AES128`, `AES128-CBC`
  - `AES192`, `AES192-CBC`
  - `AES256`, `AES256-CBC`
  - `AES256-GCM`

- **_secretKey_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  Private key text. The length of _secretKey_ must match the size required by _algorithmName_: 128 bits, 192 bits, or 256 bits, which is 16 bytes, 24 bytes, or 32 bytes, respectively. You can use a third-party application or the `generateAesKey` method to generate this key for you.

- **_IVAndCipherText_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  A concatenation of the initialization vector and the encrypted text that you want to decrypt.

  - For CBC, _IVAndCipherText_ must contain IV + ciphertext, where the IV must be the first 128 bits (16 bytes) with the ciphertext following.
  - FOR GCM, _IVAndCipherText_ must contain the length of the IV (always 12) followed by a 96 bit (12 byte) IV, with the ciphertext following.

#### Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

Contains the decrypted contents of _IVAndCipherText_.

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to test this function. Create this Apex class.



```apex
    public with sharing class TestDecryptWithManagedIV {

        public void testDecryptWithManagedIV(){
            String algorithmName = 'AES128';
            Blob key = Crypto.generateAesKey(128);
            Blob data = Blob.valueOf('Data to be encrypted');
            Blob encrypted = Crypto.encryptWithManagedIV(algorithmName, key, data);
            Blob decrypted = Crypto.decryptWithManagedIV(algorithmName, key, encrypted);
            String decryptedString = decrypted.toString();
            Assert.areEqual('Data to be encrypted', decryptedString, 'Error: the strings are not equal!');

        }
    }
```

To invoke this method, run:



```apex
TestDecryptWithManagedIV tdiv = new TestDecryptWithManagedIV();
tdiv.testDecryptWithManagedIV();
```

### `decryptWithManagedIV(algorithmName, secretKey, IVAndCipherText, aaData)`

Decrypts the _IVAndCipherText_ blob by using the specified algorithm and private key. Use this method to decrypt blobs encrypted by using a third-party application or the `encryptWithManagedIV` method. This version of decryptWithManagedIV uses additional authentication data. CBC isn’t supported for this method.

#### Signature

`public static Blob decryptWithManagedIV(String algorithmName, Blob secretKey, Blob IVAndCipherText, Blob aaData)`


#### Parameters

- **_algorithmName_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

  decryptWithManagedIV supports all these values for _algorithmName_. See [Crypto Class](#crypto-class) for details on each algorithm.

  - `AES256-GCM`

- **_secretKey_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  Private key text. The length of _secretKey_ must match the size required by _algorithmName_: 128 bits, 192 bits, or 256 bits, which is 16 bytes, 24 bytes, or 32 bytes, respectively. You can use a third-party application or the `generateAesKey` method to generate this key for you.

- **_IVAndCipherText_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  _IVAndCipherText_ must contain the length of the IV (always 12) followed by a 96 bit (12 byte) IV, with the ciphertext following.

- **_aaData_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  Additional authentication data. This value is required.

#### Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

Contains the decrypted contents of _IVAndCipherText_.

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to test this function. Create this Apex class.



```apex
    public with sharing class TestDecryptWithManagedIV {

        public void testDecryptWithManagedIV(){
            String algorithmName = 'AES256-GCM';
            Blob key = Crypto.generateAesKey(256);
            Blob data = Blob.valueOf('Data to be encrypted');
            Blob aad = Blob.valueOf('Additional tag');
            Blob encrypted = Crypto.encryptWithManagedIV(algorithmName, key, data, aad);
            Blob decrypted = Crypto.decryptWithManagedIV(algorithmName, key, encrypted, aad);
            String decryptedString = decrypted.toString();
            Assert.areEqual('Data to be encrypted', decryptedString, 'Error: the strings are not equal!');

        }
    }
```

To invoke this method, run:



```apex
TestDecryptWithManagedIV tdiv = new TestDecryptWithManagedIV();
tdiv.testDecryptWithManagedIV();
```

### `encrypt(algorithm, enc, recipientPublicKey, ephemeralPrivateKey, ephemeralPublicKey, cek, iv, plaintext, aad)`

Encrypts plaintext using ECDH-ES key agreement with AES Key Wrap algorithms, producing a JWE token. Use this method for encrypting sensitive data that only the recipient can decrypt.

#### Signature

`public static Blob encrypt( String algorithm, String enc, Blob recipientPublicKey, Blob ephemeralPublicKey, Blob ephemeralPrivateKey, Blob cek, Blob iv, Blob plaintext, Blob aad )`


#### Parameters

- **_algorithm_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

  This version of decrypt supports these values for _algorithm_. See [Crypto Class](#crypto-class) for details on each algorithm.

  - `ECDH-ES+A128KW`
  - `ECDH-ES+A192KW`
  - `ECDH-ES+A256KW`

- **_enc_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

  The JWE key agreement algorithm supports these values for _enc_. See [Crypto Class](#crypto-class) for details on each algorithm.

  - `A128GCM`, `A128CBC-HS256`
  - `A192GCM`, `A192CBC-HS384`
  - `A256GCM`, `A256CBC-HS512`

- **_recipientPublicKey_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  The recipient's public key (X.509 DER format) for ECDH key agreement.

- **_ephemeralPrivateKey_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  Your ephemeral private key (from _generateKeyPair()._).

- **_ephemeralPublicKey_**:
- Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  The sender's ephemeral public key (X.509 DER format) from the JWE header.

- **_cek_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  A random CEK (from _generateAesKey()_). Must match the AES key size for the chosen algorithm.

- **_iv_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  The initialization vector from the JWE.

- **_plaintext_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  The data to encrypt.

- **_aad_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  The Additional Authenticated Data for authenticated encryption (typically empty for compact serialization).

#### Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

The encrypted JWE token in compact serialization format: `header.encryptedKey.iv.ciphertext.tag`

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to test this function. Create this Apex class.



```apex

public class TestEncryptJwe {
public void testEncryptJwe() {
  // Recipient (the party who will eventually decrypt) key pair
  Blob recipientKeyPair = Crypto.generateKeyPair('EC-P256');
  Blob recipientPublicKey = Crypto.getPublicKey(recipientKeyPair);

  // Ephemeral key pair used for ECDH-ES key agreement
  Blob ephemeralKeyPair = Crypto.generateKeyPair('EC-P256');
  Blob ephemeralPrivateKey = Crypto.getPrivateKey(ephemeralKeyPair);
  Blob ephemeralPublicKey  = Crypto.getPublicKey(ephemeralKeyPair);

  // Content Encryption Key + IV + (empty) AAD
  Blob cek = Crypto.generateAesKey(128);
  Blob iv  = EncodingUtil.convertFromHex('a0a1a2a3a4a5a6a7a8a9aaab');
  Blob aad = Blob.valueOf('');

  Blob plaintext = Blob.valueOf('This is a secret message encrypted with JWE!');

  Blob jweBlob = Crypto.encrypt(
      'ECDH-ES+A128KW',   // key agreement algorithm
      'A128GCM',           // content encryption algorithm
      recipientPublicKey,
      ephemeralPrivateKey,
      ephemeralPublicKey,
      cek,
      iv,
      plaintext,
      aad
  );

  System.debug('Generated JWE Compact Token: ');
  System.debug(jweBlob.toString());
 }
}

```

To invoke this method, run:



```apex
TestEncrypt te = new TestEncrypt();
te.testEncrypt();
```

### `encrypt(algorithmName, secretKey, initializationVector, clearData)`

Encrypts the _clearData_ blob by using the specified algorithm, private key, and initialization vector. Use this method when you want to specify your own initialization vector.

#### Signature

`public static Blob encrypt(String algorithmName, Blob secretKey, Blob initializationVector, Blob clearData)`


#### Parameters

- **_algorithmName_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

  Algorithm for encrypting _clearText_. encrypt supports all these values for _algorithmName_. See [Crypto Class](#crypto-class) for details on each algorithm.

  - `AES128`, `AES128-CBC`
  - `AES192`, `AES192-CBC`
  - `AES256`, `AES256-CBC`
  - `AES256-GCM`

- **_secretKey_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  Private key text. The length of _secretKey_ must match the size required by _algorithmName_: 128 bits, 192 bits, or 256 bits, which is 16 bytes, 24 bytes, or 32 bytes, respectively. You can use a third-party application or the `generateAesKey` method to generate this key for you.

- **_initializationVector_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  - For CBC, any 128 bit (16 byte) string to provide the initial state to this method. The initialization vector must be 128 bits (16 bytes.)
  - For GCM, don’t provide an IV. Any non-null IV results in an error.

- **_clearData_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  The content that you want to encrypt.

#### Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

Contains the encrypted contents of _clearText_.

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to test this function. Create this Apex class.



```apex

    public with sharing class TestEncrypt {

        public void testEncrypt(){
            Blob exampleIv = Blob.valueOf('Example of IV123');
            Blob key = Crypto.generateAesKey(128);
            Blob data = Blob.valueOf('Encryption Example Text.');
            Blob encrypted = Crypto.encrypt('AES128', key, exampleIv, data);

            Blob decrypted = Crypto.decrypt('AES128', key, exampleIv, encrypted);
            String decryptedString = decrypted.toString();
            Assert.areEqual('Encryption Example Text.', decryptedString, 'Error: the values are not equal!');
            return;
        }
    }
```

To invoke this method, run:



```apex
TestEncrypt te = new TestEncrypt();
te.testEncrypt();
```

### `encryptWithManagedIV(algorithmName, secretKey, clearText)`

Encrypts the _clearText_ blob by using the specified algorithm and private key. Use this method when you want Salesforce to generate the initialization vector. This version of encryptWithManagedIV doesn’t use additional authentication data.

#### Signature

`public static Blob encryptWithManagedIV(String algorithmName, Blob secretKey, Blob clearText)`


#### Parameters

- **_algorithmName_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

  encryptWithManagedIV supports all these values for _algorithmName_. See [Crypto Class](#crypto-class) for details on each algorithm.

  - `AES128`, `AES128-CBC`
  - `AES192`, `AES192-CBC`
  - `AES256`, `AES256-CBC`
  - `AES256-GCM`

- **_secretKey_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  Private key text. The length of _secretKey_ must match the size required by _algorithmName_: 128 bits, 192 bits, or 256 bits, which is 16 bytes, 24 bytes, or 32 bytes, respectively. You can use a third-party application or the `generateAesKey` method to generate this key for you.

- **_clearText_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  The content you want to encrypt.

#### Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

Contains the encrypted contents of _clearText_.

- For CBC, the initialization vector is stored as the first 128 bits (16 bytes) of the encrypted blob.
- For GCM, the return value contains the length of the IV (always 12) followed by a 96 bit (12 byte) Salesforce generated IV, with the ciphertext following.

Use either third-party applications or the `decryptWithManagedIV` method to decrypt blobs encrypted with this method. Use the `encrypt` method if you want to generate your own initialization vector.

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to test this function. Create this Apex class.



```apex
    public with sharing class TestEncryptWithManagedIV {

        public void testEncryptWithManagedIV(){
            String algorithmName = 'AES128';
            Blob key = Crypto.generateAesKey(128);
            Blob data = Blob.valueOf('Data to be encrypted');
            Blob encrypted = Crypto.encryptWithManagedIV(algorithmName, key, data);
            Blob decrypted = Crypto.decryptWithManagedIV(algorithmName, key, encrypted);
            String decryptedString = decrypted.toString();
            Assert.areEqual('Data to be encrypted', decryptedString, 'Error: the strings are not equal!');

        }
    }
```

To invoke this method, run:



```apex
TestEncryptWithManagedIV teiv = new TestEncryptWithManagedIV();
teiv.testEncryptWithManagedIV();
```

### `encryptWithManagedIV(algorithmName, secretKey, clearText, aaData)`

Encrypts the _clearText_ blob by using the specified algorithm and private key. Use this method when you want Salesforce to generate the initialization vector. This version of encryptWithManagedIV uses additional authentication data. CBC isn’t supported for this method.

#### Signature

`public static Blob encryptWithManagedIV(String algorithmName, Blob secretKey, Blob clearText, Blob aaData)`


#### Parameters

- **_algorithmName_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

  encryptWithManagedIV supports all these values for _algorithmName_. See [Crypto Class](#crypto-class) for details on each algorithm.

  - `AES256-GCM`

- **_secretKey_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  Private key text. The length of _secretKey_ must match the size required by _algorithmName_: 128 bits, 192 bits, or 256 bits, which is 16 bytes, 24 bytes, or 32 bytes, respectively. You can use a third-party application or the `generateAesKey` method to generate this key for you.

- **_clearText_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  The content you want to encrypt.

- **_aaData_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  Additional authentication data. This is required .

#### Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

Contains the encrypted contents of _clearText_. For GCM, the return value contains the length of the IV (always 12) followed by a 96 bit (12 byte) Salesforce generated IV, with the ciphertext following.

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to test this function. Create this Apex class.



```apex
    public with sharing class TestEncryptWithManagedIV {

        public void testEncryptWithManagedIV(){
            String algorithmName = 'AES256-GCM';
            /*
               No IV if you specify AES256-GCM
            */
            Blob key = Crypto.generateAesKey(256);
            Blob data = Blob.valueOf('Data to be encrypted');
            Blob aad = Blob.valueOf('Additional tag');
            Blob encrypted = Crypto.encryptWithManagedIV(algorithmName, key, data, aad);
            Blob decrypted = Crypto.decryptWithManagedIV(algorithmName, key, encrypted, aad);
            String decryptedString = decrypted.toString();
            Assert.areEqual('Data to be encrypted', decryptedString, 'Error: the strings are not equal!');

        }
    }
```

To invoke this method, run:



```apex
TestEncryptWithManagedIV teiv = new TestEncryptWithManagedIV();
teiv.testEncryptWithManagedIV();
```

### `generateAesKey(size)`

Generates an Advanced Encryption Standard (AES) key.

#### Signature

`public static Blob generateAesKey(Integer size)`


#### Parameters

- **_size_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class) The key's size in bits. Valid values are:

  - 128
  - 192
  - 256

#### Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

Contains the generated AES key.

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to test this function. Create the following Apex class:



```apex

    public with sharing class TestGenerateAESKey {

        public void testGenerateAESKey() {
          Blob key = Crypto.generateAesKey(128);
          System.debug('Generated AES Key: ');
          String strKey = EncodingUtil.base64Encode(key);
          System.debug(strKey);

        }
    }

```

To invoke this method, run the following:



```apex
TestGenerateAESKey tgaes = new TestGenerateAESKey();
tgaes.testGenerateAESKey();
```

### `generateDigest(algorithmName, input)`

Computes a secure, one-way hash digest using the specified algorithm on the supplied _input_ blob.

#### Signature

`public static Blob generateDigest(String algorithmName, Blob input)`


#### Parameters

- **_algorithmName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The algorithm you want to use to generate the digest. Valid values for _algorithmName_ are:

  - `MD5`
  - `SHA1`
  - `SHA3-256`
  - `SHA3-384`
  - `SHA3-512`
  - `SHA-256`
  - `SHA-512`

- **_input_**: Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class) The content for which you want to generate the digest.

#### Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

Contains the generated digest.

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to test this function. Create the following Apex class:



```apex
    public with sharing class TestGenerateDigest {

        public void testGenerateDigest(){
            Blob targetBlob = Blob.valueOf('ExampleMD5String');
            Blob hash = Crypto.generateDigest('MD5', targetBlob);
            String result = EncodingUtil.base64Encode(hash);
            System.debug('Value: ' + result);
        }
    }

```

To invoke this method, run the following:



```apex
TestGenerateDigest tgd = new TestGenerateDigest();
tgd.testGenerateDigest();
```

### `generateKeyPair(algorithm)`

Generates an asymmetric cryptographic key pair for digital signatures, key agreement protocols (ECDH), or DPoP token generation. The returned blob contains both keys; extract them using `getPrivateKey()` and `getPublicKey()` methods.

#### Signature

`public static Blob generateKeyPair(String algorithm)`


#### Parameters

- **_algorithm_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

  generateKeyPair supports these values for _algorithm_. See [Crypto Class](#crypto-class) for details on each algorithm.

  - `ES256`, `ES384`, `ES512`
  - `EC-P256`, `EC-P384`, `EC-P521`
  - `P-256`, `P-384`, `P-521`

#### Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

A combined blob containing both the private and public keys in a custom binary format: `[4-byte length][PKCS#8 private key][X.509 public key]`. Use `getPrivateKey()` and `getPublicKey()` to extract individual keys.

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to test this function. Create this Apex class.



```nolang

public class TestGenerateKeyPair {

    public void testGenerateECKeyPair() {
      Blob keyPair = Crypto.generateKeyPair('EC-P256');
      System.debug('Generated EC-P256 Key Pair: ');
      String strKeyPair = EncodingUtil.base64Encode(keyPair);
      System.debug(strKeyPair);
    }
}

```

To invoke this method, run:



```nolang
TestGenerateKeyPair tkp = new TestGenerateKeyPair();
 tkp.testGenerateECKeyPair();

```

### `generateMac(algorithmName, input, privateKey)`

Computes a message authentication code (MAC) for the _input_ blob value using the private key and the specified algorithm.

#### Signature

`public static Blob generateMac(String algorithmName, Blob input, Blob privateKey)`


#### Parameters

- **_algorithmName_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

  These are valid values for _algorithmName_.

  - `hmacMD5`
  - `hmacSHA1`
  - `hmacSHA256`
  - `hmacSHA512`

- **_input_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  The content for which you want to generate the MAC.

- **_privateKey_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  The key to use to generate the MAC. You may supply a private key that has been encoded using Base64 encoding. However if you do, then you must also supply the Base64-encoded private key when verifying the MAC using the `verifyHMac` method. The value of _privateKey_ can’t exceed 4 KB.

#### Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

The message authentication code.

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to test this function. Create the following Apex class:



```apex
    public with sharing class TestGenerateMAC {

        public void testGenerateMAC() {
            String salt = String.valueOf(Crypto.getRandomInteger());
            String key = 'key';
            Blob data = crypto.generateMac('HmacSHA256',
                                            Blob.valueOf(salt),
                                            Blob.valueOf(key));
            System.debug('Generated MAC: ');
            System.debug(EncodingUtil.base64Encode(data));
        }
    }
```

To invoke this method, run the following:



```apex
TestGenerateMAC tgm = new TestGenerateMAC();
tgm.testGenerateMAC();
```

### `getPrivateKey(keyPairBlob)`

Extracts the private key from a combined key pair blob returned by `generateKeyPair()`.

#### Signature

`public static Blob getPrivateKey(Blob keyPairBlob)`


#### Parameters

- **_keyPairBlob_**

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  The combined key pair blob returned by `generateKeyPair()`.

#### Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

The private key in PKCS#8 DER-encoded format. The extracted EC private key can be used with:

- `sign()` — algorithmName must be ES256, ES384, or ES512 (matching the curve used in `generateKeyPair()`). RSA algorithm names throw `SecurityException`.
- `decrypt(algorithm, enc, privateKey, ephemeralPublicKey, encryptedKey, iv, ciphertext, tag, aad)` — nine-argument JWE ECDH-ES overload only.

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to test this function. Create this Apex class.



```apex

public class TestGetPrivateKey {

    public void testGetPrivateKey() {
      Blob keyPair = Crypto.generateKeyPair('EC-P256');
      Blob privateKey = Crypto.getPrivateKey(keyPair);
      System.debug('Extracted Private Key: ');
      String strPrivateKey = EncodingUtil.base64Encode(privateKey);
      System.debug(strPrivateKey);
    }
}

```

To invoke this method, run:



```apex
TestGetPrivateKey tpk = new TestGetPrivateKey();
 tpk.testGetPrivateKey();

```

### `getPublicKey(keyPairBlob)`

Extracts the public key from a combined key pair blob returned by `generateKeyPair()`.

#### Signature

`public static Blob getPublicKey(Blob keyPairBlob)`


#### Parameters

- **_keyPairBlob_**

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  The combined key pair blob returned by `generateKeyPair()`

#### Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

The public key in X.509 SubjectPublicKeyInfo DER-encoded format. Can be used with `verify()` or `encrypt()` methods.

#### Usage

Extracts the public key component from a key pair blob. The public key is encoded in X.509 format and can be safely shared or embedded in tokens (e.g., DPoP JWT header).

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to test this function. Create this Apex class.



```apex

public class TestGetPublicKey {

    public void testGetPublicKey() {
      Blob keyPair = Crypto.generateKeyPair('EC-P256');
      Blob publicKey = Crypto.getPublicKey(keyPair);
      System.debug('Extracted Public Key: ');
      String strPublicKey = EncodingUtil.base64Encode(publicKey);
      System.debug(strPublicKey);
    }
}

```

To invoke this method, run:



```apex
TestGetPublicKey tpk = new TestGetPublicKey();
tpk.testGetPublicKey();

```

### `getRandomInteger()`

Returns a random integer value.

#### Signature

`public static Integer getRandomInteger()`


#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

Returns a random 4-byte integer. Salesforce invokes the `java.security.SecureRandom` api to generate this number. For information on how the number is generated, see [java.security.SecureRandom](https://docs.oracle.com/en/java/javase/22/docs/api/java.base/java/security/SecureRandom.html).

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to exercise this function. Create the following Apex class:



```apex
    public with sharing class TestGetRandomInteger {

        public void testGetRandomInteger() {
            Integer i1 = Crypto.getRandomInteger();
            Integer i2 = Crypto.getRandomInteger();
            System.debug('Integer 1: ' + i1);
            System.debug('Integer 2: ' + i2);
            Assert.areNotEqual(i1, i2, 'Sorry, those aren’t random!');
            //This is just an example. This is not a true test of randomness
        }
    }
```

To invoke this method, run the following:



```apex
TestGetRandomInteger tri = new TestGetRandomInteger();
tri.testGetRandomInteger();
```

**See Also**

- [java.security.SecureRandom](https://docs.oracle.com/javase%2F9%2Fdocs%2Fapi%2F%2F/java/security/SecureRandom.html)

### `getRandomLong()`

Returns a random long value.

#### Signature

`public static Long getRandomLong()`


#### Return Value

Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)

Returns a random 8-byte long. Salesforce invokes the `java.security.SecureRandom` api to generate this number. For information on how the number is generated, see [java.security.SecureRandom](https://docs.oracle.com/en/java/javase/22/docs/api/java.base/java/security/SecureRandom.html).

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to exercise this function. Create the following Apex class:



```apex
    public with sharing class TestGetRandomLong {

        public void testGetRandomLong() {
            Long L1 = Crypto.getRandomLong();
            Long L2 = Crypto.getRandomLong();
            System.debug('Long 1: ' + L1);
            System.debug('Long 2: ' + L2);
            Assert.areNotEqual(L1, L2, 'Sorry, not random!');
            //This is just an example. This is not a true test of randomness
        }
    }
```

To invoke this method, run the following:



```apex
TestGetRandomLong trl = new TestGetRandomLong();
trl.testGetRandomLong();
```

**See Also**

- [java.security.SecureRandom](https://docs.oracle.com/javase%2F9%2Fdocs%2Fapi%2F%2F/java/security/SecureRandom.html)

### `parseJwe(jweToken)`

Parses a JWE (JSON Web Encryption) compact serialization token and returns a structured JweToken object containing all components needed for decryption. Use this method as an alternative to manually parsing the JWE compact serialization string.

#### Signature

`public static System.JweToken parseJwe(Blob jweToken)`


#### Parameters

- **_jweToken_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  The JWE token in compact serialization format (five dot-separated base64url-encoded parts).

#### Return Value

Type: System.JweToken

A structured object containing parsed JWE components. Use getter methods to access individual fields for use with `decrypt().`

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to test this function. Create this Apex class.



```apex

public class TestParseJwe {
public void testParseJwe() {
    // Generate a JWE token prior to parsing
    Blob recipientKeyPair = Crypto.generateKeyPair('EC-P256');
    Blob recipientPublicKey = Crypto.getPublicKey(recipientKeyPair);
  Blob ephemeralKeyPair = Crypto.generateKeyPair('EC-P256');
  Blob ephemeralPrivateKey = Crypto.getPrivateKey(ephemeralKeyPair);
  Blob ephemeralPublicKey = Crypto.getPublicKey(ephemeralKeyPair);

  Blob cek = Crypto.generateAesKey(128);
  Blob iv = EncodingUtil.convertFromHex('a0a1a2a3a4a5a6a7a8a9aaab');
  Blob aad = Blob.valueOf('');
  Blob plaintext = Blob.valueOf('Hello JWE');

  Blob jweBlob = Crypto.encrypt(
      'ECDH-ES+A128KW',
      'A128GCM',
      recipientPublicKey,
      ephemeralPrivateKey,
      ephemeralPublicKey,
      cek,
      iv,
      plaintext,
      aad
  );
  // Parse the compact JWE
    JweToken token = Crypto.parseJwe(jweBlob);
    System.debug('Parsed JWE: ');
    System.debug('Algorithm:  ' + token.getAlgorithm());
    System.debug('Encryption: ' + token.getEncryptionAlgorithm());
    System.debug('EPK bytes:  ' + token.getEphemeralPublicKey().size());
    System.debug('CEK bytes:  ' + token.getEncryptedKey().size());
    System.debug('IV bytes:   ' + token.getIv().size());
    System.debug('CT bytes:   ' + token.getCiphertext().size());
    System.debug('Tag bytes:  ' + token.getTag().size());
      }

```

To invoke this method, run:



```apex
TestParseJwe tpj = new TestParseJwe();
 tpj.testParseJwe();

```

### `sign(algorithmName, input, privateKey)`

Computes a unique digital signature for the _input_ blob value, using the specified algorithm and the supplied private key.

#### Signature

`public static Blob sign(String algorithmName, Blob input, Blob privateKey)`


#### Parameters

- **_algorithmName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
- **_input_**: sign supports all these values for _algorithmName_. See [Crypto Class](#crypto-class) for details on each algorithm.

  `RSA`, `RSA-SHA1`, `RSA-SHA256`, `RSA-SHA384`, `RSA-SHA512`, `ECDSA-SHA256`, `ECDSA-SHA256-PLAIN`, `ECDSA-SHA384`, `ECDSA-SHA512`, `ES256`, `ES384`, and `ES512`

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class) The data to sign.

- **_privateKey_**: Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class) The key to use for signing. The value of _privateKey_ must be decoded using the `EncodingUtil base64Decode` method, and should be in RSA's [PKCS \#8 (1.2) Private-Key Information Syntax Standard](https://datatracker.ietf.org/doc/html/rfc5958) form. The value can’t exceed 4 KB.

#### Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

The new digital signature.

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to test this function. To run it correctly, you need a PKCS8 private key. At your terminal, use `openssl` to create one. First, create the key. Then convert it to PKCS8:



```bash
$ openssl genrsa -out myprivatekey.pem 1024
$ openssl pkey -in myprivatekey.pem -out myprivatekey.pkcs8.pem
```

After you create the PKCS8 compatible key, you decode just the key portion of the text (without the BEGIN PRIVATE KEY or END PRIVATE KEY lines) for the _privateKey_ parameter.



```apex
    public with sharing class TestSign {

        public void testSign() {
                Blob input = Blob.valueOf('Some text.');
                String algorithmName = 'RSA';
                String rawKey = '<text value of your pkcs8 private key>';

                //no BEGIN PRIVATE KEY or END PRIVATE KEY header/footer !
                Blob privateKey = EncodingUtil.base64Decode(rawKey);
                System.debug(privateKey);
                Blob signedKey = Crypto.sign(algorithmName, input, privateKey);

        }
    }
```

To invoke this method, run the following:



```apex
TestSign ts = new TestSign();
ts.testSign();
```

### `signWithCertificate(algorithmName, input, certDevName)`

Computes a unique digital signature for the input blob value, using the specified algorithm and the supplied certificate and key pair.

#### Signature

`public static Blob signWithCertificate(String algorithmName, Blob input, String certDevName)`


#### Parameters

- **_algorithmName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) signWithCertificate supports all these values for _algorithmName_. See [Crypto Class](#crypto-class) for details on each algorithm.

  `RSA`, `RSA-SHA1`, `RSA-SHA256`, `RSA-SHA384`, `RSA-SHA512`, `ECDSA-SHA256`, `ECDSA-SHA256-PLAIN`, `ECDSA-SHA384`, and `ECDSA-SHA512`

- **_input_**: Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class) The data to sign.
- **_certDevName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The value listed in the `Unique Name` field for a certificate stored in the Salesforce org’s Certificate and Key Management page to use for signing.

  To access the Certificate and Key Management page from Setup, enter `Certificate and Key Management` in the **Quick Find** box, then select **Certificate and Key Management**.

#### Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

The signed content.

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to test this function. Create the following Apex class. For the _TestCertName_ variable, use the unique name value for a self-signed or CA certificate that you have created in the org in which you run this test.



```apex
    public with sharing class TestSignWithCert {

        public void testSignWithCert() {

            String algorithmName = 'RSA';
            Blob input = Blob.valueOf('Test Sign With Certificate.');
            String TestCertName = 'your-cert-unique-name';
            Blob signedKey = Crypto.signWithCertificate(algorithmName, input, TestCertName);
        }
    }
```

To invoke the method, run the following:



```apex
TestSignWithCert tswc = new TestSignWithCert();
tswc.testSignWithCert();
```

### `signXML(algorithmName, node, idAttributeName, certDevName)`

Envelops the signature into an XML document.

#### Signature

`public Void signXML(String algorithmName, Dom.XmlNode node, String idAttributeName, String certDevName)`


#### Parameters

- **_algorithmName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) signWithCertificate supports all these values for _algorithmName_. See [Crypto Class](#crypto-class) for details on each algorithm.

  `RSA`, `RSA-SHA1`, `RSA-SHA256`, `RSA-SHA384`, `RSA-SHA512`, `ECDSA-SHA256`, `ECDSA-SHA256-PLAIN`, `ECDSA-SHA384`, and `ECDSA-SHA512`

- **_node_**: Type: [Dom.XmlNode](https://developer.salesforce.com/docs/platform/apex-ref/ns-dom/xmlnode/apex-classes-xml-dom-xmlnode.md#xmlnode-class) The XML node to sign and insert the signature into.
- **_idAttributeName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The full name (including the namespace) of the attribute on the node (XmlNode) to use as the reference ID. If `null`, this method uses the `ID` attribute on the node. If there’s no `ID` attribute, Salesforce generates a new ID and adds it to the node.
- **_certDevName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The unique name for a certificate stored in the Salesforce org’s Certificate and Key Management page to use for signing.

  To access the Certificate and Key Management page from Setup, enter `Certificate and Key Management` in the **Quick Find** box, then select **Certificate and Key Management**.

#### Return Value

Type: void

This method doesn’t return a value. The signature envelope is inserted within _node_.

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to test this function. Create the following Apex class. For the _testCertName_ variable, use the unique name value for a self-signed or CA certificate that you have created in the org in which you run this test.



```apex
  public with sharing class TestSignXML {
    public void testSignXML() {
      String algorithmName = 'RSA';
      String testCertName = 'your-cert-unique-name';
      Dom.Document doc = new Dom.Document();
      String docToLoad = '<?xml version=\"1.0\"?>\n' +
      '<customers>\n' +
      '  <customer id="2">\n' +
      '    <name>Company One</name>\n' +
      '  </customer>\n' +
      '</customers>';
      doc.load(docToLoad);

      System.Crypto.signXML(algorithmName, doc.getRootElement(), null, testCertName);

      //dump the content of the signed XML document to the debug log
      System.Debug(doc.toXmlString());
    }
  }
```

To invoke this method, run the following:



```apex
TestSignXML tswxml = new TestSignXML();
tswxml.testSignXML();
```

### `signXML(algorithmName, node, idAttributeName, certDevName, refChild)`

Inserts the signature envelope before the specified child node.

#### Signature

`public static void signXml(String algorithmName, Dom.XmlNode node, String idAttributeName, String certDevName, Dom.XmlNode refChild)`


#### Parameters

- **_algorithmName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) signWithCertificate supports all these values for _algorithmName_. See [Crypto Class](#crypto-class) for details on each algorithm.

  `RSA`, `RSA-SHA1`, `RSA-SHA256`, `RSA-SHA384`, `RSA-SHA512`, `ECDSA-SHA256`, `ECDSA-SHA256-PLAIN`, `ECDSA-SHA384`, and `ECDSA-SHA512`

- **_node_**: Type: [Dom.XmlNode](https://developer.salesforce.com/docs/platform/apex-ref/ns-dom/xmlnode/apex-classes-xml-dom-xmlnode.md#xmlnode-class) The XML node to sign and insert the signature into.
- **_idAttributeName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The full name (including the namespace) of the attribute on the node (XmlNode) to use as the reference ID. If `null`, this method uses the `ID` attribute on the node. If there’s no `ID` attribute, Salesforce generates a new ID and adds it to the node.
- **_certDevName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The unique name for a certificate stored in the Salesforce org’s Certificate and Key Management page to use for signing.

  To access the Certificate and Key Management page from Setup, enter `Certificate and Key Management` in the **Quick Find** box, then select **Certificate and Key Management**.

- **_refChild_**: [Dom.XmlNode](https://developer.salesforce.com/docs/platform/apex-ref/ns-dom/xmlnode/apex-classes-xml-dom-xmlnode.md#xmlnode-class) The XML node before which to insert the signature. If _refChild_ is `null`, the signature is added at the end.

#### Return Value

Type: Void

This method doesn’t return a value. The signature envelope is inserted within _node_.

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to test this function. Create the following Apex class. For the _testCertName_ variable, use the unique name value for a self-signed or CA certificate that you have created in the org in which you run this test.



```apex
    public with sharing class TestSignXML_2 {
        public void testSignXML_2() {
            String algorithmName = 'RSA';
            String testCertName = 'your-cert-unique-name';
            Dom.Document doc = new Dom.Document();
            String docToLoad = '<?xml version="1.0"?>\n' +
            '<customers>\n' +
            '  <customer id="2">\n' +
            '    <name>Company One</name>\n' +
            '  </customer>\n' +
            '</customers>';
            doc.load(docToLoad);
            Dom.XmlNode rootNode = doc.getRootElement();
            Dom.XmlNode commentNode = rootNode.addCommentNode('SomeComment');

            System.Crypto.signXML(algorithmName, doc.getRootElement(), null, testCertName, commentNode);

            //send the content of the signed XML document to the debug log
            System.Debug(doc.toXmlString());
        }

    }
```

To invoke this method, run the following:



```apex
TestSignXML_2 tswxml2 = new TestSignXML_2();
tswxml2.testSignXML_2();
```

### `verify(algorithmName, data, signature, publicKey)`

Verifies the digital signature for the _data_ blob using the specified algorithm and the supplied public key. Use this method to verify a blob signed by a digital signature created using a third-party application or the sign method.

#### Signature

`public static Boolean verify(String algorithmName, Blob data, Blob signature, Blob publicKey)`


#### Parameters

- **_algorithmName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) verify supports all these values for _algorithmName_. See [Crypto Class](#crypto-class) for details on each algorithm.

  `RSA`, `RSA-SHA1`, `RSA-SHA256`, `RSA-SHA384`, `RSA-SHA512`, `ECDSA-SHA256`, `ECDSA-SHA256-PLAIN`, `ECDSA-SHA384`, `ECDSA-SHA512`, `ES256`, `ES384`, and `ES512`

- **_data_**: Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class) The data whose signature is being verified.
- **_signature_**: Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class) The ECDSA-compliant signature.
- **_publicKey_**: Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class) The value of _publicKey_ must be decoded using the `EncodingUtil.base64Decode` method, and be in X.509 SubjectPublicKeyInfo DER encoded format, matching the algorithm family (RSA public key for `RSA-*`, EC public key for `ECDSA-*`, and `ES*`).

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

`true` if and only if the signature is successfully verified.

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to test this function. To run it correctly, you must:

- generate an X.509 private key and public certificate
- convert the private key to PKCS8
- extract the public key from the public certificate

You provide the private PKCS8 key to the `sign` method, and the extracted public key to the `verify` method (along with the signature you generate with `sign`.

At your terminal, use `openssl` to create the X.509 key pair:



```bash
$ openssl req -x509 -newkey rsa:2048 -keyout myPriv509.key -out myPub509.cert -days 365

```

Convert the private key to PKCS8:



```bash
openssl pkey -in myPriv509.key -out myPriv509pkcs8.pem
```

Extract the public key from `myPub509.cert`:



```bash
openssl x509 -in myPub509.cert -inform pem -pubkey -out myPub509.pem
```

After you create the `myPub509.pem` key, you decode just the key portions of the text (without the BEGIN PRIVATE KEY or END PRIVATE KEY lines) for both the _privateKey_ and _publicKey_ parameters.



```apex
    public with sharing class TestVerify {
        public void testVerify() {

            String algorithmName = 'RSA';
            Blob input = Blob.valueOf('Here is some text.');

            //contents of myPriv509pkcs8.pem
            String myPriv509pkcs8 = 'contents of myPriv509pkcs8.pem';

            Blob privateKey = EncodingUtil.base64Decode(myPriv509pkcs8);

            Blob signature = Crypto.sign(algorithmName, input, privateKey);

            //contents of myPub509.pem
            String publicKeyTxt64 = 'contents of myPub509.pem';

            Blob publicKey = EncodingUtil.base64Decode(publicKeyTxt64);

            Boolean verified = false;
            verified = Crypto.verify(algorithmName, input, signature, publicKey);

            Assert.isTrue(verified);

      }
  }

```

To invoke, run the following:



```apex
TestVerify tv = new TestVerify();
tv.testVerify();
```

**See Also**

- [X.509 Standard](https://www.itu.int/rec/T-REC-X.509)

### `verify(algorithmName, data, signature, certDevName)`

Verifies the digital signature for the _data_ blob using the specified algorithm and the public key associated with _certDevName_. Use this method to verify a blob signed by a digital signature created using a third-party application or the `signWithCertificate` method.

#### Signature

`public static Boolean verify(String algorithmName, Blob data, Blob signature, String certDevName)`

#### Parameters

- **_algorithmName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) verify supports all these values for _algorithmName_. See [Crypto Class](#crypto-class) for details on each algorithm.

  `RSA`, `RSA-SHA1`, `RSA-SHA256`, `RSA-SHA384`, `RSA-SHA512`, `ECDSA-SHA256`, `ECDSA-SHA256-PLAIN`, `ECDSA-SHA384`, and `ECDSA-SHA512`

- **_data_**: Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class) The data to sign.
- **_signature_**: Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class) The RSA or ECDSA signature.
- **_certDevName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The value listed in the `Unique Name` field for a certificate stored in the Salesforce organization’s Certificate and Key Management page to use for signing.

  To access the Certificate and Key Management page from Setup, enter `Certificate and Key Management` in the **Quick Find** box, then select **Certificate and Key Management**.

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

Returns `true` if the signature is successfully verified.

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to test this function. Create the following Apex class. For the _TestCertName_ variable, use the unique name value for a self-signed or CA certificate that you have created in the org in which you run this test.



```apex
    public with sharing class TestVerify_2 {
       public void testVerify_2() {

           String algorithmName = 'RSA';
           Blob input = Blob.valueOf('Test Sign With Certificate.');
           String TestCertName = 'your-cert-unique-name';
           Blob signedKey = Crypto.signWithCertificate(algorithmName, input, TestCertName);

           Boolean verified = false;
           verified = Crypto.verify(algorithmName, input, signedKey, TestCertName);
           Assert.isTrue(verified);
       }
  }

```

To invoke this method, run the following:



```apex
TestVerify_2 tv_2 = new TestVerify_2();
tv_2.testVerify_2();
```

### `verifyHMac(algorithmName, data, privateKey, macToVerify)`

Verifies the HMAC signature for the _data_ blob using the specified algorithm, input data, private key, and the mac. Use this method to verify a blob signed by a digital signature created using a third-party application or the sign method.

#### Signature

`public static Boolean verifyHMac(String algorithmName, Blob data, Blob privateKey, Blob macToVerify)`

#### Parameters

- **_algorithmName_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

  These are valid values for _algorithmName_.

  - `hmacMD5`
  - `hmacSHA1`
  - `hmacSHA256`
  - `hmacSHA512`

- **_data_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  The data to sign.

- **_privateKey_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  If the private key used to generate the MAC was Base64 encoded, then the value of _privateKey_ must also be Base64 encoded. The value cannot exceed 4 KB.

- **_hmacToVerify_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

  The value of the mac must be verified against the provided _privateKey_, _data_, and _algorithmName_.

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

The verification status of the data to verify.

#### Example

You can use your preferred [Salesforce development environment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html) to test this function. Create the following Apex class:



```apex
    public with sharing class TestVerifyMAC {

        public void testVerifyMAC() {
            String salt = String.valueOf(Crypto.getRandomInteger());
            String key = 'key';
            Blob data = crypto.generateMac('HmacSHA256',
                Blob.valueOf(salt),
                Blob.valueOf(key));
            System.debug('Generated MAC: ');
            System.debug(EncodingUtil.base64Encode(data));

            Boolean verified = false;

            verified = Crypto.verifyHMac('HmacSHA256', Blob.valueOf(salt), Blob.valueOf(key), data);
            Assert.areEqual(true, verified);
        }
    }

```

To invoke this method, run the following:



```apex
TestVerifyMAC tvm = new TestVerifyMAC();
tvm.testVerifyMAC();
```
