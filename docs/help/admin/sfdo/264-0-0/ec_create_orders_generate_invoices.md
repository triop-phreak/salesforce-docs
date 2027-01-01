---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92a773b7926b9f7ff80052526c1c462c93d1a79272d49865d98e2454b66acc43
title: Create Orders and Generate Invoices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_orders_generate_invoices.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_orders_generate_invoices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 971e8fe19f66a1cf5deb4a230c74a0b4c234d1e2f86a532967db17c61cfc836e
description: Create orders to track your students’ product requests. To automatically generate invoices based on billing schedules, activate your orders. An invoice shows a list of order products alongside the total amount that a student must pay.
products:
  - Education
release: "264"
---
# Create Orders and Generate Invoices

Create orders to track your students’ product requests. To automatically generate invoices based on billing schedules, activate your orders. An invoice shows a list of order products alongside the total amount that a student must pay.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud, <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;language=en_US&amp;type=5#revenue_licenses_areas_and_features__billing_features_by_license" target="_blank">Revenue Cloud Advanced, and the Revenue Cloud Billing licenses</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d88890e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88890e76 ">To create orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88890e76 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

Before you generate an invoice:

- Create products, which are linked in price books associated with academic intervals.
- Set up an academic structure to accurately represent your institution's schedule.

1. From the app launcher, find and select **Orders**.
2. Click **New Order**.
3. Specify an account name.
4. Specify an order start date.
5. Specify the contact that the order is billed to.
6. Enter the shipping and billing addresses as required.
7. Enter the optional values.
8. Save your changes.
9. From the list of orders, open the order that you created.
10. In the Order Products related list, click **Add Products**.
11. If a price book isn’t selected for this order, select the price book that you want to use, and then save your changes.
12. Select the products to add to your order.
13. Enter a quantity and unit price for each order product.
14. Add line descriptions if needed.
15. Save your changes.
16. To link the order to an academic interval, create an academic order.
    1. From the app launcher, find and select **Student Financials**.
    2. On the Home page, click **Academic Orders**.
    3. Click **New**.
    4. Select an academic interval.
    5. Select an order to link to the academic interval.
    6. Save your changes.
17. To activate the order products, do one of these steps:
    - On the Orders page, from the actions menu, select **Activate**.
    - Edit the order details and change the status to Activate.
18. Save your changes. The system automatically creates a billing schedule record for each order item, which defines when and how much to invoice. Based on the billing schedule, the automated invoice is generated.
    
    See [Generate Invoices](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_generation.htm&language=en_US).