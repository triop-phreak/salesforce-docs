---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb15ec5f7fec09ebea8913e2faa744ca9aedc35fec87eda23c2c8707b810eb02
title: Class Page
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.experience.Page.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8300374b5cb5c6d685bc70702cb71827b0b187f0b6561cc1bcf61e0ec55362e5
products:
  - B2C Commerce
---

# Class Page

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.experience.Page](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md)



This class represents a page designer managed page. A page comprises of
multiple regions that hold components, which themselves again can have
regions holding components, i.e. spanning a hierarchical tree of components.




Using

- [PageMgr.renderPage(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderpagestring-string)
- [PageMgr.renderPage(String, Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderpagestring-map-string)

a page can be rendered. As such page implements a render function for creating
render output the render function of the page itself will also want to access
its various properties like the SEO title etc.




Apart from rendering to markup a page can also be serialized, i.e. transformed
into a json string using

- [PageMgr.serializePage(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#serializepagestring-string)
- [PageMgr.serializePage(String, Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#serializepagestring-map-string)


**See Also:**
- [Region](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Region.md)
- [Component](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Component.md)
- [PageMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md)


## Property Summary

| Property                                                                                    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [ID](#id): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`                                       | Returns the id of this page.                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| [aspectTypeID](#aspecttypeid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`                   | Get the aspect type of the page.                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| [classificationFolder](#classificationfolder): [Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md) `(read-only)` | Returns the classification [Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md) associated with this page.                                                                                                                                                                                                                                                                                                                                                                                                        |
| [description](#description): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`                     | Returns the description of this page.                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| [folders](#folders): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`                      | Returns all folders to which this page is assigned.                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| [name](#name): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`                                   | Returns the name of this page.                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| [pageDescription](#pagedescription): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`             | Returns the SEO description of this page.                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| [pageKeywords](#pagekeywords): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`                   | Returns the SEO keywords of this page.                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| [pageMetaTags](#pagemetatags): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md) `(read-only)`                     | Returns all page meta tags, defined for this instance for which content can be generated.                                                                                                                                                                                                                                                                                                                                                                                                   |
| [pageTitle](#pagetitle): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`                         | Returns the SEO title of this page.                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| [searchWords](#searchwords): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`                     | Returns the search words of the page used for the search index.                                                                                                                                                                                                                                                                                                                                                                                                                             |
| [typeID](#typeid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`                               | Returns the type id of this page.                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| [visible](#visible): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                           | Returns `true` if the page is currently visible which is the case if:  <ul>   <li>page is published</li>   <li>the page is set to visible in the current locale</li>   <li>all visibility rules apply, requiring that    <ul>     <li>schedule matches</li>     <li>customer group matches</li>     <li>aspect attribute qualifiers match</li>     <li>campaign and promotion qualifiers match</li>    </ul>   </li>  </ul>  If any of these is not the case then `false` will be returned. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                                 | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [getAspectTypeID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#getaspecttypeid)()                             | Get the aspect type of the page.                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| [getAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#getattributestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | <p>Returns the raw attribute value identified by the specified attribute id.                                                                                                                                                                                                                                                                                                                                                                                                                |
| [getClassificationFolder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#getclassificationfolder)()             | Returns the classification [Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md) associated with this page.                                                                                                                                                                                                                                                                                                                                                                                                        |
| [getDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#getdescription)()                               | Returns the description of this page.                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| [getFolders](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#getfolders)()                                       | Returns all folders to which this page is assigned.                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| [getID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#getid)()                                                 | Returns the id of this page.                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| [getName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#getname)()                                             | Returns the name of this page.                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| [getPageDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#getpagedescription)()                       | Returns the SEO description of this page.                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| [getPageKeywords](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#getpagekeywords)()                             | Returns the SEO keywords of this page.                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| [getPageMetaTags](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#getpagemetatags)()                             | Returns all page meta tags, defined for this instance for which content can be generated.                                                                                                                                                                                                                                                                                                                                                                                                   |
| [getPageTitle](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#getpagetitle)()                                   | Returns the SEO title of this page.                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| [getRegion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#getregionstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))       | Returns the page region that matches the given id.                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| [getSearchWords](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#getsearchwords)()                               | Returns the search words of the page used for the search index.                                                                                                                                                                                                                                                                                                                                                                                                                             |
| [getTypeID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#gettypeid)()                                         | Returns the type id of this page.                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| [hasVisibilityRules](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#hasvisibilityrules)()                       | Returns `true` if the page has visibility rules (scheduling, customer groups, aspect attribute qualifiers,  campaign and promotion qualifiers) applied, otherwise `false`.                                                                                                                                                                                                                                                                                                                  |
| [isVisible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#isvisible)()                                         | Returns `true` if the page is currently visible which is the case if:  <ul>   <li>page is published</li>   <li>the page is set to visible in the current locale</li>   <li>all visibility rules apply, requiring that    <ul>     <li>schedule matches</li>     <li>customer group matches</li>     <li>aspect attribute qualifiers match</li>     <li>campaign and promotion qualifiers match</li>    </ul>   </li>  </ul>  If any of these is not the case then `false` will be returned. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### ID
- ID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the id of this page.


---

### aspectTypeID
- aspectTypeID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Get the aspect type of the page.
      If an aspect type is set for this page (and is found in the deployed code version), then the page is treated as dynamic page during
      rendering and serialization.


    **See Also:**
    - [PageMgr.renderPage(String, Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderpagestring-map-string)
    - [PageMgr.serializePage(String, Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#serializepagestring-map-string)


---

### classificationFolder
- classificationFolder: [Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md) `(read-only)`
  - : Returns the classification [Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md) associated with this page.


---

### description
- description: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the description of this page.


---

### folders
- folders: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns all folders to which this page is assigned.


---

### name
- name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the name of this page.


---

### pageDescription
- pageDescription: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the SEO description of this page.


---

### pageKeywords
- pageKeywords: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the SEO keywords of this page.


---

### pageMetaTags
- pageMetaTags: [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md) `(read-only)`
  - : Returns all page meta tags, defined for this instance for which content can be generated.
      
      
      Page Designer pages are content, and are assigned to page meta tag rules through the existing Content Detail
      Page scope, the same scope used for ordinary content assets (see [Content.getPageMetaTags()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Content.md#getpagemetatags)).
      The meta tag content is generated based on the content detail page meta tag context and rules, resolved for
      this page's backing content identity.
      
      
      
      
      Gated by the `PageMetaTagsCustomPagesCft` feature toggle (via
      `SEOFeatureToggles\#isPageMetaTagsCustomPagesEnabled()`). When the toggle is
      disabled (default), this method returns an empty list and performs no rule resolution &mdash; behavior is
      identical to before this feature existed. Content detail page meta tag resolution for ordinary content assets
      (via [Content.getPageMetaTags()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Content.md#getpagemetatags)) is a separate, already-shipped, ungated feature and is
      unaffected by this toggle.
      
      
      
      
      This resolution is independent of, and does not affect, home page scope rules (see
      [Site.getPageMetaTags()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Site.md#getpagemetatags)): assigning a content detail rule to this page, even if it is the
      site's home page, does not disable or replace home page scope rules.



---

### pageTitle
- pageTitle: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the SEO title of this page.


---

### searchWords
- searchWords: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the search words of the page used for the search index.


---

### typeID
- typeID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the type id of this page.


---

### visible
- visible: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns `true` if the page is currently visible which is the case if:
      
      - page is published
      - the page is set to visible in the current locale
      - all visibility rules apply, requiring that    
        - schedule matches
        - customer group matches
        - aspect attribute qualifiers match
        - campaign and promotion qualifiers match
      
      
      If any of these is not the case then `false` will be returned.
      
      
      As visibility is driven by the merchant configured dynamic visibility rules, e.g. scheduling and custom segmentation, this
      call should NOT happen in a pagecached context outside of the processing induced by rendering/serialization (see the corresponding
      methods in [PageMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md)). 
      
      Use [hasVisibilityRules()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#hasvisibilityrules) prior to calling this method in order to check for the existence of visibility rules. If there are
      visibility rules then do not apply pagecaching. Otherwise the visibility decision making would end up in the pagecache and any subsequent
      call would just return from the pagecache instead of performing the [isVisible()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#isvisible) check again as desired.
      
      ```
      ...
      var page = PageMgr.getPage(pageID);
      if (page.hasVisibilityRules())
      {
          // pagecaching is NOT ok here
          if (page.isVisible())
          {
              response.writer.print(PageMgr.renderPage(pageID, {});
          }
      }
      else
      {
          // pagecaching is ok here, but requires a pagecache refresh if merchants start adding visibility rules to the page
      }
      ...
      ```


    **See Also:**
    - [isVisible()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#isvisible)


---

## Method Details

### getAspectTypeID()
- getAspectTypeID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get the aspect type of the page.
      If an aspect type is set for this page (and is found in the deployed code version), then the page is treated as dynamic page during
      rendering and serialization.


    **Returns:**
    - the ID of the page's aspect type

    **See Also:**
    - [PageMgr.renderPage(String, Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#renderpagestring-map-string)
    - [PageMgr.serializePage(String, Map, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md#serializepagestring-map-string)


---

### getAttribute(String)
- getAttribute(attributeID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : 
      Returns the raw attribute value identified by the specified attribute id.
      By raw attribute value we denote the unprocessed value as provided for the attribute
      driven by the type of the respective attribute definition:
      
      - `boolean`-&gt; boolean
      - `category`-&gt; string representing a catalog category ID
      - `custom`-&gt; [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)that originates from a stringified curly brackets {} JSON object
      - `cms_record`-&gt; [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)that originates from a stringified curly brackets {} JSON object whose entries must adhere to the `cmsrecord.json`schema
      - `enum`-&gt; either string or integer
      - `file`-&gt; string representing a file path within a library
      - `image`-&gt; [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)that originates from a stringified curly brackets {} JSON object whose entries must adhere to the `content/schema/image.json`schema
      - `integer`-&gt; integer
      - `markup`-&gt; string representing HTML markup
      - `page`-&gt; string representing a page ID
      - `product`-&gt; string representing a product SKU
      - `string`-&gt; string
      - `text`-&gt; string
      - `url`-&gt; string representing a URL
      
      
      
      
      
      There is two places an attribute value can come from - either it was persisted at design time (e.g.
      by the merchant by editing a component in Page Designer) or it was injected in shape of an aspect attribute at rendering time
      through the execution of code. The persistent value, if existing, takes precedence over the injected aspect
      attribute one. Injection of a value through an aspect attribute will only occur if the page attribute's
      attribute definition was declared using the `"dynamic_lookup"` property and its aspect attribute alias matches
      the ID of the respective aspect attribute.
      
      
      
      Accessing the raw value can be helpful if render and serialization logic of the
      page needs to operate on these unprocessed values. An unprocessed value
      might be fundamentally different from its processed counterpart, the latter being
      provided through the content dictionary (see [PageScriptContext.getContent()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageScriptContext.md#getcontent))
      when the render/serialize function of the page is invoked.


    **Parameters:**
    - attributeID - the id of the desired attribute

    **Returns:**
    - the unprocessed raw value of the desired attribute, or null if not found


---

### getClassificationFolder()
- getClassificationFolder(): [Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md)
  - : Returns the classification [Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md) associated with this page.

    **Returns:**
    - the classification [Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md) if one is assigned, `null` otherwise.


---

### getDescription()
- getDescription(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the description of this page.

    **Returns:**
    - the page description


---

### getFolders()
- getFolders(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all folders to which this page is assigned.

    **Returns:**
    - Collection of [Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md) objects.


---

### getID()
- getID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the id of this page.

    **Returns:**
    - the page id


---

### getName()
- getName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of this page.

    **Returns:**
    - the page name


---

### getPageDescription()
- getPageDescription(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the SEO description of this page.

    **Returns:**
    - the page SEO description


---

### getPageKeywords()
- getPageKeywords(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the SEO keywords of this page.

    **Returns:**
    - the page SEO keywords


---

### getPageMetaTags()
- getPageMetaTags(): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md)
  - : Returns all page meta tags, defined for this instance for which content can be generated.
      
      
      Page Designer pages are content, and are assigned to page meta tag rules through the existing Content Detail
      Page scope, the same scope used for ordinary content assets (see [Content.getPageMetaTags()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Content.md#getpagemetatags)).
      The meta tag content is generated based on the content detail page meta tag context and rules, resolved for
      this page's backing content identity.
      
      
      
      
      Gated by the `PageMetaTagsCustomPagesCft` feature toggle (via
      `SEOFeatureToggles\#isPageMetaTagsCustomPagesEnabled()`). When the toggle is
      disabled (default), this method returns an empty list and performs no rule resolution &mdash; behavior is
      identical to before this feature existed. Content detail page meta tag resolution for ordinary content assets
      (via [Content.getPageMetaTags()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Content.md#getpagemetatags)) is a separate, already-shipped, ungated feature and is
      unaffected by this toggle.
      
      
      
      
      This resolution is independent of, and does not affect, home page scope rules (see
      [Site.getPageMetaTags()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Site.md#getpagemetatags)): assigning a content detail rule to this page, even if it is the
      site's home page, does not disable or replace home page scope rules.


    **Returns:**
    - page meta tags defined for this instance, containing content generated based on rules, or an empty
      list if the `PageMetaTagsCustomPagesCft` feature toggle is disabled, the page's backing content
      cannot be resolved, or no rule resolves for this page



---

### getPageTitle()
- getPageTitle(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the SEO title of this page.

    **Returns:**
    - the page SEO title


---

### getRegion(String)
- getRegion(id: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Region](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Region.md)
  - : Returns the page region that matches the given id.

    **Parameters:**
    - id - the id of the desired page region

    **Returns:**
    - the region, or null if not found.


---

### getSearchWords()
- getSearchWords(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the search words of the page used for the search index.

    **Returns:**
    - the page search words


---

### getTypeID()
- getTypeID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the type id of this page.

    **Returns:**
    - the page type id


---

### hasVisibilityRules()
- hasVisibilityRules(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns `true` if the page has visibility rules (scheduling, customer groups, aspect attribute qualifiers,
      campaign and promotion qualifiers) applied, otherwise `false`. Use this
      method prior to [isVisible()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#isvisible), so you do not call the latter in a pagecached context.


    **Returns:**
    - `true` if the page has visibility rules applied, otherwise `false`.


---

### isVisible()
- isVisible(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns `true` if the page is currently visible which is the case if:
      
      - page is published
      - the page is set to visible in the current locale
      - all visibility rules apply, requiring that    
        - schedule matches
        - customer group matches
        - aspect attribute qualifiers match
        - campaign and promotion qualifiers match
      
      
      If any of these is not the case then `false` will be returned.
      
      
      As visibility is driven by the merchant configured dynamic visibility rules, e.g. scheduling and custom segmentation, this
      call should NOT happen in a pagecached context outside of the processing induced by rendering/serialization (see the corresponding
      methods in [PageMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.PageMgr.md)). 
      
      Use [hasVisibilityRules()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#hasvisibilityrules) prior to calling this method in order to check for the existence of visibility rules. If there are
      visibility rules then do not apply pagecaching. Otherwise the visibility decision making would end up in the pagecache and any subsequent
      call would just return from the pagecache instead of performing the [isVisible()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#isvisible) check again as desired.
      
      ```
      ...
      var page = PageMgr.getPage(pageID);
      if (page.hasVisibilityRules())
      {
          // pagecaching is NOT ok here
          if (page.isVisible())
          {
              response.writer.print(PageMgr.renderPage(pageID, {});
          }
      }
      else
      {
          // pagecaching is ok here, but requires a pagecache refresh if merchants start adding visibility rules to the page
      }
      ...
      ```


    **Returns:**
    - `true` if the page is currently visible (published, visible in the current locale, and visibility rules apply), otherwise `false` (unpublished and/or visibility rules don't apply)

    **See Also:**
    - [isVisible()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.experience.Page.md#isvisible)


---


