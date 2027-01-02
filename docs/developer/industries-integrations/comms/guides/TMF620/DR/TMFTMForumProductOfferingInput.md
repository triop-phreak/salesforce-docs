---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95b3f547020c7c468939a86f7315694805cabb4a4c0aa815d2d2da1c4247c314
title: TMFTMForumProductOfferingInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620/DR/TMFTMForumProductOfferingInput.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumProductOfferingInput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 045a61775998bd48fb2e1a57d9266e60ad9e70b1901c376f0b75deeefec9b21e
products:
  - Communications
---
# TMFTMForumProductOfferingInput

This Data Mapper is used in the [TMFTMForumCreateProductOffering](https://developer.salesforce.com/docs/industries/communications/IP/TMFTMForumCreateProductOffering.md) IP.

## Input JSON

```@json
{
"prodSpecCharValueUse": [
{
"@baseType": "",
"@type": "ProductSpecificationCharacteristic",
"configurable": true,
"description": "The total Number of Ports for this product",
"isUnique": true,
"maxCardinality": 1,
"minCardinality": 1,
"name": "Number of Ports",
"productSpecCharacteristicValue": [
{
"isDefault": true,
"validFor": {
"endDateTime": "2022-11-24T00:00:00Z",
"startDateTime": "2020-09-23T00:00:00Z"
},
"value": 8,
"valueType": "number"
}
],
"validFor": {
"startDateTime": "2020-09-23T16:42:23.0Z"
},
"valueType": "number"
}
]
}
```

## Output JSON

```@json
{
"priceListEntries": [
{
"vlocity_cmt__PricingElementId__r": {
"vlocity_cmt__PricingVariableId__r": {
"vlocity_cmt__ChargeType__c": "One-time"
},
"vlocity_cmt__Amount__c": "0"
}
}
],
"attributeAssignments": [
{
"attributes": [
{
"valueType": "number",
"value": 8,
"isDefault": true,
"vlocity_cmt__EffectiveUntilDate__c": 1669248000000,
"vlocity_cmt__EffectiveFromDate__c": 1600819200000
}
],
"Name": "Number of Ports",
"vlocity_cmt__ValueType__c": "number",
"vlocity_cmt__IsConfigurable__c": true,
"vlocity_cmt__Description__c": "The total Number of Ports for this product",
"vlocity_cmt__EffectiveFromDate__c": 1600879343000
}
],
"vlocity_cmt__SpecificationType__c": "Offer",
"vlocity_cmt__SpecificationSubType__c": "Simple"
}
```
