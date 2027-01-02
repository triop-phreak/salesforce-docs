---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 212306918c900b86ca8da4cd0cf5b8d3e0c355761054a82ed1da57489d5c0157
title: Class JWE
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.crypto.JWE.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWE.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b8d8120d6a9b95526cdbdc7f965b49ba16e79b0ef5fd7326b6180230f371cb3
products:
  - B2C Commerce
---

# Class JWE

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.crypto.JWE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWE.md)

This class represents a JSON Web Encryption (JWE) object.


**Note:** this class handles sensitive security-related data.
Pay special attention to PCI DSS v3 requirements 2, 4, and 12.



## Property Summary

| Property | Description |
| --- | --- |
| [algorithm](#algorithm): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Get the algorithm (`alg`) from the header. |
| [encryptionMethod](#encryptionmethod): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Get the encryption method (`enc`) from the header. |
| [headerMap](#headermap): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)` | Get a copy of the JWE headers as a Map. |
| [keyID](#keyid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Get the key id (`kid`) from the header. |
| [payload](#payload): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Get the decrypted payload. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [JWE](#jwejweheader-string)([JWEHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWEHeader.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Construct a new JWE for encryption. |
| [JWE](#jwejweheader-bytes)([JWEHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWEHeader.md), [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)) | Construct a new JWE for encryption. |

## Method Summary

| Method | Description |
| --- | --- |
| [decrypt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWE.md#decryptkeyref)([KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md)) | Decrypt the payload of this JWE object. |
| [encrypt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWE.md#encryptcertificateref)([CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md)) | Encrypt the payload of this JWE object. |
| [getAlgorithm](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWE.md#getalgorithm)() | Get the algorithm (`alg`) from the header. |
| [getEncryptionMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWE.md#getencryptionmethod)() | Get the encryption method (`enc`) from the header. |
| [getHeaderMap](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWE.md#getheadermap)() | Get a copy of the JWE headers as a Map. |
| [getKeyID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWE.md#getkeyid)() | Get the key id (`kid`) from the header. |
| [getPayload](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWE.md#getpayload)() | Get the decrypted payload. |
| static [parse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWE.md#parsestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Parse a JSON Web Encryption (JWE) object from its compact serialization format. |
| [serialize](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWE.md#serialize)() | Get this JWE in compact serialization form. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### algorithm
- algorithm: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Get the algorithm (`alg`) from the header.


---

### encryptionMethod
- encryptionMethod: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Get the encryption method (`enc`) from the header.


---

### headerMap
- headerMap: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)`
  - : Get a copy of the JWE headers as a Map.


---

### keyID
- keyID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Get the key id (`kid`) from the header.


---

### payload
- payload: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Get the decrypted payload.


---

## Constructor Details

### JWE(JWEHeader, String)
- JWE(header: [JWEHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWEHeader.md), payload: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Construct a new JWE for encryption.

    **Parameters:**
    - header - JWE header. This must include a valid algorithm (`alg`) and encryption method (`enc`). See      [decrypt(KeyRef)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWE.md#decryptkeyref) for a list of supported algorithms.
    - payload - Content that will be encrypted.


---

### JWE(JWEHeader, Bytes)
- JWE(header: [JWEHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWEHeader.md), payload: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md))
  - : Construct a new JWE for encryption.

    **Parameters:**
    - header - JWE header. This must include a valid algorithm (`alg`) and encryption method      (`enc`). See [decrypt(KeyRef)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWE.md#decryptkeyref) for a list of supported algorithms.
    - payload - Content that will be encrypted.


---

## Method Details

### decrypt(KeyRef)
- decrypt(privateKey: [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md)): void
  - : Decrypt the payload of this JWE object.
      
      
      Elliptic Curve (EC) and RSA keys are both supported.
      
      
      Supported EC key management algorithms:
      
      - ECDH-ES
      - ECDH-ES+A128KW
      - ECDH-ES+A192KW
      - ECDH-ES+A256KW
      
      Supported EC curves:
      
      - P-256
      - P-384
      - P-521
      
      Supported RSA key management algorithms:
      
      - RSA-OAEP-256
      - RSA-OAEP-384
      - RSA-OAEP-512
      
      Supported content encryption algorithms:
      
      - A128CBC-HS256
      - A128CBC-HS384
      - A128CBC-HS512
      - A128GCM
      - A192GCM
      - A256GCM


    **Parameters:**
    - privateKey - Reference to private `RSA` or `EC` key to use for decryption.


---

### encrypt(CertificateRef)
- encrypt(publicKey: [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md)): void
  - : Encrypt the payload of this JWE object.
      
      
      Elliptic Curve (EC) and RSA keys are both supported.
      
      
      See [decrypt(KeyRef)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWE.md#decryptkeyref) for the list of supported algorithms and encryption methods.


    **Parameters:**
    - publicKey - Reference to public `RSA` or `EC` key to use for decryption.


---

### getAlgorithm()
- getAlgorithm(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get the algorithm (`alg`) from the header.

    **Returns:**
    - Value of the algorithm or null if missing.


---

### getEncryptionMethod()
- getEncryptionMethod(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get the encryption method (`enc`) from the header.

    **Returns:**
    - Value of the encryption method or null if missing.


---

### getHeaderMap()
- getHeaderMap(): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)
  - : Get a copy of the JWE headers as a Map.

    **Returns:**
    - Copy of the JWE headers.


---

### getKeyID()
- getKeyID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get the key id (`kid`) from the header.

    **Returns:**
    - Value of the key id or null if missing.


---

### getPayload()
- getPayload(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get the decrypted payload.

    **Returns:**
    - Payload or null if the payload is encrypted.


---

### parse(String)
- static parse(jwe: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [JWE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWE.md)
  - : Parse a JSON Web Encryption (JWE) object from its compact serialization format.

    **Parameters:**
    - jwe - JWE in compact serialization format.

    **Returns:**
    - JWE object.


---

### serialize()
- serialize(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get this JWE in compact serialization form.

    **Returns:**
    - Compact serialized object.


---


