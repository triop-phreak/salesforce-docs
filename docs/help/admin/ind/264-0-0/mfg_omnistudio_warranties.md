---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 595a38f1dc3712b906dbb96ba8c081c73e42056d6dfaab632d4240856473b4df
title: Preconfigured OmniStudio Components for Warranty Claims Adjudication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_omnistudio_warranties.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_omnistudio_warranties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d829ec78c1bf63d8d6f07c7a9a66416bba6cbf0e0e169e87b40458cf6b291cd9
description: The warranty claims adjudication interface in Manufacturing Cloud is built by using OmniStudio. The interface pulls warranty claim information from multiple sources so that claim adjudicators can determine the approved amounts. The interface uses FlexCards, an Integration Procedure, and Omnistudio Data Mappers.
products:
  - Manufacturing
release: "264"
---
# Preconfigured OmniStudio Components for Warranty Claims Adjudication

The warranty claims adjudication interface in Manufacturing Cloud is built by using OmniStudio. The interface pulls warranty claim information from multiple sources so that claim adjudicators can determine the approved amounts. The interface uses FlexCards, an Integration Procedure, and Omnistudio Data Mappers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## FlexCards

These predefined FlexCards are available in Manufacturing Cloud.

 
| Name | Descriptions |
| --- | --- |
| ClaimItem | Shows the details of a claim item that’s associated with the claim. |
| AssetWarranty | Shows the details of asset warranties that are associated with the claim item’s asset. |
| ClaimCoverage | Shows the details of a claim coverage that is associated with the claim item. |
| ClaimCoveragePaymentDetail | Shows the details of claim coverage payment detail records that are associated with a claim coverage. |

## Integration Procedure

This predefined Integration Procedure is available in Manufacturing Cloud.

 
| Name | Descriptions |
| --- | --- |
| UpdatePaymentDetails | Updates the Claim Coverage Payment Details record. |

## Data Mappers

These predefined Omnistudio data mappers are available in Manufacturing Cloud.

 
| Name | Descriptions |
| --- | --- |
| ClaimItemDetailUpdate | Updates the Claim Coverage Payment Details record. |
| GetAllClaimItemGroupByAsset | Populates information on the ClaimItem, AssetWarranty, ClaimCoverage, and ClaimCoveragePaymentDetails FlexCards. |

#### See Also

- [Manual Adjudication of Warranty Claims](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_adjudicate_manual.htm&release=264.0.0&type=5 "Warranty claim adjudicators can adjudicate warranty claims by examining information on the defective assets, by checking asset warranties and warranty terms, and by tracking their causal parts on the preconfigured Claims record page. The Claims record page pulls relevant information from various sources to give warranty claim adjudicators a view of every aspect of the warranty claim. Warranty claim adjudicators can drill down to the required information by opening records as subtabs and can determine the approved amount for each claim coverage payment detail.")