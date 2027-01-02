---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9571500e692ccb81403013067e52cc23698526310189b763554571c8f8f5c96
title: Class Signature
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.crypto.Signature.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Signature.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 878d011e72189645d27019f195dee732e37e30a15ea2659f5d5683e78357ab53
products:
  - B2C Commerce
---

# Class Signature

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.crypto.Signature](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Signature.md)


This class allows access to signature services offered through the Java
Cryptography Architecture (JCA). At this time the signature/verification implementation of the
methods is based on the default RSA JCE provider of the JDK - sun.security.rsa.SunRsaSign



dw.crypto.Signature is an adapter to the security provider implementation
and covers several digest algorithms:

- SHA1withRSA (deprecated)
- SHA256withRSA
- SHA384withRSA
- SHA512withRSA
- SHA256withRSA/PSS
- SHA384withRSA/PSS
- SHA512withRSA/PSS
- SHA256withECDSA
- SHA384withECDSA
- SHA512withECDSA





Key size generally ranges between 512 and 65536 bits (the latter of which is unnecessarily large).

Default key size for RSA is 1024. SHA384withRSA and SHA512withRSA require a key with length of at least 1024 bits.

For ECDSA, the following key sizes are supported:

- SHA256withECDSA: 256-bit key (NIST P-256)
- SHA384withECDSA: 384-bit key (NIST P-384)
- SHA512withECDSA: 521-bit key (NIST P-521)

When choosing a key size - beware of the tradeoff between security and processing time:

The longer the key, the harder to break it but also it takes more time for the two sides to sign and verify the signature.

An exception will be thrown for keys shorter than 2048 bits in this version of the API.


**Note:** this class handles sensitive security-related data.
Pay special attention to PCI DSS v3. requirements 2, 4, 12, and other relevant requirements.



## Constant Summary

| Constant | Description |
| --- | --- |
| [SUPPORTED_DIGEST_ALGORITHMS_AS_ARRAY](#supported_digest_algorithms_as_array): [String\[\]](TopLevel.String.md) | Supported digest algorithms exposed as a string array |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [Signature](#signature)() |  |

## Method Summary

| Method | Description |
| --- | --- |
| [isDigestAlgorithmSupported](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Signature.md#isdigestalgorithmsupportedstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Checks to see if a digest algorithm is supported |
| [sign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Signature.md#signstring-keyref-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Signs a string and returns a string |
| [sign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Signature.md#signstring-string-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Signs a string and returns a string |
| [signBytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Signature.md#signbytesbytes-keyref-string)([Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Signs bytes and returns bytes |
| [signBytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Signature.md#signbytesbytes-string-string)([Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Signs bytes and returns bytes |
| [verifyBytesSignature](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Signature.md#verifybytessignaturebytes-bytes-certificateref-string)([Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Verifies a signature supplied as bytes |
| [verifyBytesSignature](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Signature.md#verifybytessignaturebytes-bytes-string-string)([Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Verifies a signature supplied as bytes |
| [verifySignature](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Signature.md#verifysignaturestring-string-certificateref-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Verifies a signature supplied as string |
| [verifySignature](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.Signature.md#verifysignaturestring-string-string-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Verifies a signature supplied as string |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### SUPPORTED_DIGEST_ALGORITHMS_AS_ARRAY

- SUPPORTED_DIGEST_ALGORITHMS_AS_ARRAY: [String\[\]](TopLevel.String.md)
  - : Supported digest algorithms exposed as a string array


---

## Constructor Details

### Signature()
- Signature()
  - : 


---

## Method Details

### isDigestAlgorithmSupported(String)
- isDigestAlgorithmSupported(digestAlgorithm: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Checks to see if a digest algorithm is supported

    **Parameters:**
    - digestAlgorithm - the digest algorithm name

    **Returns:**
    - a boolean indicating success (true) or failure (false)


---

### sign(String, KeyRef, String)
- sign(contentToSign: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), privateKey: [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md), digestAlgorithm: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Signs a string and returns a string

    **Parameters:**
    - contentToSign - base64 encoded content to sign
    - privateKey - a reference to a private key entry in the keystore
    - digestAlgorithm - must be one of the currently supported ones

    **Returns:**
    - the base64 encoded signature


---

### sign(String, String, String)
- sign(contentToSign: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), privateKey: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), digestAlgorithm: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Signs a string and returns a string

    **Parameters:**
    - contentToSign - base64 encoded content to sign
    - privateKey - base64 encoded private key
    - digestAlgorithm - must be one of the currently supported ones

    **Returns:**
    - the base64 encoded signature


---

### signBytes(Bytes, KeyRef, String)
- signBytes(contentToSign: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), privateKey: [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md), digestAlgorithm: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)
  - : Signs bytes and returns bytes

    **Parameters:**
    - contentToSign - transformed with UTF-8 encoding into a byte stream
    - privateKey - a reference to a private key entry in the keystore
    - digestAlgorithm - must be one of the currently supported ones

    **Returns:**
    - signature


---

### signBytes(Bytes, String, String)
- signBytes(contentToSign: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), privateKey: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), digestAlgorithm: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)
  - : Signs bytes and returns bytes

    **Parameters:**
    - contentToSign - transformed with UTF-8 encoding into a byte stream
    - privateKey - base64 encoded private key
    - digestAlgorithm - must be one of the currently supported ones

    **Returns:**
    - signature


---

### verifyBytesSignature(Bytes, Bytes, CertificateRef, String)
- verifyBytesSignature(signature: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), contentToVerify: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), certificate: [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md), digestAlgorithm: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Verifies a signature supplied as bytes

    **Parameters:**
    - signature - signature to check as bytes
    - contentToVerify - as bytes
    - certificate - a reference to a trusted certificate
    - digestAlgorithm - must be one of the currently supported ones

    **Returns:**
    - a boolean indicating success (true) or failure (false)


---

### verifyBytesSignature(Bytes, Bytes, String, String)
- verifyBytesSignature(signature: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), contentToVerify: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md), publicKey: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), digestAlgorithm: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Verifies a signature supplied as bytes

    **Parameters:**
    - signature - signature to check as bytes
    - contentToVerify - as bytes
    - publicKey - base64 encoded public key
    - digestAlgorithm - must be one of the currently supported ones

    **Returns:**
    - a boolean indicating success (true) or failure (false)


---

### verifySignature(String, String, CertificateRef, String)
- verifySignature(signature: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), contentToVerify: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), certificate: [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md), digestAlgorithm: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Verifies a signature supplied as string

    **Parameters:**
    - signature - base64 encoded signature
    - contentToVerify - base64 encoded content to verify
    - certificate - a reference to a trusted certificate
    - digestAlgorithm - must be one of the currently supported ones

    **Returns:**
    - a boolean indicating success (true) or failure (false)


---

### verifySignature(String, String, String, String)
- verifySignature(signature: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), contentToVerify: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), publicKey: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), digestAlgorithm: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Verifies a signature supplied as string

    **Parameters:**
    - signature - base64 encoded signature
    - contentToVerify - base64 encoded content to verify
    - publicKey - base64 encoded public key
    - digestAlgorithm - must be one of the currently supported ones

    **Returns:**
    - a boolean indicating success (true) or failure (false)


---


