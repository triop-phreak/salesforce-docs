---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d086e077e1e1442fcb29a6ae36f519160cc33a055ae9878c923a24d814bf8b76
title: Tax Filing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-tax-filing.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-tax-filing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8b4598f77bb3e24fb0e09db11d53f871528384583063c18b7a44cd71bf0528f
products:
  - Public Sector
---

# Tax Filing

A tax filing with its participants and line items.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`address`|[Tax Activity Section](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-tax-activity-section.md)|Section object, returned when this sub-view is expanded. Taxpayer address for this filing.|Big, 68.0|68.0|
|`adjustedGrossIncomeAmt`|Double|Adjusted gross income (AGI).|Big, 68.0|68.0|
|`confirmationNumber`|String|Confirmation number from tax authority.|Big, 68.0|68.0|
|`filingDate`|Date|Date filing was submitted (YYYY-MM-DD).|Big, 68.0|68.0|
|`filingStatus`|String|Filing status (for example, Married_Filing_Jointly, Single, Head_of_Household).|Big, 68.0|68.0|
|`formType`|String|Form type (e.g., 1040, 1040-SR).|Big, 68.0|68.0|
|`grossIncomeAmt`|Double|Total gross income.|Big, 68.0|68.0|
|`id`|String|Unique identifier for this filing.|Big, 68.0|68.0|
|`isAmended`|Boolean|Whether this filing is an amended return.|Big, 68.0|68.0|
|`lastModifiedDateTime`|Date|Timestamp when this filing was last modified (ISO 8601).|Big, 68.0|68.0|
|`lineItems`|TaxFilingLineItemSubViewRepresentation|Section object, returned when this sub-view is expanded. Income, deductions, credits as filed.|Big, 68.0|68.0|
|`owedAmt`|Double|Amount owed (positive if taxpayer owes).|Big, 68.0|68.0|
|`participants`|TaxFilingLinteItemSubViewRepresentation|Section object, returned when this sub-view is expanded. Primary filer, spouse, and dependents.|Big, 68.0|68.0|
|`paymentWithholdingAmt`|Double|Total payments and withholdings.|Big, 68.0|68.0|
|`refundAmt`|Double|Refund amount (positive if refund due).|Big, 68.0|68.0|
|`status`|String|Filing status (e.g., Submitted, Accepted, Assessed).|Big, 68.0|68.0|
|`taxableIncomeAmt`|Double|Taxable income after deductions.|Big, 68.0|68.0|
|`totalCreditAmt`|Double|Total tax credits.|Big, 68.0|68.0|
|`totalDeductionAmt`|Double|Total deductions (standard or itemized).|Big, 68.0|68.0|
|`totalTaxAfterCreditAmt`|Double|Total tax after credits applied.|Big, 68.0|68.0|

