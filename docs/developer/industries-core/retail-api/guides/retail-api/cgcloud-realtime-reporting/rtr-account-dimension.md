---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0488b353184ba9e03e804905bd559351886a97f624ad2a49f3d246fbe8fd308e
title: Account Dimension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-account-dimension.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-account-dimension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdc3603879519f6567389f29990dc69dddd794ef7d12464659c7be0380517ea7
products:
  - Consumer Goods
---

# Account Dimension

The account dimension for integration export must be configured for each sales org on which CSV exports is executed.

The integration export fetches content of the account dimension from the Salesforce object—[Account](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_objects_account.htm). After creation of _RTR Report Configuration"_ records, provide the following information and a meta JSON:

|Attribute|Description|
|---------|-----------|
|Information Internal Name|A unique internal name of the account.|
|Configuration Usage|Integration Account Dimension|
|Configuration of sales org|The sales organization to which the account belongs.|

## Account dimension meta JSON example


```nolang
[
   {
      "name":"name",
      "fieldsf":"Name",
      "fieldsf$label":"Name"
   },
   {
      "name":"externalid",
      "fieldsf":"CGCloud__ExternalId__c",
      "fieldsf$label":"CGCloud__ExternalId__c"
   },
   {
      "name":"accountnumber",
      "fieldsf":"CGCloud__Account_Number__c",
      "fieldsf$label":"CGCloud__Account_Number__c"
   }
]
```

