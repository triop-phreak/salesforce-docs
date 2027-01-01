---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e363fd26073666b84c132802002cdac3064c2ad86e18c890b4531186c4c2edb3
title: Show the Most Relevant Policy and Claim Details on the Policy Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_admin_edit_policy_related_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_edit_policy_related_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d58fddf178ebc98bd6c2548c4927150dbd8ba8964fa6bcaf53af39aaf9c2303
description: The Policies component shows policies and claims to help agents plan their day-to-day work, stay on top of their targets, and better serve their clients. You can choose which policy fields to show on the Policy component by customizing the Insurance Policies related list on the account page layout. You can choose which claim fields to show on the Policy component by customizing the Claims related list on the insurance policy page layout.
products:
  - Financial Services
release: "264"
---
# Show the Most Relevant Policy and Claim Details on the Policy Component

The Policies component shows policies and claims to help agents plan their day-to-day work, stay on top of their targets, and better serve their clients. You can choose which policy fields to show on the Policy component by customizing the Insurance Policies related list on the account page layout. You can choose which claim fields to show on the Policy component by customizing the Claims related list on the insurance policy page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. Choose the policy fields to show on the Policy component.
    1. From Setup, open **Object Manager**.
    2. In the Quick Find box, enter Person Account, and then select **Person Account**.
    3. Click **Page Layouts**, and then select **Person Account Layout**.
    4. On the palette, select **Related Lists**.
    5. Under Related Lists, double-click the **Insurance Policies** related list or click the wrench icon (![Wrench icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/wrench.gif)).
    6. Under Columns, select up to 10 fields to include in the related list, and define the order in which the fields display. Select how to sort the records. The default is by record ID.
    7. Click **OK**. Your changes aren’t saved until you save the page layout.
    8. Save the page layout.
2. Choose the claim fields to show on the Policy component.
    1. From Setup, open **Object Manager**.
    2. In the Quick Find box, enter Insurance Policy, and then select **Insurance Policy**.
    3. Click **Page Layouts**, and then select **Insurance Policy Layout**.
    4. On the palette, select **Related Lists**.
    5. Under Related Lists, double-click the **Claims** related list or click the wrench icon (![Wrench icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/wrench.gif)).
    6. Under Columns, select up to 10 fields to include in the related list, and define the order in which the fields display. Select how to sort the records. The default is by record ID.
    7. Click **OK**. Your changes aren’t saved until you save the page layout.
    8. Save the page layout.