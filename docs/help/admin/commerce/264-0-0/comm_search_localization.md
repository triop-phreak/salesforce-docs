---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6690ca40e56f795f1ad27451c543558cfb68e088a4f60640aa55a46ac75fc623
title: Languages Supported for Search Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_search_localization.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_search_localization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0c48c93d554dc5e9346640f9db1262436e90b3e0fd5c835a797e35d856f3d3e
description: Search for B2B stores supports all languages provided by Salesforce. For D2C stores, search results are returned in the language of the store. For B2B stores, search results are returned in the language assigned to the buyer’s user account. If a buyer is configured to use a language that isn’t enabled for the store, search results, including facet and filter values, are returned in the store's default language.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Languages Supported for Search Results

Search for B2B stores supports all languages provided by Salesforce. For D2C stores, search results are returned in the language of the store. For B2B stores, search results are returned in the language assigned to the buyer’s user account. If a buyer is configured to use a language that isn’t enabled for the store, search results, including facet and filter values, are returned in the store's default language.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Search for B2B stores supports the same languages as the [Salesforce platform](https://help.salesforce.com/s/articleView?id=xcloud.faq_getstart_what_languages_does.htm&type=5&language=en_US). However, search behavior varies based on the default language set for your [B2B](https://help.salesforce.com/s/articleView?id=commerce.comm_lang_curr_international_b2b_store.htm&type=5&language=en_US) or [D2C](https://help.salesforce.com/s/articleView?id=commerce.comm_lang_curr_international_b2c_store.htm&type=5&language=en_US) store, the translations you define for products and categories, and the language that the customer selects for browsing. To get the best search results, make sure [Translation Workbench](https://help.salesforce.com/s/articleView?id=commerce.comm_translation_workbench.htm&type=5&language=en_US) and [Data Translation](https://help.salesforce.com/s/articleView?id=commerce.comm_enable_data_translation.htm&type=5&language=en_US) are enabled, and that [translations are defined](https://help.salesforce.com/s/articleView?id=commerce.comm_create_data_translation.htm&type=5&language=en_US) for all products and languages. If you don’t define translations for all products in all languages enabled for the store, including the default language, the search returns products only when the customer searches for terms that match values in the product record detail. Search results also vary based on whether or not semantic search is enabled.

For example, consider a B2B store where the default language is Spanish. The product name on the product record page is the Spanish word for shirt, "camisa”.

A customer browsing the store selects Spanish as the language for the store. If they enter "camisa" in the search box, the product appears in the search results even if no specific Spanish translation is defined for "camisa."

Similarly, if a customer selects Korean as the language for the store but no specific Korean translation is defined for the product, entering the Spanish word "camisa" in the search returns the product in the search results.

However, if the customer selects French as the language for the store and the French translation is defined for the product, entering the Spanish word "camisa" in the search doesn’t return any results. The customer must enter the words specified in the French translation to yield results.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87102e109">Store's Default Language</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87102e112">Product Record Details</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87102e115">Customer Browsing Language</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87102e118">Product Translations</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87102e121">Search Phrase</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87102e125">Search Results</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87102e128">Search Results (Semantic Search Enabled)</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Store's Default Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e109 ">&nbsp;</td>

          <td data-label="Product Record Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e112 ">&nbsp;</td>

          <td data-label="Customer Browsing Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e115 ">Spanish</td>

          <td data-label="Product Translations" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e118 ">Not defined in Spanish</td>

          <td data-label="Search Phrase" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e121 ">camisa</td>

          <td data-label="Search Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e125 ">Product is returned in search results.</td>

          <td data-label="Search Results (Semantic Search Enabled)" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e128 ">Product is returned in search results.</td>

        </tr>
        <tr class="">
          <td data-label="Store's Default Language" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d87102e109 ">Spanish</td>

          <td data-label="Product Record Details" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d87102e112 ">Product Name in Spanish: camisa</td>

          <td data-label="Customer Browsing Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e115 ">French</td>

          <td data-label="Product Translations" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e118 ">Product Name defined in French: chemise</td>

          <td data-label="Search Phrase" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e121 ">camisa</td>

          <td data-label="Search Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e125 ">Product isn't returned in search results.</td>

          <td data-label="Search Results (Semantic Search Enabled)" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e128 ">Product is likely returned in search results.</td>

        </tr>
        <tr class="">
          <td data-label="Customer Browsing Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e115 ">&nbsp;</td>

          <td data-label="Product Translations" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e118 ">&nbsp;</td>

          <td data-label="Search Phrase" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e121 ">camisa</td>

          <td data-label="Search Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e125 ">Product is included in search results.</td>

          <td data-label="Search Results (Semantic Search Enabled)" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e128 ">Product isn't included in search results.</td>

        </tr>
        <tr class="">
          <td data-label="Customer Browsing Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e115 ">Korean</td>

          <td data-label="Product Translations" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e118 ">Not defined in Korean</td>

          <td data-label="Search Phrase" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e121 ">syeocheu</td>

          <td data-label="Search Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e125 ">Product isn't included in search results.</td>

          <td data-label="Search Results (Semantic Search Enabled)" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e128 ">Product is likely returned in search results.</td>

        </tr>
        <tr class="">
          <td data-label="Store's Default Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e109 ">&nbsp;</td>

          <td data-label="Product Record Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e112 ">&nbsp;</td>

          <td data-label="Customer Browsing Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e115 ">&nbsp;</td>

          <td data-label="Product Translations" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e118 ">&nbsp;</td>

          <td data-label="Search Phrase" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e121 ">셔츠</td>

          <td data-label="Search Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e125 ">Product isn't returned in search results.</td>

          <td data-label="Search Results (Semantic Search Enabled)" class="slds-cell-wrap" style="vertical-align:top;" headers="d87102e128 ">Product is likely returned in search results.</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Enable Data Translation](https://help.salesforce.com/s/articleView?id=commerce.comm_enable_data_translation.htm&release=264.0.0&type=5 "When you enable data translation, you can translate the data stored in your B2B store product, category, and promotion fields. You can also enable data translation for custom text and URL fields on the product and category objects.")
- [Manually Localize Product, Category, and Promotion Data](https://help.salesforce.com/s/articleView?id=commerce.comm_create_data_translation.htm&release=264.0.0&type=5 "You can manually enter translated text for your B2B product and category names and descriptions. To translate promotion names and descriptions, you must use Translation Workbench. To perform bulk translations for product, category, or promotion data, use Translation Workbench.")
- [Search and Merchandising](https://help.salesforce.com/s/articleView?id=commerce.comm_search_setup.htm&release=264.0.0&type=5 "Get the most out of your B2B Commerce store by helping shoppers find what they’re looking for.")