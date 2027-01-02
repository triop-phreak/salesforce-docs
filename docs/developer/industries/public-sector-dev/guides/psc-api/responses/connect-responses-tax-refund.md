---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2e7e171202f8475925b92d7317a40ca51d7a2407a07a417c66d8e217027ea4e
title: Tax Refund
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-tax-refund.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-tax-refund.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aab3f64b2df1bd0d930dcab2c1f867cdafc7163c0fbdcebef3515a4abd05f93a
products:
  - Public Sector
---

# Tax Refund

A tax refund disbursement record.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`bankAccountNumber`|String|The bank account number used for payment.|Big, 68.0|68.0|
|`bankName`|String|Name of bank associated with the bank account.|Big, 68.0|68.0|
|`cardBrandName`|String|Card brand name (e.g. Visa, MasterCard, American Express).|Big, 68.0|68.0|
|`disbursementDate`|Date|Refund disbursement date (YYYY-MM-DD).|Big, 68.0|68.0|
|`expiryDayOfMonth`|Double|The day of the month (1–31) on which the payment instrument expires.|Big, 68.0|68.0|
|`expiryMonth`|String|Expire month if payment method is credit card.|Big, 68.0|68.0|
|`expiryYear`|String|Expire year if payment method is credit card.|Big, 68.0|68.0|
|`failureReasonText`|String|Reason for refund failure, when applicable.|Big, 68.0|68.0|
|`filingId`|String|Identifier of the tax filing this refund relates to.|Big, 68.0|68.0|
|`id`|String|Unique identifier for this refund record.|Big, 68.0|68.0|
|`instrumentNumber`|String|Masked instrument number (for example, \*\*\*\*7891).|Big, 68.0|68.0|
|`instrumentType`|String|Payment instrument type (Payroll, EFT_ACH, Check, Direct_Deposit, etc.).|Big, 68.0|68.0|
|`issueDate`|Date|Issue date on the instrument (YYYY-MM-DD).|Big, 68.0|68.0|
|`issuingEntity`|String|Entity that issued the instrument (e.g. Wells Fargo).|Big, 68.0|68.0|
|`last4Text`|String|Last 4 digits of payment method.|Big, 68.0|68.0|
|`netAmt`|Double|Net refund amount disbursed to the taxpayer.|Big, 68.0|68.0|
|`paymentIdentifier`|String|Refund payment identifier / reference number.|Big, 68.0|68.0|
|`paymentInstrumentId`|String|Identifier of the payment instrument the refund was disbursed to.|Big, 68.0|68.0|
|`reasonCode`|String|Structured reason code for the refund.|Big, 68.0|68.0|
|`reasonText`|String|Human-readable refund reason.|Big, 68.0|68.0|
|`status`|String|Refund status (e.g., Disbursed, Returned, Stale Dated, Cancelled).|Big, 68.0|68.0|

