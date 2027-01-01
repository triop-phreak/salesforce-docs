---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df34e498cadb698b4d455cc4a07d7172c6db87389b3afffdeaa8a26e3e3c7a00
title: Capture Stock Rotation Incentive Claims in Experience Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_stock_rotation_capture_claims_in_exp_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_stock_rotation_capture_claims_in_exp_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf2f2d30a3354aa3fbca21d092d5ff1e7cc132d1ee9893cf58ebb6dcdc921297
description: Partners can now manage the entire lifecycle of stock rotation from viewing program eligibility to submitting and tracking claims directly through their Experience Cloud site.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Capture Stock Rotation Incentive Claims in Experience Cloud

Partners can now manage the entire lifecycle of stock rotation from viewing program eligibility to submitting and tracking claims directly through their Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Stock Rotation enabled.</td></tr></tbody></table>

Assign the Stock Rotation for Experience Cloud Users permission set to partner users. Set up a sharing model so that partners can view the stock rotation incentive programs they’re enrolled in. Also, give partners the ability to submit and track stock rotation claims.

Based on your business needs, you can add these Salesforce objects as navigation items in Experience Cloud sites.

 
| Object | Information Shown |
| --- | --- |
| Rebate Program | The stock rotation incentive rebate programs. |
| Rebate Claim | The claims submitted by the partner for stock rotation rebate programs. |
| Rebate Member Claim Aggregate | The aggregated claim quantities and amounts for rebate members per product. |

- **[Identify Products for Stock Rotation Incentive](https://help.salesforce.com/s/articleView?id=xcloud.chrm_stock_rotation_identify_products.htm&release=264.0.0&type=5)**  
    Use the Stock Rotation Execution (SRE) records to identify which products and invoices are eligible for rotation based on the manufacturer’s program rules. The Stock Rotation Execution record displays Partner Unsold Inventory (PUI) records that the system has automatically stamped as eligible based on validity duration, price type, and account matching.
- **[Review Products for Stock Rotation Incentive](https://help.salesforce.com/s/articleView?id=xcloud.chrm_stock_rotation_review_products.htm&release=264.0.0&type=5)**  
    Use the Stock Rotation Execution Item (SREI) record to evaluate the stock and prepare submissions. The Stock Rotation Execution Item record shows the total quantity remaining on an invoice and the eligible quantity.
- **[Submit Stock Rotation Incentive Claims](https://help.salesforce.com/s/articleView?id=xcloud.chrm_stock_rotation_submit_claims.htm&release=264.0.0&type=5)**  
    Partners can submit stock rotation incentive claims either directly or from the Experience Cloud site. Validate, edit and resubmit claims if there are any errors.