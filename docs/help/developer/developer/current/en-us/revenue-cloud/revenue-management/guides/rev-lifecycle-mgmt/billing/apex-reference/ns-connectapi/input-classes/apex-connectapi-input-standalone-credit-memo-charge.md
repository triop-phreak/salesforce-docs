---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 961ee8cc5ce248c3588661e6143b7ecdbab8c8154e6bf4dd21c1d08949a262cd
title: ConnectApi.StandaloneCreditMemoChargeInputRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-standalone-credit-memo-charge.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-standalone-credit-memo-charge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebafccd83c590d98c053909527407f196be1514f44ffe71de15a5ee1e8ae79b1
products:
  - Revenue Cloud
---

# ConnectApi.StandaloneCreditMemoChargeInputRequest

Input representation of the details of the charge lines of a credit memo.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`addresses`|[Credit Memo Addresses Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-credit-memo-addresses.md)|Details of the billing and shipping addresses.|Optional|62.0|
|`chargeAmount`|Double|Charge amount for the credit memo.|Required|62.0|
|`description`|String|Description of the created credit memo charge line.|Optional|62.0|
|`endDate`|String|End date of the credit memo charge line.|Optional|62.0|
|`isTaxOnlyCredit`|Boolean|Indicates whether the credit is for tax only (`true`) or not (`false`).|Optional|62.0|
|`productId`|String|ID of the product record that the credit memo is issued on.|Optional|62.0|
|`productName`|String|Name of the product that the credit memo is issued on.|Optional|62.0|
|`startDate`|String|Start date of the credit memo charge line.|Optional|62.0|
|`taxEffectiveDate`|String|Date from when the tax is applicable.|Optional|62.0|
|`taxes`|List[ConnectApi.StandaloneCreditMemoTaxInputRequest](https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-standalone-credit-memo-tax.md)|List of credit memo tax lines.|Optional|62.0|
|`taxStrategy`|`ConnectApi.StandaloneTaxStrategyEnum`|Tax strategy to be applied to this credit memo charge line, child treatment lines, and tax lines. You can override the tax strategy at the individual credit memo lines or tax lines level.|Optional|62.0|
|`treatmentId`|String|ID of the tax treatment record that’s used to calculate tax.|Optional|62.0|

taxStrategy values:

-   `Ignore`—Specifies that the creation of tax lines must be ignored.
-   `Manual Override`—Specifies that the provided tax values must be considered for taxes.
-   `Calculate`—Specifies that tax must be calculated by using the API.

