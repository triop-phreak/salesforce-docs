---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c9918a20b1ae68ede869c510bbe09f549ec6a29e7bf853dad9b567025308c97
title: Configure Search Index Localization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_index_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_index_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c833fca8c864bb99475bd26e0584ac7938b8473a7b228da738dbc8fb37057d1e
description: Localize your search by configuring the index settings. Choose supported languages and set the default language for your search index.
products:
  - Revenue Cloud
release: "264"
---
# Configure Search Index Localization

Localize your search by configuring the index settings. Choose supported languages and set the default language for your search index.

### Required Editions

Enable translations and languages. See [Set Up Data Translation](https://help.salesforce.com/s/articleView?id=ind.product_catalog_set_up_data_translation_in_product_catalog_management.htm&release=264.0.0&type=5 "Enable data translation and add supported languages so you can translate PCM entities into multiple languages. After you enable data translation, you can configure which languages to support and make them available in Product Catalog Management (PCM). Translations appear at runtime only after you configure Index Settings and run a full reindex.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note To add data translations, make sure to enable the Translation Workbench and add active languages.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d212287e65">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d212287e65 ">To build and rebuild indexes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212287e65 ">
              <p><span>Manage Product Index and Search</span></p>
              <p>AND</p>
              <p style="margin-bottom:0;"><span>View Product Catalog</span></p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Product Catalog Management app’s home page, click **Index and Search Configuration**.
2. Click **Index Settings**.![index settings page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_index_settings.png)
3. Choose the supported languages, and save your changes.
    
    You can choose up to a maximum of 25 supported languages.
4. Set the default language, and save your changes.
    
    If the user language isn't part of the supported languages, the default language is used.

After configuring the index settings, a full index rebuild is required to apply the changes effectively.