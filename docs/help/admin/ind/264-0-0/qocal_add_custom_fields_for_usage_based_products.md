---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c18c31b8d260002142f579d39c372ed68d519d35212311ea706f41b97cf12e8
title: Create and Add Custom Fields for Usage-Based Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_add_custom_fields_for_usage_based_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_add_custom_fields_for_usage_based_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e32c1d8a9bf58a1582ca228c5d2c774fea29077fb9266a0be7eb216152132cb1
description: Ensure that your custom fields are visible to users during sales transactions. By default, custom fields aren’t visible on the quote creation, manage usage resource, and asset pages.
products:
  - Revenue Cloud
release: "264"
---
# Create and Add Custom Fields for Usage-Based Products

Ensure that your custom fields are visible to users during sales transactions. By default, custom fields aren’t visible on the quote creation, manage usage resource, and asset pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

To show custom fields on the Manage Usage Resources page while creating quotes or orders, create custom fields on these objects:

- Quote Line Rate Card Entry
- Quote Line Rate Adjustment
- Order Item Rate Card Entry
- Order Item Rate Adjustment

To show custom fields on the usage-related tabs on an asset page, create the custom fields on these objects:

- Asset Rate Card Entry
- Asset Rate Adjustment

After creating the fields, map them in the context definitions to support them in your sales transactions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Usage products support custom fields with the Text, Text Area, Number, Checkbox, Date, Percent, Currency, and Picklist data types.

1. [Create custom fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US): Use Object Manager to add fields to relevant sales objects (for example, Quote, Order, Product).
2. [Add attributes](https://help.salesforce.com/s/articleView?id=ind.context_service_create_context_definitions.htm&type=5&language=en_US): Add corresponding attributes and tag names to the extended SalesTransactionContext context definition.
3. [Map attributes](https://help.salesforce.com/s/articleView?id=ind.context_service_add_context_mapping.htm&language=en_US): Map these attributes to the custom fields on the entity.
4. Add custom fields to the page layout.
    1. Go to a record page, click the settings icon, and then click **Edit Page**.
        
        For adding custom fields to the Manage Usage Resources page, edit a quote or an order record page. And for adding fields to assets, edit an asset record page.
    2. Select the Usage Rates component.
        
        Custom fields aren't supported for the Usage Rates component on the Account, Contract, and Binding Object Custom Extension record pages.
    3. In the right panel, click **Select** for Select custom fields for the Usage Rates card.
    4. Move the custom fields from the Available list to the Selected list, and then click **OK**.
    5. Save the changes.
    6. On Activation: Asset Record Page, select **APP DEFAULT**, and then click **Assign as App Default**.
    7. In Select Apps, select **Usage Management**.
    8. Click **Next**, and save your changes.

The custom fields are now visible for the Manage Usage Resources page, and under the Rates tab for an Asset record page.