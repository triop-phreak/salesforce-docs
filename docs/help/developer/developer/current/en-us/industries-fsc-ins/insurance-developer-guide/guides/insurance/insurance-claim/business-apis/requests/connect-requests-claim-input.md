---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d1862a95628a6b8037d50d5959a13da412dbb82f7972d9227c82ab9f0b8bf43
title: Claim Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/requests/connect-requests-claim-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-claim-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84ca83d723e498b6b4b8d1c6c51f898555af4cde6ebd573b2fcef96ff907e282
products:
  - Insurance
---

# Claim Input

Input representation for creating or updating a claim.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`accountId`|String|ID of the account that's associated with the claim.|Optional|65.0|
|`additionalFields`|Object|Additional standard or custom fields that are used to create or update insurance claim.|Optional|65.0|
|`attributes`|[Claim Attribute Input[]](connect-requests-claim-attribute-input.md)|Attributes of the claim product.|Optional|65.0|
|`claimLossDate`|String|Date when the loss occurred.<br/>This parameter doesn't accept time of incident. To specify both the date and time of loss, use the `lossDate` parameter.|Optional|66.0|
|`claimReason`|String|Reason for the claim.|Optional|65.0|
|`claimReasonType`|String|Category that the claim reason belongs to.|Optional|65.0|
|`claimType`|String|Type of claim.|Optional|65.0|
|`expenseReserve​AdjustmentReason`|String|Reason for the expense reserve adjustment.|Optional|68.0|
|`expenseReserve​Amount`|Double|Amount that's reserved to cover potential expenses while handling the claim, such as administrative or legal costs.|Optional|68.0|
|`insurance​PolicyId`|String|ID of the insurance policy on which the claim is raised.|Optional|65.0|
|`items`|[Claim Item Input[]](connect-requests-claim-item-input.md)|Details of the items that are associated with the claim.|Optional|65.0|
|`lossDate`|Date|Date and time when the loss occurred.<br/>You must specify both the date and time of the incident; otherwise, the API returns an error. To specify only the date of loss, use the `claimLossDate` parameter.|Optional|65.0|
|`lossReserve​AdjustmentReason`|String|Reason for the loss reserve adjustment.|Optional|68.0|
|`lossReserveAmount`|Double|Amount that's reserved to cover a potential payment for a loss.|Optional|68.0|
|`lossType`|String|Type of the loss for which the claim is initiated.|Optional|65.0|
|`name`|String|Name of the claim.|Optional|65.0|
|`options`|[Claim Options Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-claim-options-input.md)|Options for creating or updating a claim.|Optional|65.0|
|`participants`|[Claim Participant Input[]](connect-requests-claim-participant-input.md)|Claim participants that are associated with the claim.|Optional|65.0|
|`productCode`|String|Product code of the claim product.|Required to create a claim|65.0|

