---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc3a0ccc777b471690d2b34ff2d2e4af68d98714c9c33fcb8789a6cd8c5ab052
title: Order LWC UI Extensibility (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_order_lwc_ui_extensibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_order_lwc_ui_extensibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 346a2810c80e948350ede705d96f1200362b53be5618df4446c5a6215f9bd3dc
description: Create personalized orders by customizing and setting up their order templates. Customize the fields shown on the order pages by configuring the JSON (for individual pages) on the Order Templates page. With the custom fields, you can include additional context and tailor advanced orders on the desktop app as per your requirements.
products:
  - Consumer Goods
release: "264"
---
# Order LWC UI Extensibility (Enhanced Model)

Create personalized orders by customizing and setting up their order templates. Customize the fields shown on the order pages by configuring the JSON (for individual pages) on the Order Templates page. With the custom fields, you can include additional context and tailor advanced orders on the desktop app as per your requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

You can customize these order pages:

- Order Header
- Order Details
- Order Items
- Add Items
- Free Items

You can add, remove, hide, or change the sort order for all fields by using the respective JSON. You can add custom fields from the managed package on the order pages.

The Advanced Order Experience Customization section on the order template contains these custom JSON fields where you can modify the default JSON or add a custom JSON and configure various order pages:

- Custom JSON for Free Items
- Custom JSON for Add Items
- Custom JSON for Order Items
- Custom JSON for Order Details
- Custom JSON for Order Page Header

When the JSON fields are left blank, the system populates them with the default JSON.

The customizations through the JSON affect the orders placed through the Lightning Web Component (LWC). The changes get applied to new and existing orders.

Here are some examples of Order LWC customizations:

- Add product level or product short code in the product list on the Add Products page.
- Show the Currency field (from the Order object) on the order page header.
- Remove invoice note or initiation date from the order details section or product GTIN from free items.
- Change the display order of fields in the order items grid.

To make these customizations, edit the custom JSON in an order template.

- **[Edit JSON in an Order Template (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_edit_json.htm&release=264.0.0&type=5)**  
    Make customizations to the order pages by modifying the default JSON.
- **[Attributes of Custom JSON (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_attributes_of_customjson.htm&release=264.0.0&type=5)**  
    Custom JSON for order templates uses attributes to specify the names, descriptions, and behavior of the fields in the various sections of the order.
- **[JSON Validations (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_json_validations.htm&release=264.0.0&type=5)**  
    When you provide a custom JSON in an order template, the system verifies that the JSON is valid and that all required attributes are present. All attributes and attribute values are case-sensitive and the attributes must be part of the objects that they’re referred from.
- **[Minimal Values of the JSON (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_json_minimalvalue.htm&release=264.0.0&type=5)**  
    When the mandatory attributes aren’t present, the system throws an error when saving the custom JSON.