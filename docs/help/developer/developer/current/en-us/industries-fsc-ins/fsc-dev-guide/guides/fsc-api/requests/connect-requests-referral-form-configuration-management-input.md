---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a757947661a7181a37f273138308245ea9aa8630b908afc0441c1dd696f42cd9
title: Referral Form Configuration Management Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-referral-form-configuration-management-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-form-configuration-management-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8598843b80b484cd3032b872a583f7dbc6665266edad2e2fb11153776236b0f5
products:
  - Financial Services
---

# Referral Form Configuration Management Input

Input representation of the top-level details for the referral form configuration record that you want to create or update, such as its display name, developer name, base entity, and activation status.

## JSON Example


```nolang
{
  "id": null,
  "name": "New Client Onboarding Referral",
  "developerName": "New_Client_Onboarding_Referral",
  "description": "Referral intake form for onboarding new clients.",
  "baseEntity": "Referral",
  "contextDefinitionId": "0jY0x0000000001EAA",
  "isActive": true,
  "shouldShowNavigationSteps": true,
  "shouldShowSummaryStep": true
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`baseEntity`|String|API name of the object that the referral form configuration record is associated with, such as `Referral`.|Optional|67.0|
|`contextDefinitionId`|String|ID of the Context Definition that drives runtime data collection and routing for referrals created from this form.|Optional|67.0|
|`description`|String|Description that explains the purpose or scope of the referral form. The maximum supported length is 255 characters.|Optional|67.0|
|`developerName`|String|API name of the referral form configuration record.|Optional|67.0|
|`id`|String|ID of the referral form configuration record.|Required to update the referral form configuration record|67.0|
|`isActive`|Boolean|Indicates whether the referral form configuration record is active and available for use (`true`) or not (`false`).|Optional|67.0|
|`name`|String|Display name of the referral form configuration record.|Optional|67.0|
|`shouldShow​NavigationSteps`|Boolean|Indicates whether to show the step navigation at runtime (`true`) or hide it (`false`).|Optional|67.0|
|`shouldShow​SummaryStep`|Boolean|Indicates whether to show the summary step at the end of the referral intake step (`true`) or hide it (`false`).|Optional|67.0|

