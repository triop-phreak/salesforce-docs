---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c39aca65561f4f149e847f04357c38b703e81faefe66fd9cb844e699b7a7c58
title: Split Quotes into Multiple Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_split_quote_into_multiple_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_split_quote_into_multiple_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c87ba92721d7de8cc1b9c3a5d2f1637a0b69d13da16b2d22e165b9390f114c1
description: Unlock greater flexibility in your sales process by creating multiple, independent orders from a single quote. Segmenting a quote helps streamline downstream operations, such as fulfillment, billing, and invoicing. For example, create separate orders by using quote groups or quote line fields like shipping locations, recipients, or start dates.
products:
  - Revenue Cloud
release: "264"
---
# Split Quotes into Multiple Orders

Unlock greater flexibility in your sales process by creating multiple, independent orders from a single quote. Segmenting a quote helps streamline downstream operations, such as fulfillment, billing, and invoicing. For example, create separate orders by using quote groups or quote line fields like shipping locations, recipients, or start dates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112236e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112236e71 ">To create orders from quotes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112236e71 ">
              <p>Create Orders from Quotes permission</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Product Catalog Management Viewer
                permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

## Prerequisites for Splitting Quotes

Perform these tasks before splitting a quote into multiple orders.

1. In Setup, find and select **Revenue Settings**.
2. Turn on Advanced Order Creation From Quote.
    
    This action updates the functionality of the **Create Order** button on quotes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note Changes take effect after approximately 10 minutes. Log out and log back in to apply changes immediately.
3. In Setup, find and select **Flows**, and select the **Create Orders From Quote** flow template.
4. Enter a unique flow label and API name and save it as a new flow.
5. Configure the Order Creation method, Split field, and other elements by customizing the flow pages.
6. Save and activate the flow.
7. In Setup, find and select **Revenue Settings**.
8. Add the API name of your new flow to the Set Up Flow for Creating Orders from Quotes setting.
9. Save your changes.

## Create Multiple Orders from a Quote

Segment a quote into multiple orders based on specific fields or groups.

1. From App Launcher, search for and select **Quotes**.
2. Select a quote and then click **Create Order**.
3. Select an order creation option.
    
    - Create Single Order: Creates one order.
    - Create Order by Group: Creates orders based on a quote line item group.
    - Create Order by Field: Creates orders based on a quote line item field, such as location or delivery date.
    
    If you select the Create Order by Field option, enter a field name like Start Date in the Quote Line Item Field search and click **Finish**.
4. Click **View the new Orders** from the confirmation message.
    
    New orders appear in the list view with a Draft status.
5. Update the new orders and save your changes.

- Lightning App Builder shows supported standard fields during design time.
- Supported data types for custom fields include Checkbox, Date, Text, Email, URL, Phone, Picklist, Multi-select Picklist, Foreign Key, Foreign Key + Option, and External Lookup.