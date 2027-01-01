---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3a5f80447ea34fa7a15f8875371e304f999d35121fbec15cc4b063598ecd668
title: Set Up Automated Order and Invoice Creation for Home Health Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_setup_order_and_invoice_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_setup_order_and_invoice_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e816cd3df3ebdc891619c1481d7dc65b2be8114cb027011501cee20ff88c051e
description: Automate your financial cycle and improve revenue recognition by implementing integrated order and invoice generation. Use this automated solution to capture service details from completed visits, generate accurate orders, and schedule invoice batch runs. Make sure that every service, travel cost, and inventory item is accurately captured on an order and invoiced the moment a caregiver marks a work order associated with a home healthcare visit as completed.
products:
  - Health
release: "264"
---
# Set Up Automated Order and Invoice Creation for Home Health Visits

Automate your financial cycle and improve revenue recognition by implementing integrated order and invoice generation. Use this automated solution to capture service details from completed visits, generate accurate orders, and schedule invoice batch runs. Make sure that every service, travel cost, and inventory item is accurately captured on an order and invoiced the moment a caregiver marks a work order associated with a home healthcare visit as completed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise and Unlimited editions of Health Cloud with the Home Health and the <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;language=en_US&amp;type=5#revenue_licenses_areas_and_features__billing_features_by_license" target="_blank">Revenue Cloud Advanced license or the Revenue Cloud Billing add-on licenses</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d239626e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d239626e65 ">To set up automated order and invoice creation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d239626e65 ">
              <p style="margin-bottom:0;">Manage Home Health permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you set up automated invoicing, complete these steps:

- [Set up billing](https://help.salesforce.com/s/articleView?id=ind.billing_setup.htm&language=en_US&type=5)
- [Turn on invoice PDF document](https://help.salesforce.com/s/articleView?id=ind.billing_setup_document_generation.htm&language=en_US&type=5)
- [Create payment terms](https://help.salesforce.com/s/articleView?id=ind.billing_payment_terms.htm&language=en_US&type=5#billing_payment_terms)
- [Generate billing schedules from orders](https://help.salesforce.com/s/articleView?id=ind.billing_schedules_from_orders.htm&language=en_US&type=5#billing_schedules_from_orders)
- [Generate invoices automatically based on billing schedules](https://help.salesforce.com/s/articleView?id=ind.billing_automate_invoice_run_schedules.htm&language=en_US&type=5)

1. From Setup, in the Quick Find box, enter Home Health, and then select **Home Health Settings**.
2. In the Set Up Billing and Ordering for Home Health section, follow the guided setup.
3. To manage pricing, ordering, and billing operations, assign these permission sets.
    
    - Manage Pricing and Billing
    - Billing Admin
    - Billing Operations User
    - Billing Customer Service User
    - Context Service Admin
    - Context Service Runtime
    - Create Billing Schedules from Billing Transactions
    - Generate Invoices from Billing Schedule API
    - PlaceOrder API
    - Data Pipeline Base User
    - Pricing Catalog Viewer
    - DocGen Designer
    - DocGen Runtime User
    - DocGen User
4. To support work orders for home healthcare, [set up billing](https://help.salesforce.com/s/articleView?id=ind.billing_setup.htm&language=en_US&type=5).
5. To enable users and automated flows to create order records, from Setup, in Order Settings, select all available options and save your changes.
6. To notify the users of billing steps, create a Custom Notification.
    1. From Setup, find and select **Custom Notification**, and click **New**.
    2. Enter these details:
        
        - Custom Notification Name: Home Health Billing
        - API Name: HomeHealthBilling
    3. Select **Desktop** and save your changes.
7. To start the billing process when a work order associated with a home healthcare visit is marked as completed, clone and activate the Start Billing Process on Work Order Completion Flow.

## Update and Activate the Create Billable Product Details Flow

To create an order and order items, such as service, inventory, and travel product details for billing, update and activate the Create Billable Product Details Flow.

1. Create a price book.
    1. From the App Launcher, find and select **Price Books**.
    2. Click **New**.
    3. Enter a name for your price book.
    4. To use a standard price book, select **Is Standard Price Book** or leave it unselected to use a custom price book.
    5. If necessary, provide a description and set a date range for the price book’s validity.
    6. Set the price book as active.
    7. Associate your price book with a cost book and save your changes.
2. In Flow Builder, clone the Create Billable Product Details flow.
3. Update the Price Book ID variable with the ID of the price book you created.
4. (Optional) If you enabled State and Country/Region Code Picklists, customize the Create Billable Product Details and Create Order and Order Items for Billing flows.
    1. In the Create Billable Product Details flow, go to the Transform Product Details element. Map the source data from the Service Appointment to the CountryCode and StateCode target fields.
    2. In the Create Order and Order Items for Billing flow, update the Set Billing Address from Account and Set Billing Address from Shipping elements. Add field values for billing and shipping state and country codes by using data from the Account.
5. (Optional) The Create Inventory Product Charges for Home Healthcare flow doesn't automatically consolidate duplicate Work Order Line Items for the same product. To avoid duplicate charges, customize the flow logic to aggregate quantities or implement business rules that prevent duplicate product entries.
6. Save and activate the flow.

## (Optional) Support Dynamic Pricing for Billable Products

To calculate product pricing dynamically by using pricing attributes, customize the Create Service Product Charges for Home Healthcare, Create Inventory Product Charges for Home Healthcare, and Create Travel Product Charges for Home Healthcare flows.

1. [Set price-impacting attributes for products](https://help.salesforce.com/s/articleView?id=ind.pricing_add_attribute_based_price_element.htm&language=en_US&type=5).
2. From Setup, find and select **Flows**, and repeat these steps for each billing flow.
    1. To set the pricing attribute on the product detail record, add or update an Assignment element after the Iterate Over Service/Travel/Inventory Product loop element where product details are prepared.
    2. Replace fixed attribute type values with the pricing attribute value.
3. Customize the Create Billing Transaction Graph flow used for order and order item creation. To pass the pricing attribute into the transaction data, add an Assignment element after the Iterate Through Order Items loop element where order items are created.
    
    The pricing attribute applies to each product and calculates the dynamic price.