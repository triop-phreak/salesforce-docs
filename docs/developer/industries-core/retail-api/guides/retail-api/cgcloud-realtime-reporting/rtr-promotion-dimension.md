---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2bd3d08e9dda61015e7b342e023f7428b070b00d322a51ecd26765c0b54b268
title: Promotion Dimension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-promotion-dimension.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-promotion-dimension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7aca3e8a02767b732a7ed6331304dd4c468510fa0ddb8ca376d7ef11179ab31b
products:
  - Consumer Goods
---

# Promotion Dimension

You must configure the promotion dimension for integration export for each sales org on which CSV exports is executed.

The integration export fetches content of the promotion dimension from the Salesforce object—[CGCloud__Promotion__c](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_objects_cgcloud__promotion__c.htm). After creation of _RTR Report Configuration_ records, provide the following information and a meta JSON:

|Attribute|Description|
|---------|-----------|
|Information Internal Name|A unique internal name of the promotion.|
|Configuration Usage|Integration Promotion Dimension|
|Configuration of sales org|The sales organization to which the promotion belongs.|

**note:** You must include the _accountid_ attribute in the dimension referencing on the field—`CGCloud__Anchor_Account__c`.

## Promotion dimension meta JSON example


```nolang
[
   {
      "fieldsf":"Id",
      "name":"id"
   },
   {
      "fieldsf":"CGCloud__Date_From__c",
      "name":"datefrom"
   },
   {
      "fieldsf":"CGCloud__PromotionTemplate__c",
      "fieldsf$label":"CGCloud__Promotion_Template__r.CGCloud__Description_Language_1__c",
      "name":"templateName"
   },
   {
      "fieldsf":"CGCloud__Relevant_For_Account_Plan__c",
      "name":"accountplanrelevant"
   },
   {
      "fieldsf":"CGCloud__Anchor_Account__c",
      "name":"accountid"
   },
   {
      "fieldsf":"CGCloud__Anchor_Account__r.CGCloud__ExternalId__c",
      "name":"accountexternalid"
   }
]
```

