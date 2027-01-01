---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 148ba4284a56481f1059823b0288199cd6e744d0de783cd0cb9064de2a8d22f9
title: "Scenario 2: Capture an Indirect Order"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_scenario_indirect_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_scenario_indirect_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cd46c0c7d01ec3ff524aeb365fa6738a1448ec3a434c77b0514c0fa443c1fd2
description: Walk through capturing an indirect order, where a telesales rep places an order for a customer account that's fulfilled through a third-party wholesaler or broker rather than directly by the manufacturer. This flow follows the same steps as a standard order, with additional handling for the fulfillment account.
release: "264"
---
# Scenario 2: Capture an Indirect Order

Walk through capturing an indirect order, where a telesales rep places an order for a customer account that's fulfilled through a third-party wholesaler or broker rather than directly by the manufacturer. This flow follows the same steps as a standard order, with additional handling for the fulfillment account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_editions_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a></p>
            </td>

          </tr>
        </tbody>
      </table>

Complete these prerequisites:

- [Set up Advanced Orders for Telesales](https://help.salesforce.com/s/articleView?id=xcloud.set_up_advanced_orders_for_telesales.htm&type=5&language=en_US).
- [Set up Penny Perfect Pricing](https://help.salesforce.com/s/articleView?id=xcloud.ppp_setup_parent.htm&type=5&language=en_US).
- [Configure the account role](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_configure_account_roles.htm&type=5&language=en_US) with an Indirect allowed orderer type, and [create the party role relationship](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_party_role_relationships.htm&type=5&language=en_US) that links the customer account to its wholesaler or broker fulfillment account.

1. Start the order.
    
    1. From the App Launcher, open **Service Console for Telesales**, and open the customer account record.
    2. In the Action Launcher component, click **New Order**. The order opens in Draft status.
2. Set the account, order specification, and fulfillment account.
    
    Select the account and an order specification (order type) that allows indirect ordering.
    
    - **Orderer type validation**: The system matches the account's AccountRole.AllowedOrdererType against the Allowed Orderer Types on the selected order specification. For an indirect order, both must allow Indirect. If they don't match, the system prevents the order from being saved.
    - **Fulfillment account**: If the order specification has Fulfillment Account Required enabled, specify the wholesaler or broker fulfillment account (FulfillmentAccountId) that fulfills the order.
    - **Partner accounts and addresses**: The bill-to, ship-to, and payer accounts are automatically populated, and the billing and shipping addresses are selected, based on the account's Account-Account Relationship (AAR) configurations.
3. Add products from authorized listings.
    
    1. Go to the **Products** tab on the order entry grid.
    2. Review the qualified products in the Assortments view. The grid shows products qualified for the IOU (Product IOU Qualification) and authorized for the account through its store assortment or location assortment.
    3. If Is Closed Authorization List is enabled on the order product specification, the rep can select only products included in the active assortments.
    4. Find the product, enter the quantity, and add it to the cart.
4. Calculate pricing.
    
    Click **Calculate** (or enable Instant Pricing). The Penny Perfect Pricing procedure prices the line item, returning the net unit price and line total.
5. Review the cart.
    
    1. Open the **Cart** tab.
    2. Verify the line item—product, quantity, unit of measure, net unit price, and total line amount.
6. Review the order header details, including account name, fulfillment account (wholesaler or broker), effective date, price book, and status (Draft).
7. Click **Release Order**.
    
    The order status moves from Draft to Activated. After activation, the order becomes read-only.

The rep has captured, priced, and activated an indirect order with a single line item for a customer account, fulfilled through the assigned wholesaler or broker.