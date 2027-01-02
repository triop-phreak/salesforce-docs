---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af74434c80f0c318bf66799187b5e33a2909ec86292f45f6d5522b428074b2d4
title: Class PriceBookMgr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.catalog.PriceBookMgr.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.PriceBookMgr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49ea82c772b63e06a51b253c4fd767533b0c09351aaecd21a416ca1f585e3850
products:
  - B2C Commerce
---

# Class PriceBookMgr

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.catalog.PriceBookMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.PriceBookMgr.md)

Price book manager provides methods to access price books.


## Property Summary

| Property | Description |
| --- | --- |
| [allPriceBooks](#allpricebooks): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns all price books defined for the organization. |
| [applicablePriceBooks](#applicablepricebooks): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) | Returns a collection of price books that are set in the user session. |
| [sitePriceBooks](#sitepricebooks): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns all price books assigned to the current site. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| static [assignPriceBookToSite](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.PriceBookMgr.md#assignpricebooktositepricebook-string)([PriceBook](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.PriceBook.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Assign a price book to a site. |
| static [getAllPriceBooks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.PriceBookMgr.md#getallpricebooks)() | Returns all price books defined for the organization. |
| static [getApplicablePriceBooks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.PriceBookMgr.md#getapplicablepricebooks)() | Returns a collection of price books that are set in the user session. |
| static [getPriceBook](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.PriceBookMgr.md#getpricebookstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the price book of the current organization matching the specified ID. |
| static [getSitePriceBooks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.PriceBookMgr.md#getsitepricebooks)() | Returns all price books assigned to the current site. |
| static [setApplicablePriceBooks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.PriceBookMgr.md#setapplicablepricebookspricebook)([PriceBook...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.PriceBook.md)) | Sets one or more price books to be considered by the product price lookup. |
| static [unassignPriceBookFromAllSites](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.PriceBookMgr.md#unassignpricebookfromallsitespricebook)([PriceBook](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.PriceBook.md)) | Unassign a price book from all sites. |
| static [unassignPriceBookFromSite](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.PriceBookMgr.md#unassignpricebookfromsitepricebook-string)([PriceBook](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.PriceBook.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Unassign a price book from a site. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### allPriceBooks
- allPriceBooks: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns all price books defined for the organization.


---

### applicablePriceBooks
- applicablePriceBooks: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a collection of price books that are set in the user session.


---

### sitePriceBooks
- sitePriceBooks: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns all price books assigned to the current site. 
      
      Please note that this doesn't include parent price books not assigned to the site, but considered by the price
      lookup.



---

## Method Details

### assignPriceBookToSite(PriceBook, String)
- static assignPriceBookToSite(priceBook: [PriceBook](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.PriceBook.md), siteId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Assign a price book to a site. This requires a transaction, see [Transaction.wrap(Function)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Transaction.md#wrapfunction)

    **Parameters:**
    - priceBook - price book to be assigned
    - siteId - id of the site to be assigned to, such as 'SiteGenesis'. The site has to be a storefront site.

    **Returns:**
    - true if price book is assigned to site. Throws an exception if price book doesn't exist or site doesn't
              exist or site is not a storefront site.



---

### getAllPriceBooks()
- static getAllPriceBooks(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all price books defined for the organization.

    **Returns:**
    - All price books of the organization.


---

### getApplicablePriceBooks()
- static getApplicablePriceBooks(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a collection of price books that are set in the user session.

    **Returns:**
    - Collection of applicable price books set in the session.


---

### getPriceBook(String)
- static getPriceBook(priceBookID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [PriceBook](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.PriceBook.md)
  - : Returns the price book of the current organization matching the specified ID.

    **Parameters:**
    - priceBookID - The price book id.

    **Returns:**
    - Price book or null of not found


---

### getSitePriceBooks()
- static getSitePriceBooks(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all price books assigned to the current site. 
      
      Please note that this doesn't include parent price books not assigned to the site, but considered by the price
      lookup.


    **Returns:**
    - All price books assigned to the current site.


---

### setApplicablePriceBooks(PriceBook...)
- static setApplicablePriceBooks(priceBooks: [PriceBook...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.PriceBook.md)): void
  - : Sets one or more price books to be considered by the product price lookup. The information is stored in the user
      session. If no price book is set in the user session, all active and valid price books assigned to the site are
      used for the price lookup. If price books are set, only those price books are considered by the price lookup.
      Note that the system does not assure that a price book set by this API is assigned to the current site.


    **Parameters:**
    - priceBooks - The price books that are set in the session as applicable price books.


---

### unassignPriceBookFromAllSites(PriceBook)
- static unassignPriceBookFromAllSites(priceBook: [PriceBook](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.PriceBook.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Unassign a price book from all sites. This requires a transaction, see
      [Transaction.wrap(Function)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Transaction.md#wrapfunction)


    **Parameters:**
    - priceBook - price book to be unassigned

    **Returns:**
    - true if price book is unassigned from all sites. Throws an exception if price book doesn't exist


---

### unassignPriceBookFromSite(PriceBook, String)
- static unassignPriceBookFromSite(priceBook: [PriceBook](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.PriceBook.md), siteId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Unassign a price book from a site. This requires a transaction, see
      [Transaction.wrap(Function)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Transaction.md#wrapfunction)


    **Parameters:**
    - priceBook - price book to be unassigned
    - siteId - id of the site to be unassigned from, such as 'SiteGenesis'. The site has to be a storefront site.

    **Returns:**
    - true if price book is unassigned from site. Throws an exception if price book doesn't exist or site
              doesn't exist or site is not a storefront site.



---


