---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29f323ab7ca99358882f796ee26060bf4abb907c9f36ca3b33834827e3af086e
title: Enable Data Translation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_enable_data_translation.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_enable_data_translation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c11c5fd33ecdf92b8b4d31aaad65d7054eb8f803bd96b39e70bfdbf7e71a2b58
description: When you enable data translation, you can translate the data stored in your B2B store product, category, and promotion fields. You can also enable data translation for custom text and URL fields on the product and category objects.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Enable Data Translation

When you enable data translation, you can translate the data stored in your B2B store product, category, and promotion fields. You can also enable data translation for custom text and URL fields on the product and category objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Data translation requires API version 48.0 or later. Data translation counts against your org’s storage limits.

1. Enable data translation for the name and description fields on the product and category objects.
    1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png) at the top of the page, and then select **Setup**.
    2. In the Quick Find box, enter Company Information, and select **Company Information**.
    3. In the Organization Detail section, click **Edit**.
    4. Select **Enable Data Translation**.
    5. Save your changes.
2. Enable data translation for custom fields.
    1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png) at the top of the page, and then select **Setup**.
    2. In the Quick Find box, enter Data Translation Settings, and select **Data Translation Settings**.
    3. Select the object. Only the objects that support data translation are listed.
    4. Select the custom fields that you want to make available for data translation.
        
        You can enable data translation only for custom fields with a type of Text, Text Area, Text Area (Long), Text Area (Rich), or URL.
    5. Save your changes.
3. Make sure that the custom fields that you selected are on the object's page layout.
    
    1. Click **Object Manager**, then click the object's name.
    2. Click **Page Layouts**, then click a layout name.
    3. Check the Product Detail section of the page layout. If the field isn't in the Product Detail section, drag and drop it from the palette.
    4. Save the page layout.
    
    Custom fields enabled for translation don't appear in a record's Translations list unless the field is present on the record page layout.

#### See Also

- [Manage Objects' Data Translations](https://help.salesforce.com/s/articleView?id=platform.ls_manage_data_translations.htm&type=5&language=en_US)
- [Configure Salesforce for Global Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_config_org_for_international.htm&release=264.0.0&type=5 "Make sure that your language, translation, and currency settings support B2B Commerce stores around the world.")
- [Manually Localize Product, Category, and Promotion Data](https://help.salesforce.com/s/articleView?id=commerce.comm_create_data_translation.htm&release=264.0.0&type=5 "You can manually enter translated text for your B2B product and category names and descriptions. To translate promotion names and descriptions, you must use Translation Workbench. To perform bulk translations for product, category, or promotion data, use Translation Workbench.")