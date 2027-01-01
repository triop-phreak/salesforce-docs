---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0c8dfb7ecb866fde03b67f375e86a1b2f1bfadf0671e75f6e9794001b95003c
title: Create Page Layouts for Deal Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_lead_page_layouts_partners_deal_reg.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_lead_page_layouts_partners_deal_reg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa5292c673b151525b8e07a0fbc27e5dc47a813c89a5396302cc74b0c25f8034
description: Use page layouts to control field visibility and behavior for different types of users and sales processes. There are likely fields on leads that you might not want to expose only to channel managers and not partners.
products:
  - Experiences
release: "264"
---
# Create Page Layouts for Deal Registration

Use page layouts to control field visibility and behavior for different types of users and sales processes. There are likely fields on leads that you might not want to expose only to channel managers and not partners.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120726e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120726e70 ">To create or customize page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120726e70 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Create two page layouts: one for the channel manager and partner profiles in your partner site.

1. From Setup, enter Leads in the Quick Find box, then select **Page Layouts** under Leads.
2. Create a lead [page layout](https://help.salesforce.com/articleView?id=customize_layout.htm&language=en_US) for partner users by cloning the primary lead layout. Let’s call this **Deal Registration - <User Profile>**, or specifically, Deal Registration - Partner Users.
3. Modify the page layout to add, remove, or modify the behavior of fields, action buttons, related lists, and layouts based on who the layout is for.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)
    
    Tip
    
    - Extend the Lead Source picklist values to indicate which leads are submitted by partners as deals.
    - Add a custom, auto-numbering field called Deal ID to both partner and channel manager page layouts. You can use this field value as a separate identifier for deals, in both leads and opportunities.
4. Save the page layout.
5. Repeat for channel manager profiles.