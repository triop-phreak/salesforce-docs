---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e384dd012a8430df2eb261c4dfb444d068ab78bd4a899c7ea607bb8ad8e4c604
title: Manage Multisite in Revenue Cloud for Communications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_manage_multisite_in_revenue_cloud_for_communications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_manage_multisite_in_revenue_cloud_for_communications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc58ae2c3f01fb76e97ba66ed7a2e23d1bbe851672f1c79c61e416bb03db59cc
description: Add locations to quotes and orders, assign products to the locations or locations groups, create and manage location groups, create orders from a quote, activate orders, and manage your multisite customer assets.
products:
  - Communications
release: "264"
---
# Manage Multisite in Revenue Cloud for Communications

Add locations to quotes and orders, assign products to the locations or locations groups, create and manage location groups, create orders from a quote, activate orders, and manage your multisite customer assets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Communications Cloud Advanced</td></tr></tbody></table>

Before you begin, make sure to [set up Multisite](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_multisite_in_revenue_cloud_for_communications.htm&release=264.0.0&type=5 "Manage quotes and orders across multiple locations or location groups with Multisite in Revenue Cloud for Communications. Assign permission sets, enable org settings, and add the Locations tab to a quote or order record page.").

- **[Add Locations to a Quote and Order](https://help.salesforce.com/s/articleView?id=ind.comms_add_multiple_locations_to_new_and_existing_quotes_and_orders.htm&release=264.0.0&type=5)**  
    After you create a quote, the next step is to add locations to the quote or order. Add locations by uploading a CSV file with the location data. Alternatively, add locations by selecting service accounts, or by manually entering new location details.
- **[Assign Products to Locations in a Quote or Order](https://help.salesforce.com/s/articleView?id=ind.comms_browse_catalogs_and_assign_products_to_locations.htm&release=264.0.0&type=5)**  
    After adding locations to a quote or order, browse catalogs and add products. Based on the locations’ selection, browse and assign the products available to all the selected locations at once, rather than individually. This streamlines the process when multiple locations require the same offer, improving quote line item and order line item scalability and performance.
- **[Create Quote Recipient Groups Using Agentforce](https://help.salesforce.com/s/articleView?id=ind.comms_create_quote_recipient_groups_using_agentforce.htm&release=264.0.0&type=5)**  
    To apply the same configuration to a set of recipients, the sales reps create a recipient group and apply the configurations to an entire set without extending the offer to each recipient individually. This streamlines the process when multiple recipients require the same configuration and pricing. For example, when a software company opens a new branch, a common task is to provide laptops and software licenses based on departmental requirements. Sales reps create groups by department, then add individual employees to their respective groups. For each group, they specify the exact laptop models and precise software licenses needed. This allows for a more personalized and accurate quoting process, ensuring employees receive the correct equipment and tools from day one.
- **[Manage Your Locations Group in a Quote or Order](https://help.salesforce.com/s/articleView?id=ind.comms_manage_your_group_of_recipients_to_configure_offers.htm&release=264.0.0&type=5)**  
    Groups are useful when you have a large number of locations who need the same products. Create a group of locations and apply the same configurations to an entire set without applying the offer to each location individually. This streamlines the process when multiple locations need the same configuration, improving the scalability and performance of quote line items or order line items.
- **[Create an Order from a Quote with Locations](https://help.salesforce.com/s/articleView?id=ind.comms_create_an_order_from_a_quote_with_locations.htm&release=264.0.0&type=5)**  
    Create one or multiple, independent orders from a single quote that contains locations. When you create an order from a quote, the location information and product assignments are transferred to the order.
- **[Activate Orders in Revenue Cloud for Communications](https://help.salesforce.com/s/articleView?id=ind.comms_create_and_activate_your_orders_in_communications_cloud_sales.htm&release=264.0.0&type=5)**  
    After the order is created, you can activate your order. Assets are automatically created after order activation. When an order is activated, if account records don’t already exist, then they are created from the order product recipients and linked to the assets. The record type of these records is based on the Customer Site Record Type that you configure in the Revenue Cloud for Communications Settings. The recommended Customer Site Record Type is Service.
- **[Manage Your Multisite Customer Assets in Revenue Cloud for Communications](https://help.salesforce.com/s/articleView?id=ind.comms_manage_your_multisite_customer_assets.htm&release=264.0.0&type=5)**  
    Amend or cancel assets for multiple locations. When an amendment quote or order is created, service accounts are converted to quote line item recipients or order product recipients.