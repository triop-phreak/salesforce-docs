---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f763e6f5a50a7b07476ad17d4fd6d314b3e60146681d72759b8da6cd6d6552d
title: Create an Order from a Quote with Subscribers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_an_order_from_a_quote_with_subscribers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_an_order_from_a_quote_with_subscribers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 037423c720e940f98ffff67ef512422a8ae495956d8f1e8073f54a56086ab2e9
description: Create one or multiple, independent orders from a single quote that contains subscribers. When you create an order from a quote, the subscriber information and product assignments are transferred to the order.
products:
  - Communications
release: "264"
---
# Create an Order from a Quote with Subscribers

Create one or multiple, independent orders from a single quote that contains subscribers. When you create an order from a quote, the subscriber information and product assignments are transferred to the order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Communications Cloud Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65095e66">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65095e66 ">To create orders from a quote:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65095e66 ">
            <p>Create Orders from Quotes</p>
            <p>AND</p>
            <p style="margin-bottom:0;">CME Sales Features</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note When you create assets, subscriber information isn't fetched from the order.

To create an order from a quote, see [Create Orders from a Quote in Revenue Cloud for Communications](https://help.salesforce.com/s/articleView?id=ind.comms_create_an_order_from_a_quote_in_communications_cloud_sales.htm&language=en_US).

You get a notification about the status of the order creation. To view a list of orders filtered by quote for multiple orders, click **View the new Orders**.