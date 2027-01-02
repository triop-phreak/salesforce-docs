---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eed0d5a434de2f498054fc40c028baa46c1256a9c04b03a4526899e3e6e3c501
title: Class DataView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/TopLevel.DataView.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.DataView.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 182acc8bad711187d185b909249880143fec3fcea74b211760da492a2ccf8754
products:
  - B2C Commerce
---

# Class DataView

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [TopLevel.DataView](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.DataView.md)

The DataView provides low level access to [ArrayBuffer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.ArrayBuffer.md).

**API Version:**
**note:** Available from version 21.2.

## Property Summary

| Property | Description |
| --- | --- |
| [buffer](#buffer): [ArrayBuffer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.ArrayBuffer.md) | The array buffer referenced by this view. |
| [byteLength](#bytelength): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | The number of bytes in the array buffer used by this view. |
| [byteOffset](#byteoffset): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | The start offset for this view within the array buffer. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [DataView](#dataviewarraybuffer-number-number)([ArrayBuffer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.ArrayBuffer.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Creates a data view on the given [ArrayBuffer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.ArrayBuffer.md). |

## Method Summary

| Method | Description |
| --- | --- |
| [getFloat32](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.DataView.md#getfloat32number-boolean)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Returns the 32-bit floating point number at the given offset. |
| [getFloat64](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.DataView.md#getfloat64number-boolean)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Returns the 64-bit floating point number at the given offset. |
| [getInt16](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.DataView.md#getint16number-boolean)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Returns the 16-bit signed integer number at the given offset. |
| [getInt32](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.DataView.md#getint32number-boolean)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Returns the 32-bit signed integer number at the given offset. |
| [getInt8](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.DataView.md#getint8number)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns the 8-bit signed integer number at the given offset. |
| [getUint16](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.DataView.md#getuint16number-boolean)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Returns the 16-bit unsigned integer number at the given offset. |
| [getUint32](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.DataView.md#getuint32number-boolean)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Returns the 32-bit unsigned integer number at the given offset. |
| [getUint8](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.DataView.md#getuint8number)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns the 8-bit unsigned integer number at the given offset. |
| [setFloat32](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.DataView.md#setfloat32number-number-boolean)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Writes a 32-bit floating point number into the byte array at the given offset. |
| [setFloat64](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.DataView.md#setfloat64number-number-boolean)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Writes a 64-bit floating point number into the byte array at the given offset. |
| [setInt16](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.DataView.md#setint16number-number-boolean)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Writes a 16-bit signed integer number into the byte array at the given offset. |
| [setInt32](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.DataView.md#setint32number-number-boolean)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Writes a 32-bit signed integer number into the byte array at the given offset. |
| [setInt8](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.DataView.md#setint8number-number)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Writes an 8-bit signed integer number into the byte array at the given offset. |
| [setUint16](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.DataView.md#setuint16number-number-boolean)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Writes a 16-bit unsigned integer number into the byte array at the given offset. |
| [setUint32](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.DataView.md#setuint32number-number-boolean)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Writes a 32-bit unsigned integer number into the byte array at the given offset. |
| [setUint8](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.DataView.md#setuint8number-number)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Writes an 8-bit unsigned integer number into the byte array at the given offset. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### buffer
- buffer: [ArrayBuffer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.ArrayBuffer.md)
  - : The array buffer referenced by this view.


---

### byteLength
- byteLength: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : The number of bytes in the array buffer used by this view.


---

### byteOffset
- byteOffset: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : The start offset for this view within the array buffer.


---

## Constructor Details

### DataView(ArrayBuffer, Number, Number)
- DataView(buffer: [ArrayBuffer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.ArrayBuffer.md), byteOffset: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), byteLength: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))
  - : Creates a data view on the given [ArrayBuffer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.ArrayBuffer.md).

    **Parameters:**
    - buffer - The array buffer storage object.
    - byteOffset - Optional. The offset within the array buffer in bytes.
    - byteLength - Optional. The number of bytes visible to this view.


---

## Method Details

### getFloat32(Number, Boolean)
- getFloat32(byteOffset: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), littleEndian: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the 32-bit floating point number at the given offset.

    **Parameters:**
    - byteOffset - The offset within the view.
    - littleEndian - Optional. Default is false. Use true if the number is stored in little-endian format.


---

### getFloat64(Number, Boolean)
- getFloat64(byteOffset: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), littleEndian: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the 64-bit floating point number at the given offset.

    **Parameters:**
    - byteOffset - The offset within the view.
    - littleEndian - Optional. Default is false. Use true if the number is stored in little-endian format.


---

### getInt16(Number, Boolean)
- getInt16(byteOffset: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), littleEndian: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the 16-bit signed integer number at the given offset.

    **Parameters:**
    - byteOffset - The offset within the view.
    - littleEndian - Optional. Default is false. Use true if the number is stored in little-endian format.


---

### getInt32(Number, Boolean)
- getInt32(byteOffset: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), littleEndian: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the 32-bit signed integer number at the given offset.

    **Parameters:**
    - byteOffset - The offset within the view.
    - littleEndian - Optional. Default is false. Use true if the number is stored in little-endian format.


---

### getInt8(Number)
- getInt8(byteOffset: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the 8-bit signed integer number at the given offset.

    **Parameters:**
    - byteOffset - The offset within the view.


---

### getUint16(Number, Boolean)
- getUint16(byteOffset: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), littleEndian: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the 16-bit unsigned integer number at the given offset.

    **Parameters:**
    - byteOffset - The offset within the view.
    - littleEndian - Optional. Default is false. Use true if the number is stored in little-endian format.


---

### getUint32(Number, Boolean)
- getUint32(byteOffset: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), littleEndian: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the 32-bit unsigned integer number at the given offset.

    **Parameters:**
    - byteOffset - The offset within the view.
    - littleEndian - Optional. Default is false. Use true if the number is stored in little-endian format.


---

### getUint8(Number)
- getUint8(byteOffset: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the 8-bit unsigned integer number at the given offset.

    **Parameters:**
    - byteOffset - The offset within the view.


---

### setFloat32(Number, Number, Boolean)
- setFloat32(byteOffset: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), littleEndian: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void
  - : Writes a 32-bit floating point number into the byte array at the given offset.

    **Parameters:**
    - byteOffset - The offset within the view.
    - value - The value to be written.
    - littleEndian - Optional. Default is false. Use true if the little-endian format is to be used.


---

### setFloat64(Number, Number, Boolean)
- setFloat64(byteOffset: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), littleEndian: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void
  - : Writes a 64-bit floating point number into the byte array at the given offset.

    **Parameters:**
    - byteOffset - The offset within the view.
    - value - The value to be written.
    - littleEndian - Optional. Default is false. Use true if the little-endian format is to be used.


---

### setInt16(Number, Number, Boolean)
- setInt16(byteOffset: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), littleEndian: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void
  - : Writes a 16-bit signed integer number into the byte array at the given offset.

    **Parameters:**
    - byteOffset - The offset within the view.
    - value - The value to be written.
    - littleEndian - Optional. Default is false. Use true if the little-endian format is to be used.


---

### setInt32(Number, Number, Boolean)
- setInt32(byteOffset: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), littleEndian: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void
  - : Writes a 32-bit signed integer number into the byte array at the given offset.

    **Parameters:**
    - byteOffset - The offset within the view.
    - value - The value to be written.
    - littleEndian - Optional. Default is false. Use true if the little-endian format is to be used.


---

### setInt8(Number, Number)
- setInt8(byteOffset: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Writes an 8-bit signed integer number into the byte array at the given offset.

    **Parameters:**
    - byteOffset - The offset within the view.
    - value - The value to be written.


---

### setUint16(Number, Number, Boolean)
- setUint16(byteOffset: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), littleEndian: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void
  - : Writes a 16-bit unsigned integer number into the byte array at the given offset.

    **Parameters:**
    - byteOffset - The offset within the view.
    - value - The value to be written.
    - littleEndian - Optional. Default is false. Use true if the little-endian format is to be used.


---

### setUint32(Number, Number, Boolean)
- setUint32(byteOffset: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), littleEndian: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void
  - : Writes a 32-bit unsigned integer number into the byte array at the given offset.

    **Parameters:**
    - byteOffset - The offset within the view.
    - value - The value to be written.
    - littleEndian - Optional. Default is false. Use true if the little-endian format is to be used.


---

### setUint8(Number, Number)
- setUint8(byteOffset: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Writes an 8-bit unsigned integer number into the byte array at the given offset.

    **Parameters:**
    - byteOffset - The offset within the view.
    - value - The value to be written.


---


