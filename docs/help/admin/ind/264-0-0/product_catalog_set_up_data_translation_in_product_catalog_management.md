---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae8cb0814cd4c2d7bb1d32ccb4ade2f5e3f2f7e9f27c92442b3d854eac9d6478
title: Set Up Data Translation in Product Catalog Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_set_up_data_translation_in_product_catalog_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_set_up_data_translation_in_product_catalog_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94cae07ffc2a0e923d3b348c249186ed7e169f8d77d455a3d60b2b643d125046
description: Enable data translation and add supported languages so you can translate PCM entities into multiple languages. After you enable data translation, you can configure which languages to support and make them available in Product Catalog Management (PCM). Translations appear at runtime only after you configure Index Settings and run a full reindex.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Data Translation in Product Catalog Management

Enable data translation and add supported languages so you can translate PCM entities into multiple languages. After you enable data translation, you can configure which languages to support and make them available in Product Catalog Management (PCM). Translations appear at runtime only after you configure Index Settings and run a full reindex.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51774e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51774e62 ">To enable translation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51774e62 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51774e62 ">To enable workbench:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51774e62 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Enable data translation for your org. See [Enable Data Translation](https://help.salesforce.com/s/articleView?id=platform.data_translation_enable.htm&type=5&language=en_US).
2. Enable Translation Workbench in your org. See [Enable or Disable Translation Workbench](https://help.salesforce.com/s/articleView?id=platform.customize_wbench.htm&type=5&language=en_US).
3. Add one or more translation languages in the translation language settings for your user account. See [Add Translated Languages and Translators](https://help.salesforce.com/s/articleView?id=platform.adding_and_editing_translated_languages.htm&type=5&language=en_US).
4. Configure default and supported languages. See [Configure Search Index Localization](https://help.salesforce.com/s/articleView?id=ind.product_catalog_index_settings.htm&type=5&language=en_US).
5. Rebuild index. See [Build the Product Index](https://help.salesforce.com/s/articleView?id=ind.product_catalog_index_the_product_catalog.htm&type=5&language=en_US).