---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9dcc9dd8148a447bda62e6785dc951038b6361ecc9e069bb24d71bd5e796e5c8
title: Product Dimension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-product-dimension.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-product-dimension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38a3e31b632117f907e5e5f789e006e86e440496053a0026d79a96b1a5efa971
products:
  - Consumer Goods
---

# Product Dimension

You must configure product dimension for integration export for each sales org on which CSV exports is executed.

The integration export fetches content of the product dimension from the Salesforce object—[Product2](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_objects_product2_custom_objects.htm). After creation of _RTR Report Configuration"_ records, provide the following information and a meta JSON:

|Attribute|Description|
|---------|-----------|
|Information Internal Name|A unique internal name of the product.|
|Configuration Usage|Integration Product Dimension|
|Configuration of sales org|The sales organization to which the product belongs.|

## Product dimension meta JSON example


```nolang
[
   {
      "fieldsf$label":"CGCloud__Description_1__c",
      "fieldsf":"CGCloud__Description_1__c",
      "name":"description"
   },
   {
      "fieldsf$label":"CGCloud__Consumer_Goods_External_Product_Id__c",
      "fieldsf":"CGCloud__Consumer_Goods_External_Product_Id__c",
      "name":"externalid"
   },
   {
      "fieldsf$label":"CGCloud__Product_Short_Code__c",
      "fieldsf":"CGCloud__Consumer_Goods_Product_Code__c",
      "name":"productcode"
   },
   {
      "fieldsf$label":"CGCloud__Criterion_1_Product_Description__c",
      "fieldsf":"CGCloud__Criterion_1_Product_Description__c",
      "name":"category"
   }
]
```

