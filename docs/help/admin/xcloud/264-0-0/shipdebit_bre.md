---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec53cbffb6f178ed41661e90c5336372a1ced9c35d197478a2c7496f39fef87e
title: Validate and Calculate Rebate Claim and Claim Aggregate
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shipdebit_bre.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_bre.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18db49a5d539dd8b42d674bfa451901f4000dc54f64a1596d672c3bc5a7c9e5f
description: The Validate and Calculate Rebate Claim and Claim Aggregate expression set performs a series of validation checks on ship and debit claims, including verifying claim quantities, sales prices, member eligibility, and other key details.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Validate and Calculate Rebate Claim and Claim Aggregate

The Validate and Calculate Rebate Claim and Claim Aggregate expression set performs a series of validation checks on ship and debit claims, including verifying claim quantities, sales prices, member eligibility, and other key details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Ship and Debit Process Management enabled</td></tr></tbody></table>

Here are the high-level steps in the expression set template.

![The Validate and Calculate Rebate Claim and Claim Aggregate expression set template in the Expression Set Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/shipdebit_bre.png)

Here are the high-level steps in the expression set template.

1. Add grace days to the end date of a rebate program.
2. Calculate the proposed total claimed quantity, a value that’s the sum of the quantity in the rebate claim and the total claimed quantity in the rebate member claim aggregate associated with the rebate claim.
3. Check if the quantity and sale price per unit are specified in the rebate claim.
4. Check if the claim date of the rebate claim is within the start and end dates of the rebate program.
5. Check if the proposed total claimed quantity is less than the product quantity of the special pricing term.
6. Check if the sale price per unit in the rebate claim is equal to the sale price per unit in the special pricing term.
7. Check if the participating account in the rebate claim is the same as the account in the rebate program member.
8. Check if any special pricing term benefits are associated with the special pricing term.
    - If a special pricing term benefit is associated with the special pricing term, the expression set takes the Reference Price Per Unit, Discount, and Discount By Percent values from the special pricing term benefit.
    - If a special pricing term benefit isn’t associated with the special pricing term, the expression set takes the Reference Price Per Unit, Discount, and Discount By Percent values from the special pricing term.
9. Check how the discount amount is to be calculated.
    - If a reference price per unit has been specified, the expression set subtracts the reference price per unit from the sales price per unit.
    - If a Discount value is specified and the Discount By Percent is true, then the expression set calculates the discount amount based on the discount percent.
    - If a Discount value is specified and the Discount By Percent is false, then the expression set directly uses the Discount value.
10. Calculate the payout amount of the rebate claim and the total claimed quantity and total claimed amount of the rebate member claim aggregate.
11. Change the processing status of the rebate claim.
    - If the expression set processes the rebate claim successfully, the processing status is changed to System Processed.
    - If the expression set doesn’t meet an eligibility criterion, the processing status of the rebate claim is changed to System Processed. You can view details about the processing status in the Processing Status Message field on the rebate claim record.

Review the input variables in the expression set template.

Input Variables  
| Variable | Description |
| --- | --- |
| PricingTerm\_Quantity | Product Quantity field in the Rebate Partner Special Pricing Term record. |
| PricingTerm\_SalePricePerUnit | Sale Price Per Unit field in the Rebate Partner Special Pricing Term record. |
| PricingTermBenefit\_Discount | Discount field in the Rebate Partner Special Pricing Term Benefit record. |
| PricingTermBenefit\_ReferenceUnitPrice | Reference Price Per Unit field in the Rebate Partner Special Pricing Term Benefit record. |
| PricingTermBenefit\_IsDiscountByPercent | Discount By Percent field in the Rebate Partner Special Pricing Term Benefit record. |
| ProgramMember\_ShipToAccount | Account field in the Rebate Program Member record. |
| Program\_StartDate | Start Date field in the Rebate Program record. |
| Program\_EndDate | End Date field in the Rebate Program record. |
| Program\_GraceDays | Transaction Grace Days field in the Rebate Program record. |
| Claim\_ShipToAccount | Participating Account field in the Rebate Claim record. |
| Claim\_SalePricePerUnit | Sale Price Per Unit field in the Rebate Claim record. |
| Claim\_ClaimDate | Claim Date field in the Rebate Claim record. |
| Claim\_Quantity | Quantity field in the Rebate Claim record. |
| ClaimAggregate\_Amount | Total Claimed Amount field in the Rebate Member Claim Aggregate record. |
| ClaimAggregate\_Quantity | Total Claimed Quantity field in the Rebate Member Claim Aggregate record. |

Review the output variables in the expression set template.

Output Variables  
| Variable | Description |
| --- | --- |
| CalculatedPayoutAmount | Calculated Amount field in the Rebate Claim record. |
| Claim\_Status | Processing Status field in the Rebate Claim record. |
| ClaimAggregate\_Quantity | Total Claimed Quantity field in the Rebate Member Claim Aggregate record. |
| ClaimAggregate\_Amount | Total Claimed Amount field in the Rebate Member Claim Aggregate record. |

#### See Also

- [Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine.htm&type=5&language=en_US)