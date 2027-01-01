---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0125ff49ca0f9f8b47419e32e8421d0f05bb2c624385f719e29db6c8fff6828f
title: Required Fields and Related Lists for Transaction Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_customize_page_layouts_for_quote_and_order_capture.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_customize_page_layouts_for_quote_and_order_capture.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfff0a8add5f9f3aee5233157e7ac9030d91dbb806cbd06af19f73dc6ad83160
description: Configure your page layouts by adding the fields and related lists necessary for your users to manage revenue transactions effectively. These additions make sure that sales reps can access critical quotes and order data directly from the records they use most.
products:
  - Revenue Cloud
release: "264"
---
# Required Fields and Related Lists for Transaction Management

Configure your page layouts by adding the fields and related lists necessary for your users to manage revenue transactions effectively. These additions make sure that sales reps can access critical quotes and order data directly from the records they use most.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

## Page Layout Configurations

Customize your page layouts to include the following related lists and fields.

- Opportunity Page Layout: Add this related list to help users track associated pricing documents.
    - Quotes

- Order Page Layout: Add these related lists to provide visibility into lifecycle actions and usage.
    - Order Actions
    - Application Usage Assignments
    - Order Product Relationships

- Order Product Page Layout: Add these related lists and fields to detail the specific terms and pricing of each order item.
    
     
    | Element Type | Items to Add |
    | --- | --- |
    | Related Lists | Order Product Details, Order Product Attributes |
    | Fields | Product Selling Model, Order Action, Start Date, End Date, Proration Policy, Period Boundary, Period Boundary Day, Period Boundary Start Month, Start Quantity, End Quantity, Pricing Term Count, Net Unit Price, Product Subtotal, Validation Result |

Check out these additional resources.

- [Add a Related List to an Object](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_add_related_list.htm&language=en_US&type=5)
- [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&language=en_US&type=5)

#### See Also

- [Customize Related Lists](https://help.salesforce.com/s/articleView?id=platform.customizing_related_lists.htm&type=5&language=en_US)