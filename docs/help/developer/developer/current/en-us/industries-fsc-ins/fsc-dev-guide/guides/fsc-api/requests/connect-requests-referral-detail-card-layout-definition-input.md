---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc47c8675409f66fec0f24bf744952d731ea3978ae94c581b43a1d277f0f5131
title: Referral Detail Card Layout Definition Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-referral-detail-card-layout-definition-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-detail-card-layout-definition-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4965f25a3a552359abd9e56e295d8ca64ae6a98288acdcf38d4ce9997fcc2476
products:
  - Financial Services
---

# Referral Detail Card Layout Definition Input

Input representation of a referral card layout definition, including the name, API name, description, and active state.

## JSON Example


```nolang
{
  "name": "Standard Referral Detail",
  "developerName": "Standard_Referral_Detail",
  "description": "Default cards for the referral record page",
  "isActive": true
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`layoutId`|String|ID of the card layout. Omit or set to `null` to create a layout. Specify an existing ID to update the layout.|Optional|68.0|
|`name`|String|Display name of the card layout.|Required|68.0|
|`developerName`|String|API name of the card layout. The name must begin with a letter, contain only letters, digits, and underscores, and must not have leading, trailing, or consecutive underscores. Maximum length is 30 characters. Required when you create a layout. This value can't be changed after the layout is created.|Required|68.0|
|`description`|String|Description of the card layout. The maximum length is 255 characters.|Optional|68.0|
|`isActive`|Boolean|Indicates whether the card layout is active (`true`) or inactive (`false`).|Required|68.0|
