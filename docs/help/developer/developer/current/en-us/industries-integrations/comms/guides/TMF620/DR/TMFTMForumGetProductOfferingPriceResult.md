---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa1432dbb81f13b56e8b11ab1aa158b56ddb9579d13af2cd52c6633c8ee9dc52
title: TMFTMForumGetProductOfferingPriceResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620/DR/TMFTMForumGetProductOfferingPriceResult.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumGetProductOfferingPriceResult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 144a3dc49b6ff28ef2a414fd020922a9c8da9a18b18b3202cc9b98eedc0000d4
products:
  - Communications
---
# TMFTMForumGetProductOfferingPriceResult

This Data Mapper is used in the [TMFTMForumProductOfferingPrice](https://developer.salesforce.com/docs/industries/communications/IP/TMFTMForumProductOfferingPrice.md) IP.

## Input JSON

```@json
{
"requestUrl": "/services/apexrest/vlocity_cmt/tmforum/productopenapi/v1/",
"promotions": [
{
"attributes": {
"type": "vlocity_cmt__Promotion__c",
"url": "/services/data/v56.0/sobjects/vlocity_cmt__Promotion__c/a3T5e000000IHAzEAO"
},
"Name": "12 Month",
"vlocity_cmt__Description__c": "12 month contract",
"vlocity_cmt__EffectiveStartDate__c": "2020-09-22T16:42:23.000+0000",
"vlocity_cmt__EffectiveEndDate__c": "2023-09-22T00:00:00.000+0000",
"vlocity_cmt__DurationTimePlanId__c": "a3g5e000000ZPuRAAW",
"Id": "a3T5e000000IHAzEAO",
"vlocity_cmt__DurationTimePlanId__r": {
"attributes": {
"type": "vlocity_cmt__TimePlan__c",
"url": "/services/data/v56.0/sobjects/vlocity_cmt__TimePlan__c/a3g5e000000ZPuRAAW"
},
"vlocity_cmt__TotalDuration__c": 12,
"vlocity_cmt__TotalDurationUoM__c": "Month",
"Id": "a3g5e000000ZPuRAAW"
}
}
],
"pricingElement": {
"attributes": {
"type": "vlocity_cmt__PricingElement__c",
"url": "/services/data/v56.0/sobjects/vlocity_cmt__PricingElement__c/a3F5e000000G2JsEAK"
},
"vlocity_cmt__Amount__c": 50,
"vlocity_cmt__CurrencyCode__c": "USD",
"vlocity_cmt__PricingVariableId__c": "a3J5e000000duVmEAI",
"Id": "a3F5e000000G2JsEAK",
"vlocity_cmt__PricingVariableId__r": {
"attributes": {
"type": "vlocity_cmt__PricingVariable__c",
"url": "/services/data/v56.0/sobjects/vlocity_cmt__PricingVariable__c/a3J5e000000duVmEAI"
},
"vlocity_cmt__RecurringFrequency__c": "Monthly",
"vlocity_cmt__ChargeType__c": "Recurring",
"Id": "a3J5e000000duVmEAI"
}
},
"priceListEntry": {
"attributes": {
"type": "vlocity_cmt__PriceListEntry__c",
"url": "/services/data/v56.0/sobjects/vlocity_cmt__PriceListEntry__c/a3C5e000000KmqbEAC"
},
"Id": "a3C5e000000KmqbEAC",
"IsDeleted": false,
"Name": "proo12",
"CreatedDate": "2022-12-09T07:09:44.000+0000",
"CreatedById": "0055e000001m0OCAAY",
"LastModifiedDate": "2022-12-09T07:09:44.000+0000",
"LastModifiedById": "0055e000001m0OCAAY",
"SystemModstamp": "2022-12-09T07:09:44.000+0000",
"LastViewedDate": "2022-12-09T07:09:44.000+0000",
"LastReferencedDate": "2022-12-09T07:09:44.000+0000",
"vlocity_cmt__PriceListId__c": "a3D5e000000LZJUEA4",
"vlocity_cmt__DisplayText__c": "This pricing describes the recurring charge for a firewall service that can be deployed in business customer premise.",
"vlocity_cmt__EffectiveFromDate__c": "2020-09-22T00:00:00.000+0000",
"vlocity_cmt__EffectiveUntilDate__c": "2023-09-22T00:00:00.000+0000",
"vlocity_cmt__GlobalKey__c": "2f25759f-25bf-d387-580a-56bc1053acbf",
"vlocity_cmt__IsActive__c": true,
"vlocity_cmt__IsBasePrice__c": false,
"vlocity_cmt__IsOverride__c": false,
"vlocity_cmt__IsVirtualPrice__c": false,
"vlocity_cmt__PriceListName__c": "B2C",
"vlocity_cmt__PricingElementAmount__c": 50,
"vlocity_cmt__PricingElementGlobalKey__c": "168ac661-e493-7f07-35d6-ceee5a188e14",
"vlocity_cmt__PricingElementId__c": "a3F5e000000G2JsEAK",
"vlocity_cmt__PromotionId__c": "a3T5e000000IHAzEAO"
},
"apiVersion": "v48.0"
}
```

## Output JSON

```@json
{
"productOfferingTerm": [
{
"href": "/services/data/v56.0/sobjects/vlocity_cmt__Promotion__c/a3T5e000000IHAzEAO",
"@type": "ProductOfferingTerm",
"validFor": {
"startDateTime": "2020-09-22T16:42:23.000+0000",
"endDateTime": "2023-09-22T00:00:00.000+0000"
},
"duration": {
"units": "Month",
"amount": 12
},
"description": "12 month contract",
"name": "12 Month"
}
],
"lifecycleStatus": "true",
"validFor": {
"endDateTime": "2023-09-22T00:00:00.000+0000",
"startDateTime": "2020-09-22T00:00:00.000+0000"
},
"lastUpdate": "2022-12-09T07:09:44.000+0000",
"href": "/services/apexrest/vlocity_cmt/tmforum/productopenapi/v1/priceListEntry/a3C5e000000KmqbEAC",
"name": "proo12",
"description": "This pricing describes the recurring charge for a firewall service that can be deployed in business customer premise.",
"id": "2f25759f-25bf-d387-580a-56bc1053acbf",
"price": {
"unit": "USD",
"value": 50
},
"priceType": "Recurring",
"recurringChargePeriodType": "Monthly"
}
```
