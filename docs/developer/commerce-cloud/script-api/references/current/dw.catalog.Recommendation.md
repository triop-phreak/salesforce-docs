---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e89d80ffd16b41e94c99fa1e05dde7b5bce8a35e1a076ccfa73a54bf438f0fc2
title: Class Recommendation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.catalog.Recommendation.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Recommendation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37af2e7d80d80bc2d05c1e56adf111e555ac599c341833df3b29d550e61cba81
products:
  - B2C Commerce
---

# Class Recommendation

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md)
    - [dw.object.ExtensibleObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md)
      - [dw.catalog.Recommendation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Recommendation.md)

Represents a recommendation in Commerce Cloud Digital.


## Constant Summary

| Constant | Description |
| --- | --- |
| ~~[RECOMMENDATION_TYPE_CROSS_SELL](#recommendation_type_cross_sell): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1~~ | Represents a cross-sell recommendation. |
| ~~[RECOMMENDATION_TYPE_OTHER](#recommendation_type_other): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 3~~ | Represents a recommendation that is neither a cross-sell or an up-sell. |
| ~~[RECOMMENDATION_TYPE_UP_SELL](#recommendation_type_up_sell): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2~~ | Represents an up-sell recommendation. |

## Property Summary

| Property | Description |
| --- | --- |
| [calloutMsg](#calloutmsg): [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md) `(read-only)` | Returns the recommendation's callout message in the current locale. |
| [catalog](#catalog): [Catalog](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Catalog.md) `(read-only)` | Return the catalog containing the recommendation. |
| [image](#image): [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md) `(read-only)` | Returns the recommendation's image. |
| [longDescription](#longdescription): [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md) `(read-only)` | Returns the recommendation's long description in the current locale. |
| [name](#name): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the name of the recommended item in the current locale. |
| [recommendationType](#recommendationtype): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the type of the recommendation. |
| [recommendedItem](#recommendeditem): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) `(read-only)` | Return a reference to the recommended item. |
| [recommendedItemID](#recommendeditemid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Return the ID of the recommended item. |
| [shortDescription](#shortdescription): [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md) `(read-only)` | Returns the recommendation's short description in the current locale. |
| [sourceItem](#sourceitem): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) `(read-only)` | Return a reference to the source item. |
| [sourceItemID](#sourceitemid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Return the ID of the recommendation source item. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getCalloutMsg](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Recommendation.md#getcalloutmsg)() | Returns the recommendation's callout message in the current locale. |
| [getCatalog](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Recommendation.md#getcatalog)() | Return the catalog containing the recommendation. |
| [getImage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Recommendation.md#getimage)() | Returns the recommendation's image. |
| [getLongDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Recommendation.md#getlongdescription)() | Returns the recommendation's long description in the current locale. |
| [getName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Recommendation.md#getname)() | Returns the name of the recommended item in the current locale. |
| [getRecommendationType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Recommendation.md#getrecommendationtype)() | Returns the type of the recommendation. |
| [getRecommendedItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Recommendation.md#getrecommendeditem)() | Return a reference to the recommended item. |
| [getRecommendedItemID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Recommendation.md#getrecommendeditemid)() | Return the ID of the recommended item. |
| [getShortDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Recommendation.md#getshortdescription)() | Returns the recommendation's short description in the current locale. |
| [getSourceItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Recommendation.md#getsourceitem)() | Return a reference to the source item. |
| [getSourceItemID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Recommendation.md#getsourceitemid)() | Return the ID of the recommendation source item. |

### Methods inherited from class ExtensibleObject

[describe](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#describe), [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#getcustom)
### Methods inherited from class PersistentObject

[getCreationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getcreationdate), [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getlastmodified), [getUUID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getuuid)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### RECOMMENDATION_TYPE_CROSS_SELL

- ~~RECOMMENDATION_TYPE_CROSS_SELL: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1~~
  - : Represents a cross-sell recommendation.

    **Deprecated:**
**warning:** Use the integer value instead.  The recommendation types
and their meanings are now configurable in the Business Manager.

---

### RECOMMENDATION_TYPE_OTHER

- ~~RECOMMENDATION_TYPE_OTHER: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 3~~
  - : Represents a recommendation that is neither a cross-sell or an up-sell.

    **Deprecated:**
**warning:** Use the integer value instead.  The recommendation types
and their meanings are now configurable in the Business Manager.

---

### RECOMMENDATION_TYPE_UP_SELL

- ~~RECOMMENDATION_TYPE_UP_SELL: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2~~
  - : Represents an up-sell recommendation.

    **Deprecated:**
**warning:** Use the integer value instead.  The recommendation types
and their meanings are now configurable in the Business Manager.

---

## Property Details

### calloutMsg
- calloutMsg: [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md) `(read-only)`
  - : Returns the recommendation's callout message in the current locale.


---

### catalog
- catalog: [Catalog](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Catalog.md) `(read-only)`
  - : Return the catalog containing the recommendation.


---

### image
- image: [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md) `(read-only)`
  - : Returns the recommendation's image.


---

### longDescription
- longDescription: [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md) `(read-only)`
  - : Returns the recommendation's long description in the current locale.


---

### name
- name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the name of the recommended item in the current locale.


---

### recommendationType
- recommendationType: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the type of the recommendation.


---

### recommendedItem
- recommendedItem: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) `(read-only)`
  - : Return a reference to the recommended item.  This will always be an
      object of type `dw.catalog.Product` since this is the only
      currently supported recommendation target type.



---

### recommendedItemID
- recommendedItemID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Return the ID of the recommended item.  This will always be a product
      ID since this is the only currently supported recommendation target
      type.



---

### shortDescription
- shortDescription: [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md) `(read-only)`
  - : Returns the recommendation's short description in the current locale.


---

### sourceItem
- sourceItem: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) `(read-only)`
  - : Return a reference to the source item.  This will be an object of type
      `dw.catalog.Product` or `dw.catalog.Category.`



---

### sourceItemID
- sourceItemID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Return the ID of the recommendation source item.  This will either be a
      product ID or category name.



---

## Method Details

### getCalloutMsg()
- getCalloutMsg(): [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md)
  - : Returns the recommendation's callout message in the current locale.

    **Returns:**
    - the recommendation's callout message in the current locale, or
              null if it wasn't found.



---

### getCatalog()
- getCatalog(): [Catalog](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Catalog.md)
  - : Return the catalog containing the recommendation.

    **Returns:**
    - the catalog containing the recommendation.


---

### getImage()
- getImage(): [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md)
  - : Returns the recommendation's image.

    **Returns:**
    - the recommendation's image.


---

### getLongDescription()
- getLongDescription(): [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md)
  - : Returns the recommendation's long description in the current locale.

    **Returns:**
    - The recommendation's long description in the current locale, or
              null if it wasn't found.



---

### getName()
- getName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of the recommended item in the current locale.

    **Returns:**
    - The name of the recommended item for the current locale, or null
              if it wasn't found.



---

### getRecommendationType()
- getRecommendationType(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the type of the recommendation.

    **Returns:**
    - the type of the recommendation expressed as an integer.


---

### getRecommendedItem()
- getRecommendedItem(): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Return a reference to the recommended item.  This will always be an
      object of type `dw.catalog.Product` since this is the only
      currently supported recommendation target type.


    **Returns:**
    - the recommended item, possibly null if the item does not exist.


---

### getRecommendedItemID()
- getRecommendedItemID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Return the ID of the recommended item.  This will always be a product
      ID since this is the only currently supported recommendation target
      type.


    **Returns:**
    - the recommended item ID.


---

### getShortDescription()
- getShortDescription(): [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md)
  - : Returns the recommendation's short description in the current locale.

    **Returns:**
    - the recommendations's short description in the current locale, or
              null if it wasn't found.



---

### getSourceItem()
- getSourceItem(): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Return a reference to the source item.  This will be an object of type
      `dw.catalog.Product` or `dw.catalog.Category.`


    **Returns:**
    - the source item.


---

### getSourceItemID()
- getSourceItemID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Return the ID of the recommendation source item.  This will either be a
      product ID or category name.


    **Returns:**
    - the source item ID.


---


