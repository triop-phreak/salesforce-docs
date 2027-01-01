---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cf049a91025cbc405f987f34a4e001078bce8373f12388914dab9fc5f894a7e
title: Add the Calculate Recipient Prices Action to Quotes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_add_the_calculate_recipient_prices_action_to_quotes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_add_the_calculate_recipient_prices_action_to_quotes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2d35d74ed792e556271dcd3fe512c6c89a83d600e3878a1424bb119e6e3a0cd
description: Help sales reps calculate recipient prices directly from a quote by adding your active flow as a quick action on the quote page layout.
products:
  - Energy and Utilities
release: "264"
---
# Add the Calculate Recipient Prices Action to Quotes

Help sales reps calculate recipient prices directly from a quote by adding your active flow as a quick action on the quote page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d45191e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45191e72 ">To configure page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45191e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager, and click **Quote**.
2. Click **Buttons, Links, and Actions**.
3. Click **New Action**.
4. On the New Actions page, add these details.
    1. Select **Flow** for action type.
    2. Select your cloned **Calculate Recipient Prices** flow for flow.
    3. Enter a label and a name.
    4. Save your changes.
5. Go to **Page Layouts** and select **Quote Layout**.
6. Select **Mobile & Lightning Actions**.
7. Drag your new action into the Salesforce Mobile and Lightning Experience Actions section.
8. Save your changes.