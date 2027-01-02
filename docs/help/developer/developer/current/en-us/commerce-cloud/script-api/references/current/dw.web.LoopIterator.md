---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d129308188f6ab1f02e189566fc1418641a8eba4948df48e3dc341cee228900a
title: Class LoopIterator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.web.LoopIterator.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.LoopIterator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10a3435e2b2a8e3d4749d791f85adc1f26d08cd3a205880bcc431e843e723600
products:
  - B2C Commerce
---

# Class LoopIterator

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.util.Iterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md)
    - [dw.web.LoopIterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.LoopIterator.md)

Iterator used in <ISLOOP> implementation. It defines properties used to determine loop status.
LoopIterator object is assigned to variable declared in "status" attribute of the <ISLOOP> tag.



## Property Summary

| Property | Description |
| --- | --- |
| [begin](#begin): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Return begin iteration index. |
| [count](#count): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Return iteration count, starting with 1. |
| [end](#end): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Return end iteration index. |
| [even](#even): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Identifies if count is an even value. |
| [first](#first): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Identifies if the iterator is positioned at first iteratable item. |
| [index](#index): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Return iteration index, which is the position of the iterator in the underlying iteratable object. |
| [last](#last): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Identifies if the iterator is positioned at last iteratable item. |
| [length](#length): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Return the length of the object. |
| [odd](#odd): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Identifies if count is an odd value. |
| [step](#step): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Return iterator step. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getBegin](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.LoopIterator.md#getbegin)() | Return begin iteration index. |
| [getCount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.LoopIterator.md#getcount)() | Return iteration count, starting with 1. |
| [getEnd](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.LoopIterator.md#getend)() | Return end iteration index. |
| [getIndex](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.LoopIterator.md#getindex)() | Return iteration index, which is the position of the iterator in the underlying iteratable object. |
| [getLength](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.LoopIterator.md#getlength)() | Return the length of the object. |
| [getStep](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.LoopIterator.md#getstep)() | Return iterator step. |
| [isEven](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.LoopIterator.md#iseven)() | Identifies if count is an even value. |
| [isFirst](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.LoopIterator.md#isfirst)() | Identifies if the iterator is positioned at first iteratable item. |
| [isLast](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.LoopIterator.md#islast)() | Identifies if the iterator is positioned at last iteratable item. |
| [isOdd](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.LoopIterator.md#isodd)() | Identifies if count is an odd value. |

### Methods inherited from class Iterator

[asList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md#aslist), [asList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md#aslistnumber-number), [hasNext](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md#hasnext), [next](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md#next)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### begin
- begin: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Return begin iteration index. By default begin index is 0.


---

### count
- count: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Return iteration count, starting with 1.


---

### end
- end: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Return end iteration index. By default end index equals 'length - 1', provided that length is determined.
      If length cannot be determined end index is -1.



---

### even
- even: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if count is an even value.


---

### first
- first: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if the iterator is positioned at first iteratable item.


---

### index
- index: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Return iteration index, which is the position of the iterator in the underlying iteratable object.
      Index is 0-based and is calculated according the following formula: Index = (Count - 1) \* Step.



---

### last
- last: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if the iterator is positioned at last iteratable item.


---

### length
- length: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Return the length of the object. If length cannot be determined, -1 is returned.


---

### odd
- odd: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if count is an odd value.


---

### step
- step: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Return iterator step.


---

## Method Details

### getBegin()
- getBegin(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Return begin iteration index. By default begin index is 0.

    **Returns:**
    - the begin iteration index.


---

### getCount()
- getCount(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Return iteration count, starting with 1.

    **Returns:**
    - the iteration count.


---

### getEnd()
- getEnd(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Return end iteration index. By default end index equals 'length - 1', provided that length is determined.
      If length cannot be determined end index is -1.



---

### getIndex()
- getIndex(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Return iteration index, which is the position of the iterator in the underlying iteratable object.
      Index is 0-based and is calculated according the following formula: Index = (Count - 1) \* Step.


    **Returns:**
    - the iteration index.


---

### getLength()
- getLength(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Return the length of the object. If length cannot be determined, -1 is returned.

    **Returns:**
    - the length of the object


---

### getStep()
- getStep(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Return iterator step.

    **Returns:**
    - the iterator step.


---

### isEven()
- isEven(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if count is an even value.

    **Returns:**
    - true if count is even, false otherwise.


---

### isFirst()
- isFirst(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if the iterator is positioned at first iteratable item.

    **Returns:**
    - true if the iterator is at first item, false otherwise.


---

### isLast()
- isLast(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if the iterator is positioned at last iteratable item.

    **Returns:**
    - true if iterator is at last item, false otherwise.


---

### isOdd()
- isOdd(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if count is an odd value.

    **Returns:**
    - true if count is odd, false otherwise.


---


