---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1f4f767f64031cb5377f34664568be1564d26845344048f1b792c4cfadc12ce
title: Review the Claim Validation Business Element in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_adjudicationreview_the_claim_validation_business_element_in_automotive_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_adjudicationreview_the_claim_validation_business_element_in_automotive_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62d84772a0c7d6e7e5301e3d89d5e12e6403adaa3e3f9af23c22c2962f1ef359
description: Use the Claim Validation element along with other elements in an expression set to build a comprehensive set of business rules that validate claims. The Claim Validation element uses the ID of a claim record to process the claim and specifies if the claim is approved. If the claim isn’t approved, the business element lists the products that aren’t covered under a warranty.
products:
  - Automotive
release: "264"
---
# Review the Claim Validation Business Element in Automotive Cloud

Use the Claim Validation element along with other elements in an expression set to build a comprehensive set of business rules that validate claims. The Claim Validation element uses the ID of a claim record to process the claim and specifies if the claim is approved. If the claim isn’t approved, the business element lists the products that aren’t covered under a warranty.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Review the parameters in the element and the data type of the variables to be used for each parameter.

   
| Parameter Name | Type | Description | Data Type of Variable |
| --- | --- | --- | --- |
| ClaimId | Input | Uses the ID of the Claim record to be validated. | Text |
| IsClaimApproved | Output | Returns a boolean value specifying if the claim was approved (true) or not (false). | Boolean |
| ProductsWithoutWarranty | Output | Returns a string with comma-separated names of the products that aren’t covered by an associated warranty term. | Text |