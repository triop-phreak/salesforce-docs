---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3f264f444ad0b5d415fe840f71409f84763a65fba55d04eaf4d53cb0b3074ad
title: Class ClickStream
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.web.ClickStream.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStream.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe88f38ae8d76a72c15abec0f4f633d05c3b4cbea6d83501e8255ff256d38144
products:
  - B2C Commerce
---

# Class ClickStream

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.web.ClickStream](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStream.md)

Represents the click stream in the session. A maximum number of 50 clicks is
recorded per session. After the maximum is reached, each time the customer
clicks on a new link, the oldest click stream entry is purged. The
ClickStream always remembers the first click.


The click stream is consulted when the GetLastVisitedProducts pipelet is
called to retrieve the products that the customer has recently visited.



## Property Summary

| Property | Description |
| --- | --- |
| [clicks](#clicks): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)` | Returns a collection with all clicks. |
| [enabled](#enabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Identifies if the clickstream recording is enabled or not. |
| [first](#first): [ClickStreamEntry](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStreamEntry.md) `(read-only)` | Returns the first click within this session. |
| [last](#last): [ClickStreamEntry](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStreamEntry.md) `(read-only)` | Returns the last recorded click stream, which is also typically  the current click. |
| [partial](#partial): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Identifies if this is only a partial click stream. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getClicks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStream.md#getclicks)() | Returns a collection with all clicks. |
| [getFirst](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStream.md#getfirst)() | Returns the first click within this session. |
| [getLast](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStream.md#getlast)() | Returns the last recorded click stream, which is also typically  the current click. |
| [isEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStream.md#isenabled)() | Identifies if the clickstream recording is enabled or not. |
| [isPartial](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStream.md#ispartial)() | Identifies if this is only a partial click stream. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### clicks
- clicks: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)`
  - : Returns a collection with all clicks. The first entry is the oldest
      entry. The last entry is the latest entry. The method returns a copy of
      the click stream, which makes it safe to work with the click stream,
      while it might be modified.



---

### enabled
- enabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if the clickstream recording is enabled or not.
      It is considered enabled if either:
      - the method [Session.isTrackingAllowed()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#istrackingallowed)returns true
      - or if the above method returns false but the preference 'ClickstreamHonorDNT' is set to false.
      
      When clickstream tracking is not enabled the [getFirst()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStream.md#getfirst) method still operates as expected
      but the rest of the clicks are not collected.



---

### first
- first: [ClickStreamEntry](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStreamEntry.md) `(read-only)`
  - : Returns the first click within this session. This first click
      is stored independent of whether entries are purged.



---

### last
- last: [ClickStreamEntry](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStreamEntry.md) `(read-only)`
  - : Returns the last recorded click stream, which is also typically
      the current click. In where rare cases (e.g. RedirectURL pipeline) this
      is not the current click, but instead the last recorded click.



---

### partial
- partial: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if this is only a partial click stream. If the maximum number
      of clicks (50) is recorded, the oldest entry is automatically purged with
      each additional click. In this case, this flag indicates that the click
      stream is only partial.



---

## Method Details

### getClicks()
- getClicks(): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Returns a collection with all clicks. The first entry is the oldest
      entry. The last entry is the latest entry. The method returns a copy of
      the click stream, which makes it safe to work with the click stream,
      while it might be modified.


    **Returns:**
    - a collection of ClickStreamEntry instances, sorted
              chronologically.



---

### getFirst()
- getFirst(): [ClickStreamEntry](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStreamEntry.md)
  - : Returns the first click within this session. This first click
      is stored independent of whether entries are purged.


    **Returns:**
    - the first click within this session.


---

### getLast()
- getLast(): [ClickStreamEntry](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStreamEntry.md)
  - : Returns the last recorded click stream, which is also typically
      the current click. In where rare cases (e.g. RedirectURL pipeline) this
      is not the current click, but instead the last recorded click.


    **Returns:**
    - the last recorded click stream, which is also typically
      the current click.



---

### isEnabled()
- isEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if the clickstream recording is enabled or not.
      It is considered enabled if either:
      - the method [Session.isTrackingAllowed()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#istrackingallowed)returns true
      - or if the above method returns false but the preference 'ClickstreamHonorDNT' is set to false.
      
      When clickstream tracking is not enabled the [getFirst()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStream.md#getfirst) method still operates as expected
      but the rest of the clicks are not collected.


    **Returns:**
    - whether clickstream tracking is enabled


---

### isPartial()
- isPartial(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if this is only a partial click stream. If the maximum number
      of clicks (50) is recorded, the oldest entry is automatically purged with
      each additional click. In this case, this flag indicates that the click
      stream is only partial.


    **Returns:**
    - true if this click stream is partial, false otherwise.


---


