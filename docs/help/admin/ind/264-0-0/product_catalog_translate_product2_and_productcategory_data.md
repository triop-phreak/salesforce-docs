---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5926c8f728e1b43ed6e75246aef2fe9e7984c062ab188a59c1354a03e329dc5f
title: Bulk Export and Import Translation Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_translate_product2_and_productcategory_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_translate_product2_and_productcategory_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c4283b1560a341466ba265a80c701c6ae213aa97979a920c5b0bad96c750c6f
description: Export Product Catalog Management (PCM) translation data into STF or XLIFF files, add your localized values, and import the files back into Salesforce. Use this method to update large volumes of product, category, and attribute translations at once. After import, reindex the catalog so users see the localized values in product listings and search results.
products:
  - Revenue Cloud
release: "264"
---
# Bulk Export and Import Translation Files

Export Product Catalog Management (PCM) translation data into STF or XLIFF files, add your localized values, and import the files back into Salesforce. Use this method to update large volumes of product, category, and attribute translations at once. After import, reindex the catalog so users see the localized values in product listings and search results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d234365e59">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d234365e59 ">To translate product and product category data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d234365e59 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Bulk export translation files.
    
    1. From Setup, find and select **Export**.
    2. Set **Translation Type** to **Data**.
    3. In **Available Objects**, select the PCM entities to translate (for example, Product2, Product Category, Product Classification Attribute, Attribute Picklist Value) and move them to **Selected Objects**.
    4. Set **Export Type** to **Source**.
    5. Set **Format** to **STF** or **XLIFF**.
    6. Click **Export**.
    
    Salesforce emails a ZIP file with the translation files. Each file contains translation elements for the selected PCM objects.
2. Edit and import translation files.
    
    - If you export in XLIFF (.xlf):
        - Open the file in a text editor.
        - For each <trans-unit>, keep <source> unchanged and add your translation in <target>.
        - Make sure the `target-language` attribute matches your language (for example, `fr`).
        - Save the file.
            
            ![XLIFF file containing English to French translations](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_XLIFF_translation_file.jpg)
    - If you export in STF:
        - Open the file in a text editor.
        - Add the language code under Translation type: Data.
        - For Product2, translate names, descriptions, help text, and enum (picklist) values.
        - For Product Category, translate names and descriptions.
        - For Product Classification Attributes and Dynamic Picklists, update the relevant values.
        - Save the file.
            
            ![STF file containing English to French translations](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_add_translated_data.png)
    
    1. From Setup, find and select **Import**.
    2. Upload the translated file and click **Import**. See [Import Translated Files](https://help.salesforce.com/s/articleView?id=platform.workbench_import.htm&type=5&language=en_US).
3. Reindex the catalog.
    
    After importing translations, rebuild the full index to apply them. See [Build an Index in Product Catalog Management](https://help.salesforce.com/s/articleView?language=en_US&id=ind.product_catalog_index_the_product_catalog.htm&type=5).
4. (Optional) Verify translations.
    - In the UI:
        
        - Log in as a user whose org language matches a translation.
        - Browse catalogs and confirm product and category names are displayed in that language.
        - Search using translated terms (for example, enter _portable_ in French to return translated laptop products).
    - With SOQL:
        
        - Use an approved open-source tool to query Salesforce objects.
        - Run SOQL queries for the translation objects to confirm values.
            - Product2DataTranslation: Query Name, Description, HelpText, and picklist/enum fields.
            - ProductCategoryDataTranslation: Query Name and Description.
            - Use the corresponding translation objects for Product Classification Attributes and Dynamic Attributes.