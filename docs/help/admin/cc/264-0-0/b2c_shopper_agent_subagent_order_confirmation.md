---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61e6f890e3c9ed713e4b4fdf46bcfa93bc06a02ab781264420f9e1ee74afef88
title: B2C Shopper Agent | Order Confirmation Subagent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_shopper_agent_subagent_order_confirmation.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_subagent_order_confirmation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b9961996a177bf07efcedd28eddfad24105a81a724243d94e7be1388eeedfc9
description: The Order Confirmation subagent confirms that the shopper placed an order and shows the order details. It also recovers the cart after a payment fails or a payment method cancellation.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Shopper Agent | Order Confirmation Subagent

The Order Confirmation subagent confirms that the shopper placed an order and shows the order details. It also recovers the cart after a payment fails or a payment method cancellation.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:31.347962382445143%">
          <col style="width:31.347962382445143%">
          <col style="width:37.30407523510972%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d245416e40">Subagent Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d245416e43">Subagent Handles</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d245416e46">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Subagent Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245416e40 "><code>order_confirmation</code></td>

            <td data-label="Subagent Handles" class="slds-cell-wrap" style="vertical-align:top;" headers="d245416e43 ">
              <ul>
                <li>Post-checkout confirmation. Example: "Your order
                  confirmation number is 12345."</li>

                <li>Helpful recovery of a failed purchase. Example: "Your
                  payment didn't go through, but your cart is still
                  available."</li>

              </ul>
            </td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d245416e46 ">
              <ul>
                <li>Get B2C User Access Token—authenticates the shopper session
                  before API calls.</li>

                <li>Commerce B2C View Cart—views items in the shopper's cart.
                  It also restores the cart state if a payment fails.</li>

                <li>Get B2C Order Confirmation Details—retrieves order
                  confirmation details for a successfully placed B2C Commerce
                  order. Returns order summary information, including items,
                  totals, shipping, and payment information.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

To customize it:

- `order_tool_calling_guidance`—order-scoped action guidance. This action is empty by default. Add rules to handle orders and payment recovery.
- `Enable/disable`—controls whether the subagent is active.