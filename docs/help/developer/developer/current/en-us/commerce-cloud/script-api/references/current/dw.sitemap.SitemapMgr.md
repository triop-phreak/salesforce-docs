---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f99efe3b30921c98597e54887509fd3257a705d00784be558cf9a4549997a5ac
title: Class SitemapMgr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.sitemap.SitemapMgr.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.sitemap.SitemapMgr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e16455f55d38fde3ee6d09fe59b948e75ea66dd3392e00876ff7106f8628d70
products:
  - B2C Commerce
---

# Class SitemapMgr

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.sitemap.SitemapMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.sitemap.SitemapMgr.md)

[SitemapMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.sitemap.SitemapMgr.md) is used to access and modify custom sitemap files.


To access custom sitemap files, use methods [getCustomSitemapFiles()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.sitemap.SitemapMgr.md#getcustomsitemapfiles).


To delete custom sitemap files, use methods [deleteCustomSitemapFile(SitemapFile)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.sitemap.SitemapMgr.md#deletecustomsitemapfilesitemapfile),
[deleteCustomSitemapFiles(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.sitemap.SitemapMgr.md#deletecustomsitemapfilesstring) and [deleteCustomSitemapFiles()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.sitemap.SitemapMgr.md#deletecustomsitemapfiles).


To add custom sitemap files, use methods [addCustomSitemapFile(String, File)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.sitemap.SitemapMgr.md#addcustomsitemapfilestring-file). The file will be copied from
WebDAV ([File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md) represent a file in WebDAV) to the appservers shared file system.


Please note that all provided methods are operating in appservers shared file system. These modifications are visible
via "Custom Sitemaps" tab under _Merchant Tools_ =&gt; _SEO_ =&gt; _Sitemaps - Custom Sitemaps_ in
Business Manager. To publish all changes, execute job under Merchant Tools =&gt; SEO =&gt; Sitemaps =&gt; Job.



## Property Summary

| Property                                                                       | Description                                                                                                                                                                                                                                                                                                                                            |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [customSitemapFiles](#customsitemapfiles): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)` | Reads all existing custom sitemap files from files system of the appservers custom sitemap directory into memory  and returns them in a Map containing mappings like  <ul>  <li>Hostname 1 => \[SitemapFile hostname1\_sitemapfile1, SitemapFile hostname1\_sitemapfile2\]</li>  <li>Hostname 2 => \[SitemapFile hostname2\_sitemapfile1\]</li>  </ul> |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                                                                                       | Description                                                                                                                                                                                                                                                                                                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| static [addCustomSitemapFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.sitemap.SitemapMgr.md#addcustomsitemapfilestring-file)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)) | Adds the given [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md) to the appservers custom sitemap directory.                                                                                                                                                                                                                                                                       |
| static [deleteCustomSitemapFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.sitemap.SitemapMgr.md#deletecustomsitemapfilesitemapfile)([SitemapFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.sitemap.SitemapFile.md))      | Deletes the given custom sitemap file from the appservers shared file system.                                                                                                                                                                                                                                                                          |
| static [deleteCustomSitemapFiles](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.sitemap.SitemapMgr.md#deletecustomsitemapfiles)()                                                       | Deletes all custom sitemap files for all hostnames from the appservers shared file system.                                                                                                                                                                                                                                                             |
| static [deleteCustomSitemapFiles](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.sitemap.SitemapMgr.md#deletecustomsitemapfilesstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                     | Deletes all custom sitemap files for the given hostname from the appservers shared file system.                                                                                                                                                                                                                                                        |
| static [getCustomSitemapFiles](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.sitemap.SitemapMgr.md#getcustomsitemapfiles)()                                                             | Reads all existing custom sitemap files from files system of the appservers custom sitemap directory into memory  and returns them in a Map containing mappings like  <ul>  <li>Hostname 1 => \[SitemapFile hostname1\_sitemapfile1, SitemapFile hostname1\_sitemapfile2\]</li>  <li>Hostname 2 => \[SitemapFile hostname2\_sitemapfile1\]</li>  </ul> |
| static [getSitemap](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.sitemap.SitemapMgr.md#getsitemapstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                 | Reads the content of the specified sitemap file and returns it as a String.                                                                                                                                                                                                                                                                            |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### customSitemapFiles
- customSitemapFiles: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)`
  - : Reads all existing custom sitemap files from files system of the appservers custom sitemap directory into memory
      and returns them in a Map containing mappings like
      
      - Hostname 1 =>\[SitemapFile hostname1\_sitemapfile1, SitemapFile hostname1\_sitemapfile2\]
      - Hostname 2 =>\[SitemapFile hostname2\_sitemapfile1\]



---

## Method Details

### addCustomSitemapFile(String, File)
- static addCustomSitemapFile(hostName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), file: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)): void
  - : Adds the given [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md) to the appservers custom sitemap directory. All content of the appservers
      custom sitemap directory is considered by the system job "Create Sitemap Schedule".
      
      
      The files are added to the directory which is accessible via "Custom Sitemaps" tab under _Merchant Tools_ =&gt;
      _SEO_ =&gt; _Sitemaps - Custom Sitemaps_ in Business Manager. To publish that change, execute job under Merchant Tools =&gt; SEO =&gt; Sitemaps =&gt; Job.


    **Parameters:**
    - hostName - The hostName to copy the `File` to. The hostName must be configured in sites alias             file.
    - file - The `File` to copy.

    **Throws:**
    - Exception - 


---

### deleteCustomSitemapFile(SitemapFile)
- static deleteCustomSitemapFile(sitemapFile: [SitemapFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.sitemap.SitemapFile.md)): void
  - : Deletes the given custom sitemap file from the appservers shared file system.
      
      
      The file is deleted from the directory which is accessible via "Custom Sitemaps" tab under _Merchant Tools_
      =&gt; _SEO_ =&gt; _Sitemaps - Custom Sitemaps_ in Business Manager. To publish that change, execute job under Merchant Tools =&gt; SEO =&gt; Sitemaps =&gt; Job.


    **Parameters:**
    - sitemapFile - - The sitemapFile to delete.


---

### deleteCustomSitemapFiles()
- static deleteCustomSitemapFiles(): void
  - : Deletes all custom sitemap files for all hostnames from the appservers shared file system.
      
      
      The files are deleted from the directory which is accessible via "Custom Sitemaps" tab under _Merchant
       Tools_ =&gt; _SEO_ =&gt; _Sitemaps - Custom Sitemaps_ in Business Manager. To publish that change, execute job under Merchant Tools =&gt; SEO =&gt; Sitemaps =&gt; Job.



---

### deleteCustomSitemapFiles(String)
- static deleteCustomSitemapFiles(hostName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Deletes all custom sitemap files for the given hostname from the appservers shared file system.
      
      
      The files are deleted from the directory which is accessible via "Custom Sitemaps" tab under _Merchant
       Tools_ =&gt; _SEO_ =&gt; _Sitemaps - Custom Sitemaps_ in Business Manager. To publish that change, execute job under Merchant Tools =&gt; SEO =&gt; Sitemaps =&gt; Job.


    **Parameters:**
    - hostName - The hostName to delete the custom sitemap files for.


---

### getCustomSitemapFiles()
- static getCustomSitemapFiles(): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)
  - : Reads all existing custom sitemap files from files system of the appservers custom sitemap directory into memory
      and returns them in a Map containing mappings like
      
      - Hostname 1 =>\[SitemapFile hostname1\_sitemapfile1, SitemapFile hostname1\_sitemapfile2\]
      - Hostname 2 =>\[SitemapFile hostname2\_sitemapfile1\]


    **Returns:**
    - The created map containing the list of SitemapFiles.


---

### getSitemap(String)
- static getSitemap(fileName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Reads the content of the specified sitemap file and returns it as a String.
      
      
      The file is looked up in the shared sitemap directory for the current site,
      using the hostname from the current storefront request. If the file is not found
      in the new framework location (`.../sitemaps/&lt;hostname&gt;/`), the old
      location (`.../sitemaps/`) is used as a fallback.


    **Parameters:**
    - fileName - The name of the sitemap file to read (e.g. "sitemap\_index.xml").             Must not be `null`, empty, or contain path traversal sequences.

    **Returns:**
    - The sitemap file content as a String, or `null` if the fileName is
              invalid, the file does not exist, or the request context is unavailable.



---


