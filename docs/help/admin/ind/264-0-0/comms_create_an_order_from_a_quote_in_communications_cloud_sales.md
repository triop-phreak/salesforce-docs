---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f4430271d7adc148d908861b43385e6b6d7f12f25a78c42b28d77dceb295fed
title: Create an Order from a Quote in Revenue Cloud for Communications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_an_order_from_a_quote_in_communications_cloud_sales.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_an_order_from_a_quote_in_communications_cloud_sales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfc122e66204ab0a15bfb1c6a2520c2ca95fb52a8efc61ae6da3fda69302bd46
description: Quickly create multiple orders from a single quote based on different criteria such as recipients, fields, or groups. This flexibility allows you to tailor the order creation to your unique business needs, ensuring that each order is accurate and aligned with your specific requirements.
products:
  - Communications
release: "264"
---
# Create an Order from a Quote in Revenue Cloud for Communications

Quickly create multiple orders from a single quote based on different criteria such as recipients, fields, or groups. This flexibility allows you to tailor the order creation to your unique business needs, ensuring that each order is accurate and aligned with your specific requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Communications Cloud Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113803e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113803e71 ">To create orders from a quote:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113803e71 ">
              <p>Create Orders from Quotes</p>
              <p>AND</p>
              <p>Revenue Cloud for Communications
                Features</p>
              <p>OR</p>
              <p style="margin-bottom:0;">CME Sales Features</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, [Set Up Order Creation From Quote](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_order_creation_from_quote_in_communications_cloud_sales.htm&release=264.0.0&type=5 "To seamlessly create multiple orders from a single quote, set up advanced order creation from quote in Revenue Cloud for Communications. Users seamlessly convert quotes into multiple orders based on the selected order creation method, streamlining the sales process and improving efficiency.").

1. Open the quote record.
2. Click **Create Order**.
3. Select the order creation method.
    
     
    | Order Creation Method | Description |
    | --- | --- |
    | Create Single Order | Creates a single order that includes all the line items from the quote. |
    | Create Orders by Recipients | Create one order for each recipient in a quote. This option is available when the recipient is mapped to a quote line item. For example, Acme Corp requires internet service for their Bangalore, Mumbai, and Hyderabad offices. Create a single quote with products designated for each location. Then use this option to create one order for each office, allowing for independent provisioning and status tracking per site. |
    | Create Orders by Recipient Groups | Create one order for each recipient group in a quote. This option is available when the recipient group is mapped to a quote line item. For example, Acme Corp requires mobile plans for their Field Sales and Customer Service teams. Create a recipient group for each team and quote products for each team. Then use this option to create separate orders for each team, allowing for group-specific service activation and management. |
    | Create Order By Group | Create one order for each quote line item group in a quote. This option is unavailable when the recipient group has a line item associated. For example, Acme Corp is rolling out new internet services across multiple retail stores. Create a quote line item group in a quote, and then use this option to create one order for each retail store. |
    | Create Order By Field | Create one order for each field in a quote. This option is unavailable when the recipient group has a line item associated. For example, Acme Corp requires cloud storage and new servers. Use this option to create one order for all Cloud Storage services and another for all Server hardware. |
4. Click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note If you’ve selected **Create Order by Field**, select the quote line item field for which you want to create orders.
5. Click **Create** in the confirmation dialog.
    
    You get a notification about the status of the order creation. To view a list of orders filtered by quote in the case of multiple orders, click **View the new Orders**.

#### See Also

- [Quote to Order Conversion](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_order_features.htm&language=en_US)