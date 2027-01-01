---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 596919b13abc79f0c5942339303cd611f55ee5a4760f22cfc5d55039f21af51b
title: Create a Global Action to Let Partners Register Deals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_deal_reg_global_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_deal_reg_global_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4f33a32ed48e30c4fa127b4374b80f2ffcee63f22010c701e075ca908e1e895
description: Create a global action to allow partners to register deals from Experience Cloud sites. Partner Central comes with a Quick Create button that you can add the global action to so partners can register deals.
products:
  - Experiences
release: "264"
---
# Create a Global Action to Let Partners Register Deals

Create a global action to allow partners to register deals from Experience Cloud sites. Partner Central comes with a Quick Create button that you can add the global action to so partners can register deals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

1. From Setup, enter Global Actions in the Quick Find box, then select **Global Actions**.
2. Create a global action, select **Lead** as the target object, and the [record type](https://help.salesforce.com/s/articleView?id=experience.networks_lead_recordtypes_partners.htm&release=264.0.0&type=5 "Create a lead record to track sales leads that you pass to partner users. Record types help you differentiate between sales leads and registered deals, assign specific page layouts for different processes, and simplify reporting for each type of record.") for the deal registration process.
3. Select or specify an appropriate label for the global action. This label displays in the Create button menu in your site.
4. Fill out the other details and save the global action.
5. Customize the fields in the global action layout, based on the information you want your partners to submit for each deal.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)
    
    Tip Use a Lead Source value to indicate that the lead has been captured from the Deal Registration process.