---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f93b075084433a85b786e81d98c3bca5e2b3ef42d749258933e755c8d2fadde3
title: Link Program Member Partner Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/requests/connect-requests-link-program-member-partner-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-requests-link-program-member-partner-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 352ce64b361ab5b9e47ed4ab219140f13ddbaf6a1e41353f5b79876f131b0227
products:
  - Loyalty Management
---

# Link Program Member Partner Input

Input details to link a program member and partner.

## JSON example


```nolang
{
  "externalId": "U10001",
  "additionalAttributes": {
    "Card_Type__c": "Green Card"
  }

```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​Attributes`|Object|Attributes of the member that must be saved in the linkage record.|Optional|66.0|
|`externalId`|String|External ID of the loyalty program member associated with the partner.|Optional|66.0|

