---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ae78e21f93f9982431686cf7778f72bf659db478eb899a7c0a2919f57f55a75
title: ConnectApi.StandaloneCreditMemoInputRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-standalone-credit-memo.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-standalone-credit-memo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 587607b12951dd07d0eef14b2975db6013725d695d7133dd03ae3312545895da
products:
  - Revenue Cloud
---

# ConnectApi.StandaloneCreditMemoInputRequest

Input representation of the details required to create a standalone credit memo.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`billToContactId`|String|Contact related to the credit memo.|Optional|62.0|
|`billingAccountId`|String|ID of the account that the credit is issued to.|Required|62.0|
|`charges`|List\<[`ConnectApi.StandaloneCreditMemoChargeInputRequest`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-standalone-credit-memo-charge.md)>|Charge lines of the credit memo. Requires at least one charge line.|Required|62.0|
|`currencyIsoCode`|String|ISO code currency of the new credit that’s issued.|Optional|62.0|
|`description`|String|Description for the new credit that’s issued.|Optional|62.0|
|`effectiveDate`|String|Effective date of the credit memo. If the value isn’t specified, then it’s null.|Optional|62.0|
|`externalReference`|String|ID of the external reference for the credit memo.|Optional|62.0|
|`externalReferenceDataSource`|String|Source of the external reference for the credit memo.|Optional|62.0|
|`taxEffectiveDate`|String|Effective date of the credit memo tax. If the value isn’t specified, then it’s null.|Optional|62.0|
|`taxStrategy`|`ConnectApi.StandaloneTaxStrategyEnum`|Specifies how tax lines must be created for the standalone credit memos.|Required|62.0|
|`type`|`ConnectApi.CreditMemoTypeEnum`|Type of credit memo to be created. Valid values are `Posted` and `Draft`. Specify `Draft` as a value in your request to create draft credit memos.|Optional|62.0|

taxStrategy values:

-   `Ignore`—Specifies that the creation of tax lines must be ignored.
-   `Manual Override`—Specifies that the provided tax values must be considered for taxes.
-   `Calculate`—Specifies that tax must be calculated by using the API.

