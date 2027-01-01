---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4fee9d673bffcf5ba1f7c2756999bc49cb0588d8ca6738d1e830cb7234e4684
title: Multi-language Support for Shared Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_multi_language_support_for_shared_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_multi_language_support_for_shared_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a58b55e04bd7248286dcb5326cfbdf982d694858b32ce804ebc2465a21521d51
description: When communications service providers sell products in different regions, it’s important that you translate significant product details into multiple languages. Translation helps sales agents find the things they need easily by making all the relevant details, such as properties, cross-sell, or upsell suggestions, available to them in their preferred language.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Multi-language Support for Shared Catalog

When communications service providers sell products in different regions, it’s important that you translate significant product details into multiple languages. Translation helps sales agents find the things they need easily by making all the relevant details, such as properties, cross-sell, or upsell suggestions, available to them in their preferred language.

A UI-driven translation of Vlocity shared product catalog data in different locales enables sales agents and applications to view product data in local languages. The shared product catalog renders translated text for products, promotions, and properties in more than 18 different locales in CPQ, based on the user profile. You can also search and sort products and promotions by translated names in CPQ.

System administrators can use the multi-language support feature to configure a default language for a specific user or one or more languages that the user can choose from as a preferred language. The user can also change the default language in the user profile. The default language appears on the UI with language-specific field labels, as well as with translated metadata and business data.

At runtime in CPQ, the customer-preferred language has higher precedence than the default user-language. Similarly, if a language code is provided as part of a URL, as in eCom, then it has a higher precedence than the default user-language.

As an example, a customer initiates an order in French, through eCom, and completes the order by contacting a call center where a CSR has English as the default language. The CSR would see the Order data in French, provided the CSR locale/language is configured for French.

CPQ and Assets display products, promotions, and properties in the base language when translations aren’t found.

With multi-language support, you can also enable users to configure the Shared Catalog objects and fields for translation. Users can determine the product data for translation based on the configured multi-language support object fields and languages. Users can then search and view the data for translation.

Vlocity supports the migration of translated product catalog data across Salesforce organizations.

You can also disable multi-language support at the organization level. After multi-language support is disabled, there’s no translation in CPQ or Asset pages.

To set up multi-language support, complete the following tasks.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39625e62">
              <p style="margin-bottom:0;">Task</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39625e68">
              <p style="margin-bottom:0;">Topic</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d39625e62 ">
              <p style="margin-bottom:0;">Enable multi-language support in Vlocity CMT
                Administration.</p>
            </td>

            <td data-label="Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d39625e68 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.comms_configuring_multi_language_support_for_shared_catalog.htm&amp;release=264.0.0&amp;type=5" title="You can configure the catalog to support over 25 different languages. Before applying these languages, you must configure the multi-language support feature for your shared catalog:">Configuring Multi-Language Support for Shared Catalog</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d39625e62 ">
              <p style="margin-bottom:0;">Activate and deactivate the languages that you
                need.</p>
            </td>

            <td data-label="Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d39625e68 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.comms_configuring_multi_language_support_for_shared_catalog.htm&amp;release=264.0.0&amp;type=5" title="You can configure the catalog to support over 25 different languages. Before applying these languages, you must configure the multi-language support feature for your shared catalog:">Configuring Multi-Language Support for Shared Catalog</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d39625e62 ">
              <p style="margin-bottom:0;">Set the default user language.</p>
            </td>

            <td data-label="Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d39625e68 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.comms_configuring_multi_language_support_for_shared_catalog.htm&amp;release=264.0.0&amp;type=5" title="You can configure the catalog to support over 25 different languages. Before applying these languages, you must configure the multi-language support feature for your shared catalog:">Configuring Multi-Language Support for Shared Catalog</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d39625e62 ">
              <p style="margin-bottom:0;">Configure the object fields for multi-language
                support.</p>
            </td>

            <td data-label="Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d39625e68 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.comms_configuring_multi_language_support_for_shared_catalog.htm&amp;release=264.0.0&amp;type=5" title="You can configure the catalog to support over 25 different languages. Before applying these languages, you must configure the multi-language support feature for your shared catalog:">Configuring Multi-Language Support for Shared Catalog</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d39625e62 ">
              <p style="margin-bottom:0;">Run the Create Translation job to extract product data
                (base language) for translation.</p>
            </td>

            <td data-label="Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d39625e68 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ind.comms_configuring_multi_language_support_for_shared_catalog.htm&amp;release=264.0.0&amp;type=5" title="You can configure the catalog to support over 25 different languages. Before applying these languages, you must configure the multi-language support feature for your shared catalog:">Configuring Multi-Language Support for Shared Catalog</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.comms_create_translation_job.htm&amp;release=264.0.0&amp;type=5" title="This job deletes the layouts that the Install Default Vlocity Objects and Layouts job creates.">Create Translation Job</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d39625e62 ">
              <p style="margin-bottom:0;">View the extracted untranslated product data.</p>
            </td>

            <td data-label="Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d39625e68 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.comms_configuring_multi_language_support_for_shared_catalog.htm&amp;release=264.0.0&amp;type=5" title="You can configure the catalog to support over 25 different languages. Before applying these languages, you must configure the multi-language support feature for your shared catalog:">Configuring Multi-Language Support for Shared Catalog</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d39625e62 ">
              <p style="margin-bottom:0;">Translate the product data.</p>
            </td>

            <td data-label="Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d39625e68 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ind.comms_set_string_translations_in_product_designer.htm&amp;release=264.0.0&amp;type=5" title="Create translated text for names and descriptions for catalog entities, such as attributes, picklists, and products. The translated text is shown in the cart for the appropriate locale. You can modify the translated strings in the Vlocity Product Designer.">Set String Translations in Product Designer</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.comms_modify_string_translations_in_vlocity_product_console.htm&amp;release=264.0.0&amp;type=5" title="Product administrators who are responsible for product catalog administration and life cycle or contract generation configure the base language and can modify the translated strings in the Vlocity Product Console.">Modify String Translations in Vlocity Product Console</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d39625e62 ">
              <p style="margin-bottom:0;">Run the Create Cache Translation Data job.</p>
            </td>

            <td data-label="Topic" class="slds-cell-wrap" style="vertical-align:top;" headers="d39625e68 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ind.comms_configuring_multi_language_support_for_shared_catalog.htm&amp;release=264.0.0&amp;type=5" title="You can configure the catalog to support over 25 different languages. Before applying these languages, you must configure the multi-language support feature for your shared catalog:">Configuring Multi-Language Support for Shared Catalog</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.comms_create_cache_translation_data.htm&amp;release=264.0.0&amp;type=5" title="This job creates cache data for products and promotions to support search and sort in getProductList and getPromotionList. This job copies data from StringTranslation__c and Product/Promotion objects and fills CachedProduct2Translation__c and CachedPromotionTranslation__c">Create Cache Translation Data</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Configuring Multi-Language Support for Shared Catalog](https://help.salesforce.com/s/articleView?id=ind.comms_configuring_multi_language_support_for_shared_catalog.htm&release=264.0.0&type=5)**  
    You can configure the catalog to support over 25 different languages. Before applying these languages, you must configure the multi-language support feature for your shared catalog:
- **[Modify String Translations in Vlocity Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_modify_string_translations_in_vlocity_product_console.htm&release=264.0.0&type=5)**  
    Product administrators who are responsible for product catalog administration and life cycle or contract generation configure the base language and can modify the translated strings in the Vlocity Product Console.
- **[Set String Translations in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_set_string_translations_in_product_designer.htm&release=264.0.0&type=5)**  
    Create translated text for names and descriptions for catalog entities, such as attributes, picklists, and products. The translated text is shown in the cart for the appropriate locale. You can modify the translated strings in the Vlocity Product Designer.
- **[Translating Freeform Text Attributes](https://help.salesforce.com/s/articleView?id=ind.comms_translating_freeform_text_attributes.htm&release=264.0.0&type=5)**  
    As an administrator, you can use this feature to configure freeform text attributes as either translatable or not-translatable. This enables you to specify what product attributes are translated into other languages. In previous releases, all product attributes (string data-type attributes) were translated, regardless of whether they were freeform or picklist-enabled. As of Winter '19 release, you can configure freeform string attributes to specify if the string is translatable. For example, you might not want to translate email addresses, locations, or comments in freeform string attributes.
- **[Multi-Language Support for All Catalog Elements in CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_multi_language_support_for_all_catalog_elements_in_cpq.htm&release=264.0.0&type=5)**  
    Multi-language support for Vlocity Product Catalog enables CPQ to render information in various languages. Within CPQ, the following are translated:
- **[Migrating Translation Data Across Salesforce Orgs](https://help.salesforce.com/s/articleView?id=ind.comms_migrating_translation_data_across_salesforce_orgs.htm&release=264.0.0&type=5)**  
    CPQ can identify Vlocity and Salesforce objects and their fields used by the Shared Catalog (EPC) for values that can be translated using the UI.
- **[Translating the Industries Cart UI](https://help.salesforce.com/s/articleView?id=ind.comms_translating_the_vlocity_cart_ui.htm&release=264.0.0&type=5)**  
    You can translate the field labels, headers, and other UI elements of the Industries Cart using a custom language file.