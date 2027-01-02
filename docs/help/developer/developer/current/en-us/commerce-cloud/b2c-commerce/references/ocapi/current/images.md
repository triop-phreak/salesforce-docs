---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcf48987e3d07cfa52b32d1376477dfb56b72dbb06756f644bda61fe3af821ab
title: OCAPI Images
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/references/ocapi/current/images.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/images.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: beb9c37d6cc3ae7efbace43aaf25b480fa802c7e86259f9ab039a1c44c7128cb
products:
  - B2C Commerce
---
# OCAPI Images

The Open Commerce API returns URLs to images. The Shop API returns only absolute URLs. For example:

```json

{
  "_v" : "24.5",
  ...
  "categories" : [ {
    "id" : "mens-clothing",
    "image" : "http://example.com/on/demandware.static/Sites-SiteGenesis-Site/Sites-storefront-catalog-en/default/v1345174669086/images/slot/sub_banners/mens-clothing-accessories.jpg"
  } ]
}

```
