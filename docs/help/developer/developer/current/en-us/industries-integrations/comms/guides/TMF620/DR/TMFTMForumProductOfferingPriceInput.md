---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91d85d115a4083185754d8913b3434a1281f6010690f5382ecfc4e2aa3175621
title: TMFTMForumProductOfferingPriceInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620/DR/TMFTMForumProductOfferingPriceInput.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumProductOfferingPriceInput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebeea7213da77f9d7898a3400cbbbd7e30998f4fcae5e7bc18b228f4f841e979
products:
  - Communications
---
# TMFTMForumProductOfferingPriceInput

This Data Mapper is used in the [TMFTMForumCreateProductOfferingPrice](https://developer.salesforce.com/docs/industries/communications/IP/TMFTMForumCreateProductOfferingPrice.md) IP.

## Input JSON

```@json
{
"description": "This pricing describes the recurring charge for a firewall service that can be deployed in business customer premise.",
"name": "Recurring Charge for Business Firewall",
"price": {
"unit": "USD",
"value": 50
},
"priceType": "recurring",
"productOfferingTerm": [
{
"description": "This product offering term is for new client at fix duration of less than a year",
"duration": {
"amount": 12,
"units": "Month"
},
"name": "Airtel promotion",
"validFor": {
"endDateTime": "2021-09-23T00:00:00Z",
"startDateTime": "2020-09-23T00:00:00Z"
}
}
],
"recurringChargePeriodType": "monthly",
"validFor": {
"endDateTime": "2021-09-22T00:00:00Z",
"startDateTime": "2020-09-22T00:00:00Z"
}
}
```

## Output JSON

```@json
{
"priceListEntries": [
{
"vlocity_cmt__PricingElementId__r": {
"vlocity_cmt__PricingVariableId__r": {
"vlocity_cmt__RecurringFrequency__c": "monthly",
"vlocity_cmt__ChargeType__c": "recurring"
},
"vlocity_cmt__PerUsageMeasurementId__r": {
"Name": "USD"
},
"vlocity_cmt__CurrencyCode__c": "USD",
"vlocity_cmt__Amount__c": 50
}
}
],
"productOfferingTerm": [
{
"Name": "Airtel promotion",
"vlocity_cmt__Description__c": "This product offering term is for new client at fix duration of less than a year",
"vlocity_cmt__EffectiveStartDate__c": 1600819200000,
"vlocity_cmt__EffectiveEndDate__c": 1632355200000,
"vlocity_cmt__TotalDuration__c": 12,
"vlocity_cmt__TotalDurationUoM__c": "Month"
}
],
"Name": "Recurring Charge for Business Firewall",
"vlocity_cmt__DisplayText__c": "This pricing describes the recurring charge for a firewall service that can be deployed in business customer premise.",
"vlocity_cmt__EffectiveUntilDate__c": 1632268800000,
"vlocity_cmt__EffectiveFromDate__c": 1600732800000
}
```
