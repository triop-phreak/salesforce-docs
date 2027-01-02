---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b56a610f67b777c0f946a82943bab8443cea12e57d5e88044f1ab2f6be60fd45
title: Tax Payment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-tax-payment.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-tax-payment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48916e49fc4ebeca308261bf6cde702a09b66b9ea15a2c9753bf01bd2e7613af
products:
  - Public Sector
---

# Tax Payment

A tax payment record (withholding, estimated payment, or balance-due payment).

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`amt`|Double|Payment amount.|Big, 68.0|68.0|
|`bankAccountNumber`|String|The bank account number used for payment.|Big, 68.0|68.0|
|`bankName`|String|Name of bank associated with the bank account.|Big, 68.0|68.0|
|`cardBrandName`|String|Card brand name (e.g. Visa, MasterCard, American Express).|Big, 68.0|68.0|
|`expiryDayOfMonth`|Double|The day of the month (1–31) on which the payment instrument expires.|Big, 68.0|68.0|
|`expiryMonth`|String|Expire month if payment method is credit card.|Big, 68.0|68.0|
|`expiryYear`|String|Expire year if payment method is credit card.|Big, 68.0|68.0|
|`id`|String|Stable unique record identifier (DMO record id).|Big, 68.0|68.0|
|`instrumentNumber`|String|Masked instrument number (for example, \*\*\*\*7891).|Big, 68.0|68.0|
|`instrumentType`|String|Payment instrument type (Payroll, EFT_ACH, Check, Direct_Deposit, etc.).|Big, 68.0|68.0|
|`issueDate`|Date|Issue date on the instrument (YYYY-MM-DD).|Big, 68.0|68.0|
|`issuingEntity`|String|Entity that issued the instrument (e.g. Wells Fargo).|Big, 68.0|68.0|
|`last4Text`|String|Last 4 digits of payment method.|Big, 68.0|68.0|
|`paymentDate`|Date|Payment date (YYYY-MM-DD).|Big, 68.0|68.0|
|`paymentIdentifier`|String|Payment identifier or confirmation number.|Big, 68.0|68.0|
|`paymentReason`|String|Reason/type (Withholding, Estimated_Q1, Estimated_Q2, Balance_Due, etc.).|Big, 68.0|68.0|
|`source`|String|Payment source (Employer, Taxpayer, Authority).|Big, 68.0|68.0|
|`status`|String|Payment status (Pending, Completed, Failed, etc.).|Big, 68.0|68.0|

