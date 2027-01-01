---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1fac9462fc9a4bdf54888151fe47531d04661aa8ab0ebfd1d1a7de86984887b
title: Claim Validation Element in Expression Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_business_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_business_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d4a52ac7a713e5672f4dbb7b6e40ea0ad0acc8018e2ff628b8ee02416addceb
description: Add the Claim Validation business element to an expression set to validate a warranty claim against the business rules in the expression set. The business element uses the ID of a claim record to process the claim and specifies if the claim is approved. If the claim isn’t approved, the business element specifies the products that aren’t covered under a warranty. Use the element with other meaningful elements in the expression set to build a comprehensive warranty claim adjudication process.
products:
  - Manufacturing
release: "264"
---
# Claim Validation Element in Expression Sets

Add the Claim Validation business element to an expression set to validate a warranty claim against the business rules in the expression set. The business element uses the ID of a claim record to process the claim and specifies if the claim is approved. If the claim isn’t approved, the business element specifies the products that aren’t covered under a warranty. Use the element with other meaningful elements in the expression set to build a comprehensive warranty claim adjudication process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Review the parameters in the element and the data type of the variables to be used for each parameter.

   
| Parameter Name | Type | Description | Data Type of Variable |
| --- | --- | --- | --- |
| ClaimId | Input | Uses the ID of the Claim record to be validated. | Text |
| IsClaimApproved | Output | Returns a boolean value specifying if the claim was approved (true) or not (false). | Boolean |
| ProductsWithoutWarranty | Output | Returns a string with comma-separated names of the products that aren’t covered by an associated warranty term. | Text |

![The Claim Validation business element in an expression set.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/claim_validation_business_element.png)