---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9e487b4a7c560afe51f8696612426d433e703adff931d733a09e4c81526525e
title: Class Folder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.content.Folder.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96ea16fb1a2c8428b34b17514d34d1c6fc2233d073691a09a7926b6aabbe7184
products:
  - B2C Commerce
---

# Class Folder

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md)
    - [dw.object.ExtensibleObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md)
      - [dw.content.Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md)

Class representing a folder for organizing content assets in Commerce Cloud Digital.


## Property Summary

| Property | Description |
| --- | --- |
| [ID](#id): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the ID of the folder. |
| [content](#content): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the content objects for this folder, sorted by position. |
| [description](#description): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the description for the folder as known in the current  locale or null if it cannot be found. |
| [displayName](#displayname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the display name for the folder as known in the current  locale or null if it cannot be found. |
| [online](#online): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Indicates if the folder is set online or  offline. |
| [onlineContent](#onlinecontent): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the online content objects for this folder, sorted by position. |
| [onlineSubFolders](#onlinesubfolders): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the online subfolders of this folder, sorted by position. |
| [pageDescription](#pagedescription): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the page description for this folder using the value in  the current locale, or returns null if no value was found. |
| [pageKeywords](#pagekeywords): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the page keywords for this folder using the value in  the current locale, or returns null if no value was found. |
| [pageTitle](#pagetitle): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the page title for this folder using the value in  the current locale, or returns null if no value was found. |
| [pageURL](#pageurl): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the page URL for this folder using the value in  the current locale, or returns null if no value was found. |
| [parent](#parent): [Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md) `(read-only)` | Returns the parent folder of this folder. |
| [root](#root): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Indicates if this is the root folder. |
| [siteMapChangeFrequency](#sitemapchangefrequency): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the folder's sitemap change frequency. |
| [siteMapIncluded](#sitemapincluded): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the folder's sitemap inclusion. |
| [siteMapPriority](#sitemappriority): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the folder's sitemap priority. |
| [subFolders](#subfolders): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the subfolders of this folder, sorted by position. |
| [template](#template): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the name of the template used to render the folder  in the store front. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getContent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md#getcontent)() | Returns the content objects for this folder, sorted by position. |
| [getDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md#getdescription)() | Returns the description for the folder as known in the current  locale or null if it cannot be found. |
| [getDisplayName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md#getdisplayname)() | Returns the display name for the folder as known in the current  locale or null if it cannot be found. |
| [getID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md#getid)() | Returns the ID of the folder. |
| [getOnlineContent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md#getonlinecontent)() | Returns the online content objects for this folder, sorted by position. |
| [getOnlineSubFolders](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md#getonlinesubfolders)() | Returns the online subfolders of this folder, sorted by position. |
| [getPageDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md#getpagedescription)() | Returns the page description for this folder using the value in  the current locale, or returns null if no value was found. |
| [getPageKeywords](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md#getpagekeywords)() | Returns the page keywords for this folder using the value in  the current locale, or returns null if no value was found. |
| [getPageTitle](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md#getpagetitle)() | Returns the page title for this folder using the value in  the current locale, or returns null if no value was found. |
| [getPageURL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md#getpageurl)() | Returns the page URL for this folder using the value in  the current locale, or returns null if no value was found. |
| [getParent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md#getparent)() | Returns the parent folder of this folder. |
| [getSiteMapChangeFrequency](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md#getsitemapchangefrequency)() | Returns the folder's sitemap change frequency. |
| [getSiteMapIncluded](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md#getsitemapincluded)() | Returns the folder's sitemap inclusion. |
| [getSiteMapPriority](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md#getsitemappriority)() | Returns the folder's sitemap priority. |
| [getSubFolders](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md#getsubfolders)() | Returns the subfolders of this folder, sorted by position. |
| [getTemplate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md#gettemplate)() | Returns the name of the template used to render the folder  in the store front. |
| [isOnline](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md#isonline)() | Indicates if the folder is set online or  offline. |
| [isRoot](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md#isroot)() | Indicates if this is the root folder. |

### Methods inherited from class ExtensibleObject

[describe](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#describe), [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#getcustom)
### Methods inherited from class PersistentObject

[getCreationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getcreationdate), [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getlastmodified), [getUUID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getuuid)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### ID
- ID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of the folder. The ID can be used to uniquely
      identify a folder within any given library. This folder ID provides
      an alternative lookup mechanism for folders frequently used in
      the storefront.



---

### content
- content: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the content objects for this folder, sorted by position.


---

### description
- description: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the description for the folder as known in the current
      locale or null if it cannot be found.



---

### displayName
- displayName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the display name for the folder as known in the current
      locale or null if it cannot be found.



---

### online
- online: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Indicates if the folder is set online or
      offline. Initially, all folders are set online.



---

### onlineContent
- onlineContent: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the online content objects for this folder, sorted by position.


---

### onlineSubFolders
- onlineSubFolders: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the online subfolders of this folder, sorted by position.


---

### pageDescription
- pageDescription: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the page description for this folder using the value in
      the current locale, or returns null if no value was found.



---

### pageKeywords
- pageKeywords: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the page keywords for this folder using the value in
      the current locale, or returns null if no value was found.



---

### pageTitle
- pageTitle: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the page title for this folder using the value in
      the current locale, or returns null if no value was found.



---

### pageURL
- pageURL: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the page URL for this folder using the value in
      the current locale, or returns null if no value was found.



---

### parent
- parent: [Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md) `(read-only)`
  - : Returns the parent folder of this folder.


---

### root
- root: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Indicates if this is the root folder.


---

### siteMapChangeFrequency
- siteMapChangeFrequency: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the folder's sitemap change frequency.


---

### siteMapIncluded
- siteMapIncluded: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the folder's sitemap inclusion.


---

### siteMapPriority
- siteMapPriority: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the folder's sitemap priority.


---

### subFolders
- subFolders: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the subfolders of this folder, sorted by position.


---

### template
- template: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the name of the template used to render the folder
      in the store front.



---

## Method Details

### getContent()
- getContent(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the content objects for this folder, sorted by position.

    **Returns:**
    - the content objects for this folder, sorted by position.


---

### getDescription()
- getDescription(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the description for the folder as known in the current
      locale or null if it cannot be found.


    **Returns:**
    - the description for the folder as known in the current
      locale or null if it cannot be found.



---

### getDisplayName()
- getDisplayName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the display name for the folder as known in the current
      locale or null if it cannot be found.


    **Returns:**
    - the display name for the folder as known in the current
      locale or null if it cannot be found.



---

### getID()
- getID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the folder. The ID can be used to uniquely
      identify a folder within any given library. This folder ID provides
      an alternative lookup mechanism for folders frequently used in
      the storefront.


    **Returns:**
    - the ID of the folder.


---

### getOnlineContent()
- getOnlineContent(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the online content objects for this folder, sorted by position.

    **Returns:**
    - the online content objects for this folder, sorted by position.


---

### getOnlineSubFolders()
- getOnlineSubFolders(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the online subfolders of this folder, sorted by position.

    **Returns:**
    - the online subfolders of this folder, sorted by position.


---

### getPageDescription()
- getPageDescription(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the page description for this folder using the value in
      the current locale, or returns null if no value was found.


    **Returns:**
    - the page description for this folder using the value in
      the current locale, or returns null if no value was found.



---

### getPageKeywords()
- getPageKeywords(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the page keywords for this folder using the value in
      the current locale, or returns null if no value was found.


    **Returns:**
    - the page keywords for this folder using the value in
      the current locale, or returns null if no value was found.



---

### getPageTitle()
- getPageTitle(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the page title for this folder using the value in
      the current locale, or returns null if no value was found.


    **Returns:**
    - the page title for this folder using the value in
      the current locale, or returns null if no value was found.



---

### getPageURL()
- getPageURL(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the page URL for this folder using the value in
      the current locale, or returns null if no value was found.


    **Returns:**
    - the page URL for this folder using the value in
      the current locale, or returns null if no value was found.



---

### getParent()
- getParent(): [Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md)
  - : Returns the parent folder of this folder.

    **Returns:**
    - the parent folder of this folder.


---

### getSiteMapChangeFrequency()
- getSiteMapChangeFrequency(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the folder's sitemap change frequency.

    **Returns:**
    - the value of the attribute 'siteMapChangeFrequency'.


---

### getSiteMapIncluded()
- getSiteMapIncluded(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the folder's sitemap inclusion.

    **Returns:**
    - the value of the attribute 'siteMapIncluded'.


---

### getSiteMapPriority()
- getSiteMapPriority(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the folder's sitemap priority.

    **Returns:**
    - the value of the attribute 'siteMapPriority'.


---

### getSubFolders()
- getSubFolders(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the subfolders of this folder, sorted by position.

    **Returns:**
    - the subfolders of this folder, sorted by position.


---

### getTemplate()
- getTemplate(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of the template used to render the folder
      in the store front.


    **Returns:**
    - the name of the template used to render the folder.


---

### isOnline()
- isOnline(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Indicates if the folder is set online or
      offline. Initially, all folders are set online.


    **Returns:**
    - true if the folder is online, false otherwise.


---

### isRoot()
- isRoot(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Indicates if this is the root folder.

    **Returns:**
    - true if this is the root folder, false otherwise.


---


