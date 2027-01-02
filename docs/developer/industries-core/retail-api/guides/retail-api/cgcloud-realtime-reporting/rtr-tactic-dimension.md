---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8a0fc48a711b1439564a06e81a256e524870899db272044b2658d8cc787c419
title: Tactic Dimension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-tactic-dimension.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-tactic-dimension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5a2697e5a40cc92112fe06f7a1c56cd28357110f8a0bd40162cee19e0d5895e
products:
  - Consumer Goods
---

# Tactic Dimension

You must configure the tactic dimension for integration exports for each sales org on which CSV exports is executed.

The integration export fetches content of the tactic dimension from the Salesforce object—[CGCloud__Tactic__c](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_objects_cgcloud__tactic__c.htm). After creation of _RTR Report Configuration"_ records, provide the following information and a meta JSON:

|Attribute|Description|
|---------|-----------|
|Information Internal Name|A unique internal name of the tactic.|
|Configuration Usage|Integration Tactic Dimension|
|Configuration of sales org|The sales organization to which the tactic belongs.|

## Tactic dimension meta JSON example


```nolang
[
   {
      "name":"name",
      "fieldsf":"Name",
      "fieldsf$label":"Name"
   },
   {
      "name":"compensationmodel",
      "fieldsf":"CGCloud__Compensation_Model__c",
      "fieldsf$label":"CGCloud__Compensation_Model__c"
   },
   {
      "name":"amount",
      "fieldsf":"CGCloud__Amount__c",
      "fieldsf$label":"CGCloud__Amount__c"
   },
   {
      "name":"lifttype",
      "fieldsf":"CGCloud__Lift_Type__c",
      "fieldsf$label":"CGCloud__Lift_Type__c"
   },
   {
      "name":"liftvalue",
      "fieldsf":"CGCloud__Lift_Value__c",
      "fieldsf$label":"CGCloud__Lift_Value__c"
   }
]
```

