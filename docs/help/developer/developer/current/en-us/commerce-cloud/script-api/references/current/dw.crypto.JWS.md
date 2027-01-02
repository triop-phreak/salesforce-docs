---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8872b46d4dfe2473d95e3434115b0d4923201958e66ae64cff675f22546be003
title: Class JWS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.crypto.JWS.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWS.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d0fbb6c8c13607f779db791f1744180d91c5f69ea022ee377537fd9546ea684
products:
  - B2C Commerce
---

# Class JWS

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.crypto.JWS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWS.md)

This class represents a JSON Web Signature (JWS) object.


**Note:** this class handles sensitive security-related data.
Pay special attention to PCI DSS v3 requirements 2, 4, and 12.



## Property Summary

| Property | Description |
| --- | --- |
| [algorithm](#algorithm): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Get the algorithm (`alg`) from the header. |
| [header](#header): [JWSHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWSHeader.md) `(read-only)` | Get a copy of the JWS header. |
| [headerMap](#headermap): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)` | Get a copy of the JWS header as a Map. |
| [payload](#payload): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Get the payload from this object. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [JWS](#jwsjwsheader-string)([JWSHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWSHeader.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Construct a new JWS for signing. |
| [JWS](#jwsjwsheader-bytes)([JWSHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWSHeader.md), [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)) | Construct a new JWS for signing. |

## Method Summary

| Method | Description |
| --- | --- |
| [getAlgorithm](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWS.md#getalgorithm)() | Get the algorithm (`alg`) from the header. |
| [getHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWS.md#getheader)() | Get a copy of the JWS header. |
| [getHeaderMap](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWS.md#getheadermap)() | Get a copy of the JWS header as a Map. |
| [getPayload](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWS.md#getpayload)() | Get the payload from this object. |
| static [parse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWS.md#parsestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Parse a JSON Web Signature (JWS) object from its compact serialization format. |
| static [parse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWS.md#parsestring-bytes)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)) | Parse a JSON Web Signature (JWS) object from its compact serialization format. |
| static [parse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWS.md#parsestring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Parse a JSON Web Signature (JWS) object from its compact serialization format. |
| [serialize](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWS.md#serializeboolean)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Get this JWS in compact serialization form. |
| [sign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWS.md#signkeyref)([KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md)) | Sign the payload using the given private key. |
| [verify](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWS.md#verifycertificateref)([CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md)) | Verifies the signature of the payload. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### algorithm
- algorithm: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Get the algorithm (`alg`) from the header.


---

### header
- header: [JWSHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWSHeader.md) `(read-only)`
  - : Get a copy of the JWS header.


---

### headerMap
- headerMap: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)`
  - : Get a copy of the JWS header as a Map.


---

### payload
- payload: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Get the payload from this object.
      
      
      This is available even if the signature has not been verified.



---

## Constructor Details

### JWS(JWSHeader, String)
- JWS(header: [JWSHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWSHeader.md), payload: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Construct a new JWS for signing.

    **Parameters:**
    - header - JWS header. This must include a valid algorithm (`alg`). See      [verify(CertificateRef)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWS.md#verifycertificateref) for a list of supported algorithms.
    - payload - Content that will be signed.


---

### JWS(JWSHeader, Bytes)
- JWS(header: [JWSHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWSHeader.md), payload: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md))
  - : Construct a new JWS for signing.

    **Parameters:**
    - header - JWS header. This must include a valid algorithm (`alg`). See      [verify(CertificateRef)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWS.md#verifycertificateref) for a list of supported algorithms.
    - payload - Content that will be signed.


---

## Method Details

### getAlgorithm()
- getAlgorithm(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get the algorithm (`alg`) from the header.

    **Returns:**
    - Value of the algorithm or null if missing.


---

### getHeader()
- getHeader(): [JWSHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWSHeader.md)
  - : Get a copy of the JWS header.

    **Returns:**
    - Copy of the JWS header.


---

### getHeaderMap()
- getHeaderMap(): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)
  - : Get a copy of the JWS header as a Map.

    **Returns:**
    - Copy of the JWS header.


---

### getPayload()
- getPayload(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get the payload from this object.
      
      
      This is available even if the signature has not been verified.


    **Returns:**
    - UTF-8 encoded payload.


---

### parse(String)
- static parse(jws: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [JWS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWS.md)
  - : Parse a JSON Web Signature (JWS) object from its compact serialization format.

    **Parameters:**
    - jws - JWS in compact serialization format.

    **Returns:**
    - JWS object.


---

### parse(String, Bytes)
- static parse(jws: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), payload: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)): [JWS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWS.md)
  - : Parse a JSON Web Signature (JWS) object from its compact serialization format.

    **Parameters:**
    - jws - JWS without a payload in compact serialization format.
    - payload - Detached payload

    **Returns:**
    - JWS object.


---

### parse(String, String)
- static parse(jws: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), payload: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [JWS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.JWS.md)
  - : Parse a JSON Web Signature (JWS) object from its compact serialization format.

    **Parameters:**
    - jws - JWS without a payload in compact serialization format.
    - payload - Detached payload

    **Returns:**
    - JWS object.


---

### serialize(Boolean)
- serialize(detachPayload: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get this JWS in compact serialization form.

    **Parameters:**
    - detachPayload - true for a detached payload compliant with RFC-7797, or false to serialize the payload      too.

    **Returns:**
    - Compact serialized object.


---

### sign(KeyRef)
- sign(keyRef: [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md)): void
  - : Sign the payload using the given private key.
      
      
      The key type and size must match the algorithm given in the JWS header.


    **Parameters:**
    - keyRef - Reference to the private key.

    **Throws:**
    - Exception - if there is an error while signing the payload.


---

### verify(CertificateRef)
- verify(certificateRef: [CertificateRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.CertificateRef.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Verifies the signature of the payload.
      
      
      If the `x5c` header parameter is present, then that certificate chain will be used to verify the
      signature and the given `certificateRef` must be its root certificate. If this parameter is not
      present then the given `certificateRef` will be used to directly verify the signature.
      
      
      The following algorithms are supported:
      
      - ES256
      - ES256K
      - ES384
      - ES512
      - RS256
      - RS384
      - RS512
      - PS256
      - PS384
      - PS512


    **Parameters:**
    - certificateRef - Reference to the certificate to use for verification.

    **Returns:**
    - a boolean indicating success (true) or failure (false).

    **Throws:**
    - Exception - if there is an error while processing the certificate (for example if the `x5c`      is not signed by the given certificate) or the algorithm is unsupported.


---


