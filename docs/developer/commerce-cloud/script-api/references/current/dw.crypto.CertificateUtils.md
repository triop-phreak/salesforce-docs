---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4915757ab15f93097ebb9d2b962395c6cad38d013702ef078dc0e4e703cc4cad
title: Class CertificateUtils
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.crypto.CertificateUtils.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateUtils.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2424a717f57baf354fe1eb73b61b935859e33a426f5b8df8f01daa4f0113470b
products:
  - B2C Commerce
---

# Class CertificateUtils

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.crypto.CertificateUtils](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateUtils.md)

Utilities for managing certificates and keys.


## Constructor Summary

| Constructor | Description |
| --- | --- |
| [CertificateUtils](#certificateutils)() |  |

## Method Summary

| Method | Description |
| --- | --- |
| static [getCertificate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateUtils.md#getcertificatecertificateref)([CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md)) | Gets the certificate from the given certificate reference. |
| static [getCertificate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateUtils.md#getcertificatekeyref)([KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md)) | Gets the public certificate from the given private key reference. |
| static [getEncodedCertificate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateUtils.md#getencodedcertificatecertificateref)([CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md)) | Encode the certificate to the base64-encoded DER format. |
| static [getEncodedPublicKey](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateUtils.md#getencodedpublickeycertificateref)([CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md)) | Gets the public key from the given certificate reference. |
| static [parseEncodedCertificate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateUtils.md#parseencodedcertificatestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Parse the certificate from the base64-encoded DER format. |
| static [parseEncodedPublicKey](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateUtils.md#parseencodedpublickeystring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Parse the public key from the given key in X.509 SubjectPublicKeyInfo format. |
| static [parsePublicKeyFromJWK](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateUtils.md#parsepublickeyfromjwkstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Parse the public key from the given base64-encoded JWK string. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constructor Details

### CertificateUtils()
- CertificateUtils()
  - : 


---

## Method Details

### getCertificate(CertificateRef)
- static getCertificate(certificateRef: [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md)): [X509Certificate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.X509Certificate.md)
  - : Gets the certificate from the given certificate reference.

    **Parameters:**
    - certificateRef - the certificate reference

    **Returns:**
    - The X509Certificate

    **Throws:**
    - Exception - if the reference is invalid or does not refer to an X.509 certificate


---

### getCertificate(KeyRef)
- static getCertificate(keyRef: [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md)): [X509Certificate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.X509Certificate.md)
  - : Gets the public certificate from the given private key reference.

    **Parameters:**
    - keyRef - the key reference

    **Returns:**
    - The X509Certificate

    **Throws:**
    - Exception - if the reference is invalid or there is no X.509 certificate


---

### getEncodedCertificate(CertificateRef)
- static getEncodedCertificate(certificateRef: [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Encode the certificate to the base64-encoded DER format.

    **Parameters:**
    - certificateRef - the certificate to encode

    **Returns:**
    - base64-encoded DER certificate


---

### getEncodedPublicKey(CertificateRef)
- static getEncodedPublicKey(certificateRef: [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Gets the public key from the given certificate reference.
      
      
      It is exported in the standard X.509 SubjectPublicKeyInfo format and base64-encoded.


    **Parameters:**
    - certificateRef - the certificate reference with the public key to encode

    **Returns:**
    - The encoded public key


---

### parseEncodedCertificate(String)
- static parseEncodedCertificate(certificate: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md)
  - : Parse the certificate from the base64-encoded DER format.

    **Parameters:**
    - certificate - The encoded certificate

    **Returns:**
    - Reference to the parsed certificate


---

### parseEncodedPublicKey(String, String)
- static parseEncodedPublicKey(algorithm: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), encodedKey: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md)
  - : Parse the public key from the given key in X.509 SubjectPublicKeyInfo format.
      
      
      The resulting reference contains only the public key. It can be used for cryptographic operations, but not
      anything that requires the full certificate.


    **Parameters:**
    - algorithm - The public key algorithm, either `EC` or `RSA`
    - encodedKey - The encoded key

    **Returns:**
    - Reference to the public key


---

### parsePublicKeyFromJWK(String)
- static parsePublicKeyFromJWK(jwk: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md)
  - : Parse the public key from the given base64-encoded JWK string.
      
      
      This returns the public key portion of the JWK, not the `x5c` certificate chain.
      
      
      Only RSA and EC keys are supported.
      
      
      
      
      The resulting reference contains only the public key. It can be used for cryptographic operations, but not
      anything that requires the full certificate.


    **Parameters:**
    - jwk - Encoded JWK

    **Returns:**
    - Reference to the public key


---


