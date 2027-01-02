---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bcc05cdffb91c6f412e4eefb0699d24649f615ab121a391533bd89671c6811fa
title: OCAPI Filtering
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/references/ocapi/current/filtering.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/filtering.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d33dcc006871b0bff93b92876a13a3a8a60721ce8a33417f3aa271594f3701f
products:
  - B2C Commerce
---
# OCAPI Filtering

After you specify a resource type and relationship type (see [URL schema](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/urlschema.md)), you can specify a filter parameter to further reduce the number of resource instances in the result set. Filter parameters differ for each `resource_type` and `relationship_type` pair. In the following example, the first filter parameter `type` specifies a value of `cross_sell`, eliminating from the result set all resource instances whose type isn’t equal to `cross_sell`. The second filter parameter `direction` specifies the value `out`, eliminating all resource instances whose direction is different.

```txt

REQUEST:
GET /dw/shop/v24_5/products/123/links?type=cross_sell&direction=out HTTP/1.1
Host: example.com
Accept: application/json

RESPONSE:
HTTP/1.1 200 OK
Content-Length: 351
Content-Type: application/json; charset=UTF-8

{
  "_v" : "24.5",
  ...
  "product_links":
  [{
    "source_product_id":"123",
    "source_product_link":"http://example.com/dw/shop/v24_5/product/123",
    "target_product_id":"456",
    "target_product_link":"http://example.com/dw/shop/v24_5/product/456",
    "type":"cross_sell",
    "direction":"out"
  },
  {
    "source_product_id":"123",
    "source_product_link":"http://example.com/dw/shop/v24_5/product/123",
    "target_product_id":"789",
    "target_product_link":"http://example.com/dw/shop/v24_5/product/789",
    "type":"cross_sell",
    "direction":"out"
  }]

```
