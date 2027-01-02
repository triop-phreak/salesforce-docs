---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5de46633349123fd933b5bfe52676e15eb8cd92c1d01d576ec33c26fb08fdfa8
title: Class Image
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.experience.image.Image.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.image.Image.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de1b0a0dfc094453157f3a60c38cccc3e5559bca1ed2a563ca260597df4540b3
products:
  - B2C Commerce
---

# Class Image

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.experience.image.Image](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.image.Image.md)

This class represents an image with additional configuration capabilities (e.g. optional focal point).
Furthermore it provides access to meta data of the referenced image file.


**See Also:**
- [FocalPoint](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.image.FocalPoint.md)
- [ImageMetaData](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.image.ImageMetaData.md)


## Property Summary

| Property | Description |
| --- | --- |
| [file](#file): [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md) `(read-only)` | Returns the image media file from the current site's library. |
| [focalPoint](#focalpoint): [FocalPoint](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.image.FocalPoint.md) `(read-only)` | Returns the focal point of the image. |
| [metaData](#metadata): [ImageMetaData](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.image.ImageMetaData.md) `(read-only)` | Returns the meta data of the physical image file. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.image.Image.md#getfile)() | Returns the image media file from the current site's library. |
| [getFocalPoint](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.image.Image.md#getfocalpoint)() | Returns the focal point of the image. |
| [getMetaData](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.image.Image.md#getmetadata)() | Returns the meta data of the physical image file. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### file
- file: [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md) `(read-only)`
  - : Returns the image media file from the current site's library.


---

### focalPoint
- focalPoint: [FocalPoint](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.image.FocalPoint.md) `(read-only)`
  - : Returns the focal point of the image.


---

### metaData
- metaData: [ImageMetaData](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.image.ImageMetaData.md) `(read-only)`
  - : Returns the meta data of the physical image file. This meta data is obtained when
      the respective component attribute was saved from Page Designer, i.e. the underlying
      image is not queried for the meta data every time [getMetaData()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.image.Image.md#getmetadata) is called
      but only on store of the related component attribute.



---

## Method Details

### getFile()
- getFile(): [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md)
  - : Returns the image media file from the current site's library.

    **Returns:**
    - the image media file, or null if not found


---

### getFocalPoint()
- getFocalPoint(): [FocalPoint](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.image.FocalPoint.md)
  - : Returns the focal point of the image.

    **Returns:**
    - the focal point, or null if not found


---

### getMetaData()
- getMetaData(): [ImageMetaData](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.image.ImageMetaData.md)
  - : Returns the meta data of the physical image file. This meta data is obtained when
      the respective component attribute was saved from Page Designer, i.e. the underlying
      image is not queried for the meta data every time [getMetaData()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.image.Image.md#getmetadata) is called
      but only on store of the related component attribute.


    **Returns:**
    - the meta data of the image, or null if no meta data was provided with the respective component attribute


---


