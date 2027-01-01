---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d07ee9a2628d4ac0b7d1472293e06e8c5a54216c7da2292120b1fe31e6d4019a
title: Product Schedules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/products_schedules_def.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.products_schedules_def.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fce1632cb53cdb9769065b9b3559d9954a4d4a0cd10cccbc476a3a49257105e
description: Use product schedules to determine the payment and delivery cycles for products that are paid or delivered over time. In Lightning Experience, customize schedules with custom fields, custom buttons, customized layout, validation rules, and Apex triggers.
products:
  - Sales Cloud
release: "264"
---
# Product Schedules

Use product schedules to determine the payment and delivery cycles for products that are paid or delivered over time. In Lightning Experience, customize schedules with custom fields, custom buttons, customized layout, validation rules, and Apex triggers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- A quantity schedule determines when a product is delivered.
- A revenue schedule determines when a product is paid for.
- A default schedule is associated with a specific product in a specific price book. Every time the product is added to an opportunity, the default schedule is used. You can override the default schedules on any opportunity.

You determine which types of schedules your reps can use and which types of schedules can be established for each individual product.

- A quantity schedule is suitable if your customers pay once but receive the product in increments, for example, as with an annual magazine subscription for a monthly magazine. A quantity schedule defines the dates, number of units, and number of installments for payments, shipping, or other use as determined by your company.
- A revenue schedule is suitable if your customers make regular payments but receive the product once, for example, if you sell customized products that are charged in installments but delivered once. A revenue schedule defines the dates, revenue amounts, and number of installments for payments, recognizing revenue, or other use.
- A revenue and quantity schedule is suitable if your customers receive their orders on a delivery schedule and pay for the products using a payment schedule, for example, a monthly product subscription that’s paid for monthly.
- A default schedule is suitable if all your customers make product payments on the same timetable or you deliver products on a regular schedule. If you typically customize schedules, there’s no advantage to creating default schedules.

When you enable customizable product schedules, the Salesforce Classic actions on product schedules are disabled, and Line Item Schedule is added to the object manager. In Salesforce Classic, product schedules become read-only.

- **[Enable Product Schedules in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.enabling_schedules.htm&release=264.0.0&type=5)**  
    Create default revenue and quantity schedules for products that are delivered or paid for over time. Let users create schedules for individual products on opportunities.
- **[Considerations for Using Product Schedules](https://help.salesforce.com/s/articleView?id=sales.products_considerations_for_using_schedules.htm&release=264.0.0&type=5)**  
    Consider key points and review examples before you add product schedules, establish schedules on opportunity products, or enable customizable product schedules.
- **[Add and Edit Product Schedules](https://help.salesforce.com/s/articleView?id=sales.creating_and_editing_default_schedules.htm&release=264.0.0&type=5)**  
    Add product schedules to define the payment and delivery cycles of your products.
- **[Establish Schedules for Products on Opportunities](https://help.salesforce.com/s/articleView?id=sales.products_establish.htm&release=264.0.0&type=5)**  
    After you add product schedules, use them to set up payments for product sales and realized revenue on opportunities.