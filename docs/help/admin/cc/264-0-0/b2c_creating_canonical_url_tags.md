---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6e2b0146796375124ecb668ad54adf46190f962f8031d3d696b06d339721526
title: Create Canonical URL Tags for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_canonical_url_tags.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_canonical_url_tags.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46df67d8cb0ddb70a11520761d8851a800bc3b3344893930f049f5abb2aca7de
description: Canonical URLs help prevent duplicate content issues by specifying the "canonical", or "preferred", version of a web page as part of search engine optimization. Normally, search engines lower the rankings for pages that appear to be duplicates. Indicating that a page has a canonical URL helps preserve those rankings.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create Canonical URL Tags for B2C Commerce

Canonical URLs help prevent duplicate content issues by specifying the "canonical", or "preferred", version of a web page as part of search engine optimization. Normally, search engines lower the rankings for pages that appear to be duplicates. Indicating that a page has a canonical URL helps preserve those rankings.

There are two ways that a search engine recognizes a canonical URL: A canonical URL tag is included as a link element in the header of an HTML page. For example: ``<link rel="canonical" href="http://`www.company.com`" />``

- 301 redirects from URLs to a canonical URL. For example: if www.test.com, test.com, and www.example.com/index.html have 301 redirects to example.com/home.asp, then example.com/home.asp is a canonical URL.
- A canonical URL tag is included in the header of multiple pages. For example, if test.com, and www.example.com/index.html have canonical URL tags in their header to example.com/home.asp, then example.com/home.asp is a canonical URL.

A canonical URL tag is often the easier way of establishing a canonical URL, especially for Salesforce B2C Commerce pages, where similar content can have different URLs depending on the category navigation, search feature, or landing page used to find the content. In the SiteGenesis application, canonical URL tags are standard. However, if your storefront is based on a previous code version, alter your templates to include canonical URLS.

1. In the `pt_productsearchresult.isml` template, include the following code in the `<head>` tag:
    
    `<isif condition="${(pdict.CurrentHttpParameterMap.cgid.submitted && pdict.CurrentHttpParameterMap.cgid.value != '')}">                <link rel="canonical" href="https://help.salesforce.com/s/$%7BURLUtils.abs('Search-Show','cgid', pdict.CurrentHttpParameterMap.cgid)}" />                         </isif>`
2. In the `pt_productdetails.isml` template, include the following code in the `<head>` tag:
    
    ```
    <link rel="canonical" href="${URLUtils.abs('Product-Show','pid', pdict.Product.ID)}"/>
    ```

Create canonical links to a base product for it's all variation product to preserve or improve rankings for the product. Implement this differently, depending on how your application is configured. If your application is based on SiteGenesis, edit the `pt_productdetails.isml` template and include the following code to implement a canonical URL link for product variations:

```
<iscomment>Determine if the product is a variation product and if so use the ​ base product as the Canonical Link, will help SEO for color slicing</iscomment>
<isif condition="${pdict.Product.isVariant}">
                <link rel="canonical" href="${URLUtils.abs​('Product-Show','pid', pdict.Product.variationModel.master.ID)}"/>
<iselse>
                <link rel="canonical" href="${URLUtils.abs‌('Product-Show','pid', pdict.Product.ID)}"/>     
</iselse>
</isif>
```