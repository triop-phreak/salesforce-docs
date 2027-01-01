---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd20e8dcaf58b80cf6f56f8ba590173e9b5cc22c10aac934ea680ea9de242946
title: Manage Customer Carts in the Communications Service Console for Consumer Sales
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_manage_customer_carts_in_communications_service_console_for_consumer_sales.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_manage_customer_carts_in_communications_service_console_for_consumer_sales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1948e765d6f195848921245c1e307c49dfb2d2cd9d32beb2c2a71ac6f671a9d3
description: Customer support reps can view customer carts, add or remove products, configure items, apply promotions, and create orders on behalf of customers.
products:
  - Communications
release: "264"
---
# Manage Customer Carts in the Communications Service Console for Consumer Sales

Customer support reps can view customer carts, add or remove products, configure items, apply promotions, and create orders on behalf of customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Communications Cloud Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40792e74">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40792e74 ">To view and manage customer carts:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40792e74 ">Consumer Sales User</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40792e74 ">To configure cart products:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40792e74 ">Consumer Sales User</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40792e74 ">To add products and apply promotions:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40792e74 ">Consumer Sales User</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40792e74 ">To create an order from a cart:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40792e74 ">Consumer Sales User </td>

            </tr>
          </tbody>
        </table>

## Grant Cart Access with a Sharing Rule

To let reps configure, edit, delete, and convert carts, grant record-level access with a sharing rule.

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. For the Cart object, create a sharing rule that grants Read or Write access to the reps who manage carts.
3. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note Without this access, reps can see carts on the Cart tab but can't perform any operations on them.

## View Cart List

The Cart tab provides a centralized view of all shopping carts for a customer account.

Click the **Cart** tab.

A dynamic list of carts appears.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note Configure the cart columns to fit your needs.

## View and Configure Cart Line Items

The cart detail page shows information about each product, including pricing, quantities, and configuration status. View, modify, and manage individual line items to help customers complete their purchases.

When you click a cart from the list, the cart detail page opens and shows all items in the customer's cart in these tabs.

- Lines: Shows all cart line items with pricing details and configuration status.
- Related: Shows related entities, such as cart items, cart delivery groups, and other configurable entities.
- Details: Shows cart metadata, including cart name, last modified date, web store, cart creator, and cart owner.

1. Click the dropdown menu next to a line item.
2. Select **View**.

## Browse Products to Add to a Cart

With Browse Catalog, search for and add products to a customer's cart on their behalf.

### Add Products from the Catalog

1. From the Lines tab of the cart detail page, click **Browse Catalog**.
2. In the product catalog, search for the product.
3. Select the product.
4. Click **Save Cart**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note After you add a product, check for warning icons. If the product has mandatory attributes, configure them by using the configurator. See Launch the Configurator.
    
    The product is added to the cart, and the cart total updates to reflect the new item.

### Reprice the Cart

From the Lines tab of the cart detail page, click **Reprice All**.

All prices are recalculated.

## Configure Cart Line Items Table

The cart line items table shows the products in a customer's cart along with their pricing and quantity details. Sales reps can resize columns, filter items, and view price breakdowns while they manage a cart.

1. From the Setup gear, select **Edit Page**.
2. In Lightning App Builder, click the cart line items table component.
3. In the Display Fields section, click **Select**.
4. Select or deselect columns.
5. Click **OK**.
6. Save your changes.
7. Click **Back** to return to the console.
    
    The selected columns appear in the cart line items table.

## Configure Cart Summary Display

The cart summary shows a customer's cart totals. Configure the cart summary to control which fields appear and how the summary is displayed.

1. From the cart detail page, click the Setup icon and select **Edit Page**.
2. In Lightning App Builder, click the cart summary component.
3. Configure these components.
    
    - Expanded by Default: Select to always show items, or deselect to default to the collapsed view.
    - Select Body Fields: Choose which fields appear in the main summary area.
    - Select Footer Fields: Choose which fields appear in the footer.
4. Save your changes.
5. Click **Back** to return to the console.

## Launch the Configurator

Use the Configurator to add mandatory product attributes and modify configurations directly from the cart.

Use the Configurator if a product has a warning icon because mandatory attributes are missing.

Configure a Product

1. From the **Lines** tab of the cart detail page, locate the product that needs configuration.
2. Click the dropdown menu next to the line item.
3. Select **Configure**.
4. In the Revenue Cloud configurator, select values for the mandatory attributes.
5. Click **Save and Exit**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note You can't create an order if any line items have configuration warnings. Fully configure all products before checkout.

## Delete Cart Line Items

Remove a product from a customer's cart when it's no longer needed.

1. Click the dropdown menu next to a line item.
2. Select **Delete**.
    
    The item is removed from the cart, and the total price is recalculated.

## Apply Promotions

Promotions help customers save money with discounts on eligible products in their cart. View available promotions, apply them to specific line items, and enter coupon codes on behalf of customers.

### View Promotions for a Line Item

1. From the **Lines** tab of the cart detail page, click a line item to expand its details.
2. Click the **Promotions** tab.

### Apply an Eligible Promotion

1. In the Eligible Promotions section, review the available promotions.
2. Turn on the toggle to apply the promotion you want to use.
3. Save your changes.
    
    The promotion is applied, and the item price updates.

### Apply a Promo Code

1. In the Promo Code section, enter the coupon code.
2. Click **Add**.
3. Save your changes.
    
    The pricing updates based on the coupon code.

## Create an Order

Converting a cart to an order finalizes the customer's purchase and begins the order fulfillment process.

Before you check out, confirm that all products are configured, pricing is accurate, and any applicable promotions are applied. After the cart is fully configured, you can create an order on behalf of the customer.

### Check Out the Cart

From the **Lines** tab of the cart detail page, click **Create Order**.

A new order is created, and the order page loads automatically. The order page shows all cart items copied to the order.

### Delete a Cart

1. From the **Lines** tab of the cart detail page, click **Delete**.
2. Confirm the deletion.
    
    The cart and all its related items are deleted.

#### See Also

- [Set Up Customer Carts in the Communications Service Console for Consumer Sales](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_customer_carts_in_communications_service_console_for_consumer_sales.htm&language=en_US)