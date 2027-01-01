---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65826f758a04220d3532495b2eb3f06cd96a987843b23288b22456096e3e405e
title: Site Integration Meta Tag Rules for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_meta_tag_rules_site_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_meta_tag_rules_site_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 725aa91ac3dfcb06ffaaf76fbe887cd621791ac9485dfc1d3fbf54c92d47399b
description: Use these APIs to obtain page meta tags that generate based on rules.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Site Integration Meta Tag Rules for B2C Commerce

Use these APIs to obtain page meta tags that generate based on rules.

- `dw.catalog.Product for product detail page`
- `dw.catalog.ProductSearchModel for product list page`
- `dw.content.Content for content detail page`
- `dw.content.ContentSearchModel for content list page`

Then add them into your `dw.web.PageMetaData` container to have them available in your header generation, as shown in this example:

```
updatePageMetaTags: function (object)
 {
   if ( object.class === dw.content.Content
       || object.class === dw.system.Site
       || object.class === dw.catalog.Product
       || object.class === dw.catalog.ProductSearchModel
       || object.class === dw.content.ContentSearchModel)
   {
       var pageMetaData = request.pageMetaData;
       pageMetaData.addPageMetaTags(object.pageMetaTags);
   }
 },
```

The dw.web.PageMetaData container supports a loop approach, creating all your page meta tags in an easy way:

```
 <iscomment>Rule based page meta tags</iscomment>
 <isloop items="${pdict.CurrentPageMetaData.getPageMetaTags()}" var="pageMetaTag">
     <isif condition="${pageMetaTag.title}">
         <title><isprint value="${pageMetaTag.content}"/></title>
     <iselseif condition="${pageMetaTag.name}">
         <meta name="<isprint value="${pageMetaTag.ID}">" content="<isprint value="${pageMetaTag.content}">">
     <iselseif condition="${pageMetaTag.property}">
         <meta property="<isprint value="${pageMetaTag.ID}">" content="<isprint value="${pageMetaTag.content}">">
     </isif>
 </isloop>
```

The following methods let you check if page meta tags generate and perform fallback behavior:

```
 <isif condition="${!pdict.CurrentPageMetaData.isPageMetaTagSet('description')}">
     <meta name="description" content="Add here your fallback description!">
 </isif>
```