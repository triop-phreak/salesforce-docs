---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b939cc26f1223df16fcc75b51902fd21f344333357fc895363c3ba16ff8f643
title: Create Page Layouts for Lead Distribution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_lead_page_layouts_partners.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_lead_page_layouts_partners.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd49bf69083a686b6b2bc7e5b65a2276e4c447cf08a4785fbeb5ba1ca1f5e3f9
description: Use page layouts to control field visibility and behavior for different types of users and sales processes. There are likely fields on the deal registration that the company may not wish to expose to partners.
products:
  - Experiences
release: "264"
---
# Create Page Layouts for Lead Distribution

Use page layouts to control field visibility and behavior for different types of users and sales processes. There are likely fields on the deal registration that the company may not wish to expose to partners.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32158e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32158e70 ">To create or customize page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32158e70 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Create two page layouts: one for the channel manager and partner profiles in your partner site.

1. From Setup, enter Leads in the Quick Find box, then select **Page Layouts** under Leads.
2. Create a lead [page layout](https://help.salesforce.com/articleView?id=customize_layout.htm&language=en_US) for partner users by cloning the primary lead layout. Let’s call this **Lead Distribution - <User Profile>**.
3. Modify the page layout to add, remove, or modify the behavior of fields, action buttons, related lists, and layouts based on who the layout is for. Typically, channel managers see more data than partner users.
4. Save the page layout.
5. Repeat for channel manager profiles.