---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc2df12fe3b71bd7c25e8496e3884e07f1243bf1bd3fee086b72dc19ccb951e2
title: Tax Filing Line Item Assessment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-tax-filing-line-item-assessment.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-tax-filing-line-item-assessment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d3eba26e13bfa8f731c7160c22e5aecdd93ed1763b7f73f4fccb06526f5beb5
products:
  - Public Sector
---

# Tax Filing Line Item Assessment

A line-item-level assessment (authority adjustment) belonging to a filing assessment.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`adjustmentCode`|String|Structured adjustment reason code (for example, MATH_ERROR, UNREPORTED_INCOME, DEDUCTION_DISALLOWED).|Big, 68.0|68.0|
|`adjustmentReason`|String|Free-text reason for this line-level change.|Big, 68.0|68.0|
|`amt`|Double|Amount for this line item assessed by the authority.|Big, 68.0|68.0|
|`assessmentId`|String|Identifier of the filing assessment this line item belongs to.|Big, 68.0|68.0|
|`category`|String|Line item category (Income, Deduction, Credit, Tax, Adjustment, Exemption, Withholding, Estimated Payment, Penalty, Other).|Big, 68.0|68.0|
|`description`|String|Line item description (for example, "W-2 wages from Tech Industries").|Big, 68.0|68.0|
|`formType`|String|Form or schedule this line appears on (e.g., Form 1040, Schedule A, Form 1099-INT).|Big, 68.0|68.0|
|`id`|String|Unique identifier for this line-level assessment record.|Big, 68.0|68.0|
|`lineItemId`|String|Identifier of the original filed line item being reassessed; null if the authority added a line not on the original return.|Big, 68.0|68.0|
|`lineReference`|String|Form-line reference for audit purposes (for example, 1040_Line_1a, Schedule_A_Line_8a).|Big, 68.0|68.0|
|`parentLineItemId`|String|Identifier of the parent line item in a rollup hierarchy; null for top-level line items.|Big, 68.0|68.0|
|`subCategory`|String|Second-level classification specific to the filing's jurisdiction (for example, Employment, Interest, Section 80C).|Big, 68.0|68.0|

