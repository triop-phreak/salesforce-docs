---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e07e1627ec3252b772824fd73565fffddcf599a3f3172b54cd7f8b778d02f4ee
title: Class SearchRefinementValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.catalog.SearchRefinementValue.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinementValue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7c134426b5e5ffb09b268f215ea1f4ad4a8bac92c913f9970096bb19f5ff6ac
products:
  - B2C Commerce
---

# Class SearchRefinementValue

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.catalog.SearchRefinementValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinementValue.md)

Represents the value of a product or content search refinement.


## All Known Subclasses
[ContentSearchRefinementValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinementValue.md), [ProductSearchRefinementValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinementValue.md)
## Property Summary

| Property | Description |
| --- | --- |
| [ID](#id): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the refinement value's ID. |
| [description](#description): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the optional refinement value description in the current locale. |
| [displayValue](#displayvalue): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the refinement display value. |
| [hitCount](#hitcount): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the hit count value. |
| [presentationID](#presentationid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the optional presentation ID associated with this refinement  value. |
| [value](#value): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the refinement value. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinementValue.md#getdescription)() | Returns the optional refinement value description in the current locale. |
| [getDisplayValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinementValue.md#getdisplayvalue)() | Returns the refinement display value. |
| [getHitCount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinementValue.md#gethitcount)() | Returns the hit count value. |
| [getID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinementValue.md#getid)() | Returns the refinement value's ID. |
| [getPresentationID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinementValue.md#getpresentationid)() | Returns the optional presentation ID associated with this refinement  value. |
| [getValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinementValue.md#getvalue)() | Returns the refinement value. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### ID
- ID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the refinement value's ID. For attribute refinements, this will
      be the ID of the corresponding
      [ObjectAttributeDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md). This ID is included in the
      querystring parameter names returned by the URL-generating methods of
      [SearchModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md). For price and category refinements, this
      value will be empty.



---

### description
- description: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the optional refinement value description in the current locale.


---

### displayValue
- displayValue: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the refinement display value. For attribute refinements, this is
      the appropriate display value based on optional value display names
      within the object attribute definition. If no display name is defined,
      the value itself is returned. For category refinements, this is the
      display name of the category in the current locale. For price
      refinements, this is a string representation of the range appropriate for
      display.



---

### hitCount
- hitCount: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the hit count value.


---

### presentationID
- presentationID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the optional presentation ID associated with this refinement
      value. The presentation ID can be used, for example, to associate an ID
      with an HTML widget.



---

### value
- value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the refinement value. For attribute refinements, this is the
      attribute value if the refinement values are unbucketed, or the bucket
      display name if the values are bucketed. This value is included in the
      querystring parameter values returned by the URL-generating methods of
      [SearchModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md). For price refinements, the value will be
      a string representation of the price range lower bound. For category
      refinements, the value will be a category ID.



---

## Method Details

### getDescription()
- getDescription(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the optional refinement value description in the current locale.

    **Returns:**
    - the optional refinement value description in the current locale,
              or null if none is defined.



---

### getDisplayValue()
- getDisplayValue(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the refinement display value. For attribute refinements, this is
      the appropriate display value based on optional value display names
      within the object attribute definition. If no display name is defined,
      the value itself is returned. For category refinements, this is the
      display name of the category in the current locale. For price
      refinements, this is a string representation of the range appropriate for
      display.


    **Returns:**
    - the refinement display value in the current locale.


---

### getHitCount()
- getHitCount(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the hit count value.

    **Returns:**
    - the hit count value.


---

### getID()
- getID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the refinement value's ID. For attribute refinements, this will
      be the ID of the corresponding
      [ObjectAttributeDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md). This ID is included in the
      querystring parameter names returned by the URL-generating methods of
      [SearchModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md). For price and category refinements, this
      value will be empty.


    **Returns:**
    - the refinement value's ID.


---

### getPresentationID()
- getPresentationID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the optional presentation ID associated with this refinement
      value. The presentation ID can be used, for example, to associate an ID
      with an HTML widget.


    **Returns:**
    - the presentation ID, or null if none is defined.


---

### getValue()
- getValue(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the refinement value. For attribute refinements, this is the
      attribute value if the refinement values are unbucketed, or the bucket
      display name if the values are bucketed. This value is included in the
      querystring parameter values returned by the URL-generating methods of
      [SearchModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md). For price refinements, the value will be
      a string representation of the price range lower bound. For category
      refinements, the value will be a category ID.


    **Returns:**
    - the refinement value.


---


