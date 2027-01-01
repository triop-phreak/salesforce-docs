---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8bd676fa4dddc919e88b7e84f3a1a0b7c20f5950ebec5de069b02991df4972a
title: Preconfigured OmniStudio Components for Prework Estimation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_omnistudio_prework_estimation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_omnistudio_prework_estimation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c410f5c2ed251bc065f121d4a1e1de74f421e249f3e52ee88872e9703dcdd437
description: The prework estimation workflow in Manufacturing Cloud is built by using OmniStudio. Service technicians generate estimates for products and services, and create orders by using the prework estimation workflow. The workflow uses an OmniScript, FlexCards, Integration Procedures, and Omnistudio Data Mappers.
products:
  - Manufacturing
release: "264"
---
# Preconfigured OmniStudio Components for Prework Estimation

The prework estimation workflow in Manufacturing Cloud is built by using OmniStudio. Service technicians generate estimates for products and services, and create orders by using the prework estimation workflow. The workflow uses an OmniScript, FlexCards, Integration Procedures, and Omnistudio Data Mappers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## OmniScript

This predefined OmniScript is available in Manufacturing Cloud.

 
| Name | Description |
| --- | --- |
| docGeneration/PreWorkEstimation | Use this script to use the Pre-Work Estimation app to create service estimates, track customer approvals, and create orders. |

## FlexCards

These predefined FlexCards are available in Manufacturing Cloud.

 
| Name | Descriptions |
| --- | --- |
| AccountInformation | Users use this FlexCard to search for and select an account to create the estimates for. |
| SelectedProductList | Shows a product that is selected on the Add Products screen. |
| EstimatedProductList | Shows price and quantity details of a product when you review the list of added products. |

## Integration Procedures

These predefined Integration Procedures are available in Manufacturing Cloud.

- ProductList
- IPStoreProducts
- addtocart

## Data Mappers

These predefined data mappers are available in Manufacturing Cloud.

- DREXFetchAccountDetails
- DREXFetchContactDetails
- DREXFetchPriceBookEntries
- DREXFetchProductDetails
- DREXGetOrderDetail
- DRExtractDocumentTemplate
- DRLOCreateDraftOrder
- DRTFAddProducts
- DRTFCopyestimatedproductstoCart
- DRTFCopyProdEstimatedToSummary
- DRTFCopyProdSummaryToEstimate
- DRTFEstimateProductList
- DRTFGetSelectedContactId
- DRTFMergeProducts

#### See Also

- [Provide On-Site Pre-Work Estimates and Track Customer Approvals](https://help.salesforce.com/s/articleView?id=ind.mfg_prework_estimation_parent.htm&release=264.0.0&type=5 "Let service technicians in the field generate quick estimates for products and services, track customer approvals, and create orders—all without leaving the customer site. To get started, use the pre-work estimation OmniScripts, OmniStudio FlexCards, Document Templates, and a custom component. Pre-work estimation components work in the Salesforce desktop site and in the Salesforce mobile app.")