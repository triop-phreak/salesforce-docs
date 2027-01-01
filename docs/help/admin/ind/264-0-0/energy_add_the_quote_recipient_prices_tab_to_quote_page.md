---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e3150a120f7d907f9ad765fe0f21aab1e2aa827068d33539b1d7cc8942eb34b
title: Add the Quote Recipient Prices Tab to the Quote Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_add_the_quote_recipient_prices_tab_to_quote_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_add_the_quote_recipient_prices_tab_to_quote_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 346fb397ef48acff7b8d9d5eb7d3e9a1ea301655f9ba917ca6f1ef8c0a5d6396
description: Give reps easy access to recipient pricing data by adding a custom tab directly to the quote Lightning record page.
products:
  - Energy and Utilities
release: "264"
---
# Add the Quote Recipient Prices Tab to the Quote Page

Give reps easy access to recipient pricing data by adding a custom tab directly to the quote Lightning record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d66561e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66561e72 ">To configure page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66561e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Open a quote record page.
2. From the Setup menu, select **Edit Page**.
    
    The record page opens in the Lightning App Builder.
3. Add the Quote Recipient Prices tab.
    1. Click the **Tab** component.
    2. Click **Add Tab** in the Tabs component properties.
    3. Select tab label as Custom, and enter Quote Recipient Prices as the label.
4. Assign the Recipient Price Data Grid component.
    1. Select the **Quote Recipient Prices** tab.
    2. From the Components list, search for recipientPriceDataGrid.
    3. Drag the **Recipient Price Data Grid** component to the Quote Recipient Prices tab.
5. Save and activate your page.