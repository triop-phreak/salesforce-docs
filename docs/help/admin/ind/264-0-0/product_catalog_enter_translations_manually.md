---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f4645dc1be8b8c721f23f44e459ac334af4a80762ada709c1f918e2370780a9
title: Enter Translations Manually in the Translations Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_enter_translations_manually.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_enter_translations_manually.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46c6e91d5e6be97f290d57b82a4e5b0b136fefff12bf8b0fefb030ba6bed4f3d
description: Add translations directly on product, category, or attribute records using the Translations tab. Use this method for quick updates or small sets of localized values. After saving translations, reindex the catalog so users see the localized values in product listings and search results.
products:
  - Revenue Cloud
release: "264"
---
# Enter Translations Manually in the Translations Tab

Add translations directly on product, category, or attribute records using the Translations tab. Use this method for quick updates or small sets of localized values. After saving translations, reindex the catalog so users see the localized values in product listings and search results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d228703e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d228703e64 ">To translate product and product category data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d228703e64 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open a catalog, category, product, or attribute record.
2. Go to the **Translations** tab.
    
    If the tab isn’t visible, see [Add the Translations Tab in Lightning Experience](https://help.salesforce.com/s/articleView?id=platform.ls_add_translations_tab.htm&type=5&language=en_US). For details about field translations, see [Add Translations for Standard and Custom Fields](https://help.salesforce.com/s/articleView?id=platform.ls_add_translations_std_and_custom_fields.htm&type=5&language=en_US).
3. Click **Add Translation**.
4. Select a language and enter translated values for the supported fields.
5. Save your changes.
6. Reindex the catalog.
    
    After importing translations, rebuild the full index to apply them. See [Build an Index in Product Catalog Management](https://help.salesforce.com/s/articleView?language=en_US&id=ind.product_catalog_index_the_product_catalog.htm&type=5).
7. (Optional) Verify translations.
    - In the UI:
        
        - Log in as a user whose org language matches a translation.
        - Browse catalogs and confirm product and category names are displayed in that language.
        - Search using translated terms (for example, enter _portable_ in French to return translated laptop products).