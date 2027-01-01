---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7274feb295de3847e00f295793e14d88a242ca295ce93ac09f8c3a443034ded1
title: Choose the Policy and Claim Details to Show on Hover
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_admin_policy_details_on_hover.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_policy_details_on_hover.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ec54ebf4c6574dedc7b4b65c11ff89e8edc3d9dab60ce07b0acfaf1bb3b423c
description: When you hover over a policy or claim on the Policy component, an expanded lookup card displays the key fields from the policy or claim record. You can customize the associated compact layout and choose the fields that you want to show in the expanded lookup card.
products:
  - Financial Services
release: "264"
---
# Choose the Policy and Claim Details to Show on Hover

When you hover over a policy or claim on the Policy component, an expanded lookup card displays the key fields from the policy or claim record. You can customize the associated compact layout and choose the fields that you want to show in the expanded lookup card.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. Choose the policy fields to show in the expanded lookup card.
    1. From Setup, open **Object Manager**.
    2. Click **Insurance Policy**, and select **Compact Layouts**.
    3. Clone the System Default layout, or click **New** to create a compact layout.
    4. Enter a label for the compact layout, and add the fields to include.
    5. Sort the fields in the order that you want them displayed by clicking **Up** or **Down** arrow.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)
        
        Tip Put the Policy Number field first to provide users context when they hover over a policy.
    6. Save the layout.
    7. Click **Compact Layout Assignment**, and then click **Edit Assignment**.
    8. From the Primary Compact Layout list, select your compact layout.
    9. Save your changes.
2. Choose the claim fields to show in the expanded lookup card.
    1. From Setup, open **Object Manager**.
    2. Click **Claim**, and select **Compact Layouts**.
    3. Clone the System Default layout, or click **New** to create a compact layout.
    4. Enter a label for the compact layout, and add the fields to include.
    5. Sort the fields in the order that you want them displayed by clicking **Up** or **Down** arrow.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)
        
        Tip Put the Claim Number field first to provide users context when they hover over a claim.
    6. Save the layout.
    7. Click **Compact Layout Assignment**, and then click **Edit Assignment**.
    8. From the Primary Compact Layout list, select your compact layout.
    9. Save your changes.