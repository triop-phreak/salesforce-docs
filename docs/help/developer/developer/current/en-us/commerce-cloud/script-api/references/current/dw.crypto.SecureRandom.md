---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 516b09038090f120bf3256e0ccf8fabe96039a169f0c8a030cd5c18b04b52bb7
title: Class SecureRandom
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.crypto.SecureRandom.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.SecureRandom.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05ff617e60cd76703aa8525ed17653c96e5648e72178bcce4d4858250a215b58
products:
  - B2C Commerce
---

# Class SecureRandom

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.crypto.SecureRandom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.SecureRandom.md)

The SecureRandom class provides a cryptographically strong random number generator (RNG).
See the Internet Engineering Task Force (IETF) RFC 1750: _Randomness Recommendations for
 Security_ for more information.]()


 Typical callers of SecureRandom invoke the following methods to retrieve random bytes:


```
     Bytes bytes...
     SecureRandom random = new SecureRandom();
     Bytes nextBytes = random.nextBytes(bytes);
```


or more convenient to get a Bytes with the demanded length


```
     int length = 32;
     SecureRandom random = new SecureRandom();
     Bytes nextBytes = random.nextBytes(length);
```


dw.crypto.SecureRandom is intentionally an adapter for generating cryptographic hard random numbers.



## Constructor Summary

| Constructor | Description |
| --- | --- |
| [SecureRandom](#securerandom)() | Instantiates a new secure random. |

## Method Summary

| Method | Description |
| --- | --- |
| [generateSeed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.SecureRandom.md#generateseednumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns the given number of seed bytes, computed using the seed  generation algorithm that this class uses to seed itself. |
| [nextBytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.SecureRandom.md#nextbytesnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Generates a user-specified number of random bytes. |
| [nextInt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.SecureRandom.md#nextint)() | Returns the next pseudorandom, uniformly distributed int value from this random number generator's sequence. |
| [nextInt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.SecureRandom.md#nextintnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns a pseudorandom, uniformly distributed int value  between 0 (inclusive) and the specified value (exclusive), drawn from  this random number generator's sequence. |
| [nextNumber](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.SecureRandom.md#nextnumber)() | Returns the next pseudorandom, uniformly distributed  Number value between 0.0 (inclusive) and 1.0 (exclusive) from this random number generator's sequence. |
| [setSeed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.SecureRandom.md#setseedbytes)([Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)) | Reseeds this random object. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constructor Details

### SecureRandom()
- SecureRandom()
  - : Instantiates a new secure random.


---

## Method Details

### generateSeed(Number)
- generateSeed(numBytes: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)
  - : Returns the given number of seed bytes, computed using the seed
      generation algorithm that this class uses to seed itself.  This
      call may be used to seed other random number generators.


    **Parameters:**
    - numBytes - the number of seed bytes to generate.

    **Returns:**
    - the seed bytes.


---

### nextBytes(Number)
- nextBytes(numBits: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)
  - : Generates a user-specified number of random bytes.
      
      
       If a call to `setSeed` had not occurred previously,
      the first call to this method forces this SecureRandom object
      to seed itself.  This self-seeding will not occur if
      `setSeed` was previously called.


    **Parameters:**
    - numBits - the demanded number of bits

    **Returns:**
    - a randomly filled [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)


---

### nextInt()
- nextInt(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the next pseudorandom, uniformly distributed int value from this random number generator's sequence. The general
      contract of nextInt is that one int value is pseudorandomly generated and returned. All 2^32
      possible int values are produced with (approximately) equal probability.


    **Returns:**
    - the next pseudorandom, uniformly distributed int value from this random number generator's sequence


---

### nextInt(Number)
- nextInt(upperBound: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns a pseudorandom, uniformly distributed int value
      between 0 (inclusive) and the specified value (exclusive), drawn from
      this random number generator's sequence.


    **Parameters:**
    - upperBound - the bound on the random number to be returned.  Must be positive.

    **Returns:**
    - the next pseudorandom, uniformly distributed int value between 0 (inclusive) and upperBound (exclusive)
              from this random number generator's sequence


    **Throws:**
    - IllegalArgumentException - if n is not positive


---

### nextNumber()
- nextNumber(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the next pseudorandom, uniformly distributed
      Number value between 0.0 (inclusive) and 1.0 (exclusive) from this random number generator's sequence.


    **Returns:**
    - the next pseudorandom, uniformly distributed Number
              value between 0.0 and 1.0 from this random number generator's sequence



---

### setSeed(Bytes)
- setSeed(seed: [Bytes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Bytes.md)): void
  - : Reseeds this random object. The given seed supplements, rather than replaces, the existing seed. Thus, repeated calls are guaranteed never to reduce randomness.

    **Parameters:**
    - seed - the seed.


---


