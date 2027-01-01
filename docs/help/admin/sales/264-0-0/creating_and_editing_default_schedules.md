---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9c565cb4f6481b4e08b5e4b19f3f10e29f43a61c58b1688726e3ee6b0965904
title: Add and Edit Product Schedules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/creating_and_editing_default_schedules.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.creating_and_editing_default_schedules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e73c34fea94cdbdcd8d01af9ef55e21abe1ce3ec3a465138ff56683ac6514a08
description: Add product schedules to define the payment and delivery cycles of your products.
products:
  - Sales Cloud
release: "264"
---
# Add and Edit Product Schedules

Add product schedules to define the payment and delivery cycles of your products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30869e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30869e75 ">To add or edit product schedules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30869e75 ">Edit on products</td>

          </tr>
        </tbody>
      </table>

1. Review [considerations and examples](https://help.salesforce.com/s/articleView?id=sales.products_considerations_for_using_schedules.htm&release=264.0.0&type=5 "Consider key points and review examples before you add product schedules, establish schedules on opportunity products, or enable customizable product schedules.").
2. Enable the appropriate [schedule types](https://help.salesforce.com/s/articleView?id=sales.enabling_schedules.htm&release=264.0.0&type=5 "Create default revenue and quantity schedules for products that are delivered or paid for over time. Let users create schedules for individual products on opportunities.").
3. Enable customization of product schedules. Create custom fields and buttons, validation rules, and Apex triggers as needed to support your business process.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)
    
    Note Default product schedules aren’t customizable.
4. Select a product from the Products home page.
5. Click **Edit**.
6. Select the type of schedule to create: quantity, revenue, or both. Your choices are limited by your Salesforce org’s schedule settings and the schedule types that are enabled for the product.
7. Set the schedule details.
8. Save your changes.
9. To establish a schedule on an opportunity product, see [Establish Schedules for Products on Opportunities](https://help.salesforce.com/s/articleView?id=sales.products_establish.htm&release=264.0.0&type=5 "After you add product schedules, use them to set up payments for product sales and realized revenue on opportunities.").
10. To edit a product schedule, click **Edit** on the product detail page.