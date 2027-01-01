---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30ded72a38e127ba2cac1b3fe8022e6f1cf7a7b3da4709eb5e9e21faa204a089
title: Set String Translations in Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_string_translations_in_product_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_string_translations_in_product_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acb5ece53e209264b65c902678e9d75c93dad9b4422d0b0fce940b25df62855b
description: Create translated text for names and descriptions for catalog entities, such as attributes, picklists, and products. The translated text is shown in the cart for the appropriate locale. You can modify the translated strings in the Vlocity Product Designer.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Set String Translations in Product Designer

Create translated text for names and descriptions for catalog entities, such as attributes, picklists, and products. The translated text is shown in the cart for the appropriate locale. You can modify the translated strings in the Vlocity Product Designer.

Before You Begin:

- Activate the needed locales (languages).
- Enable multi-language support in Vlocity CMT Administration.
- Configure objects and their fields for multi-language support.
- Run the Create Translation job to extract product data (base language) for translation.

For details on these tasks, see [Configuring Multi-Language Support for Shared Catalog](https://help.salesforce.com/s/articleView?id=ind.comms_configuring_multi_language_support_for_shared_catalog.htm&release=264.0.0&type=5 "You can configure the catalog to support over 25 different languages. Before applying these languages, you must configure the multi-language support feature for your shared catalog:").

Product administrators who are responsible for product catalog administration and lifecycle or contract generation configure the base language.

1. From the Vlocity Product Designer list, click **Vlocity String Translation**.
2. Find catalog entities to enter or edit the translated text.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40657e99">
                  <p style="margin-bottom:0;">Goal</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40657e105">
                  <p style="margin-bottom:0;">Action</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Goal" class="slds-cell-wrap" style="vertical-align:top;" headers="d40657e99 ">
                  <p style="margin-bottom:0;">Search master or translated text.</p>
                </td>

                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d40657e105 ">
                  <p style="margin-bottom:0;">Enter text</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Goal" class="slds-cell-wrap" style="vertical-align:top;" headers="d40657e99 ">
                  <p style="margin-bottom:0;">Filter the catalog entities by master text,
                    translated text, or locale values.</p>
                </td>

                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d40657e105 ">
                  <ul>
                    <li>
                      <p>Click the <strong class="uicontrol">Filter</strong>
                        button.</p>
                    </li>

                    <li>
                      <p>In the Filter panel, click <strong class="uicontrol">Add
                          Filter</strong>.</p>
                    </li>

                    <li>
                      <p>In the New Filter dialog box, set the
                        Field, Operator, and Value for the filter, and click
                        <strong class="uicontrol">Done</strong>.
                      </p>
                    </li>

                    <li>
                      <p>In the Filter panel, click <strong class="uicontrol">Save</strong>.</p>
                      <div>
                        <a name="comms_set_string_translations_in_product_designer__uuid-45cf0632-7c5d-fedb-f3d5-9ff1bb9f2c4d-en.png__d42e596571a1310"><!-- --></a><img id="comms_set_string_translations_in_product_designer__uuid-45cf0632-7c5d-fedb-f3d5-9ff1bb9f2c4d-en.png__d42e596571a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_string_translations_filter_locale.png" alt="The Save button in the Filter panel.">
                      </div>
                    </li>

                  </ul>
                  <p style="margin-bottom:0;">The list shows only entities that match the
                    filter.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Goal" class="slds-cell-wrap" style="vertical-align:top;" headers="d40657e99 ">
                  <p style="margin-bottom:0;">Sort entities by master text, translated text,
                    or locale values.</p>
                </td>

                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d40657e105 ">
                  <p style="margin-bottom:0;">Click a column heading to sort values in
                    ascending or descending order.</p>
                </td>

              </tr>
            </tbody>
          </table>
3. In the Translated Text column, click the pencil icon to enter the translated value for a catalog entity, and click outside the field to temporarily save the edit.
    
    The translated text isn't saved.
    
    ![The String Translations page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_string_translations.png)
4. Click **Save**.
5. Repeat steps 2–4 for catalog entities and locales as needed.
6. From the Multilanguage Support Jobs page in Vlocity CMT Administration, click **CREATE CACHE TRANSLATION DATA**.
    
    This job creates cache data for products and promotions to support search and sort in getProductList and getPromotionList. This job copies data from StringTranslation\_\_c and Product/Promotion objects and fills CachedProduct2Translation\_\_c and CachedPromotionTranslation\_\_c.

Related Information:

- [Multi-language Support for Shared Catalog](https://help.salesforce.com/s/articleView?id=ind.comms_multi_language_support_for_shared_catalog.htm&language=en_US)
- [Configuring Multi-language Support for Shared Catalog](https://help.salesforce.com/s/articleView?id=ind.comms_configuring_multi_language_support_for_shared_catalog.htm&language=en_US)
- [Modify String Translations in Vlocity Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_modify_string_translations_in_vlocity_product_console.htm&language=en_US)