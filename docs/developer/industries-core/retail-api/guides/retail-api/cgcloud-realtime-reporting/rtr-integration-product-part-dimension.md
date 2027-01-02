---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e01c2d7200d7df14ac94e9fdca3fb893a699f1b6d6cd892cd6020817db815124
title: Product Part Dimension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-integration-product-part-dimension.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-integration-product-part-dimension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7967a2ccaa11479c6e9afb5a497e88faddf6f1e0f41f8c4e580fea3480ae315b
products:
  - Consumer Goods
---

# Product Part Dimension

To extract data at the Bill of Materials (BOM) component or product part level, configure Product Part Dimension for each sales org on which CSV exports are executed.

**note:** To save the KPIs related to BOM components in the database, enable the BOM scope in the KPI definition and the BOM Component Writeback option in the storage settings. For more information, see [https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_create_kpi_definitions.htm&type=5](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_create_kpi_definitions.htm&type=5).

The integration export fetches content of the product part dimension from the Salesforce object—`CGCloud__Child_Product__c`. After creation of _RTR Report Configuration_ records, provide the following information and a meta JSON:

|Report Configuration Attribute|Description|
|------------------------------|-----------|
|Information Internal Name|A unique internal name of the product.|
|Configuration Usage|Integration Product Part Dimension|
|Configuration of sales org|The sales organization to which the product belongs.|

## Integration Product Part Dimension meta JSON example


```nolang
[
   {
      "fieldsf":"Id",
      "name":"id"
   },
   {
      "name":"quantity",
      "fieldsf":"CGCloud__Quantity__c",
      "fieldsf$label":"CGCloud__Quantity__c"
   },
   {
      "name":"externalid",
      "fieldsf":"CGCloud__ExternalId__c",
      "fieldsf$label":"CGCloud__ExternalId__c"
   },
   {
      "fieldsf":"CGCloud__Child_Product__r.Name",
      "fieldsf$label":"CGCloud__Child_Product__r.Name",
      "name":"componentName"
   }
]
```

