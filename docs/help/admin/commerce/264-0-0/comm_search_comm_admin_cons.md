---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92277212e6402f2a28bb19d45d1100336942b5951e972e307effa70de256d6ea
title: Commerce Administrator Considerations for Product Searchability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_search_comm_admin_cons.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_search_comm_admin_cons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb042e07cb90e4c2b95ac346440c7597d34ff3da908efa799b76c30054c1d8a3
description: Commerce administrators must ensure that certain conditions are met to search for products in storefronts.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Commerce Administrator Considerations for Product Searchability

Commerce administrators must ensure that certain conditions are met to search for products in storefronts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

To search for a product in B2B stores, buyers and shoppers must have:

- CRUD read access to the product and catalog
- Entitlement to view the product
- Field-level security (FLS) access to all product fields that are configured for search
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_important.png)
    
    Important To ensure buyers and shoppers can view search results, don’t use FLS restrictions on indexed product or catalog fields.
    
    Use FLS to control access to the information in object fields through profiles, permission sets, or from the field itself. Product fields respect your Salesforce FLS settings, which affect whether a product or the information in a product field is discoverable. Using FLS to restrict a shopper’s access to a field that’s searchable or filterable prevents that shopper from conducting a search.
    
    For more information, see [Field-Level Security](https://help.salesforce.com/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US).
- Access to all indexed fields
    
    Regardless if one or many product fields are indexed, if a shopper can’t access one indexed field, the shopper can’t search your store.

Search returns results only for a full token match—when all search terms are present in a result. Partial token matching, like prefix and infix searches, isn’t enabled. But stemming is enabled. So search results list all matches to a word’s stem—for example, “coffee” finds coffees, and “run” returns runner, running, and so on.

## Search Considerations for Product Entitlements in B2B Stores

In Experience Builder, many components are available to you for building your store. The components that were developed specifically for B2B store environments respect user entitlements. When buyers view products through a component, such as Results Layout, they see only those products that they’re entitled to see.

For a B2B store, if you want buyers and guest users to see only categories that have entitled products, contact Salesforce Customer Support to enable this functionality. If a category has no entitled products, it also doesn’t appear in the storefront. To view a category or its descendent categories, it must have entitlement to at least one product within the category. Update your search index for any category changes to take effect. The Account Selector option isn't available with this feature.

Some components don't respect entitlements, so use caution when introducing them to your store. For example, be cautious with the CMS Collections component. All users can see any product that you expose through this component, whether the user is a guest, entitled, or unentitled. The same is true for a Product Record List. For the Record List component, we advise not using it in your store.

Another component to be cautious of is Global Search. When you configure the types of results it can return, don't include Products objects. However, the Results Layout component respects user entitlements, so use it for product searches. For searches for things like cases, articles, and feeds, you can use Global Search.

## Search Results Limits

To achieve the highest performance, the Commerce Search engine limits search results returned and displayed to the most relevant 10,000 products for each search query, even if there are more results. For example, if a query matches 20,000 results, Commerce Search will still show 10,000 results. When a customer modifies existing search results using sorting options or filters, Commerce Search uses the updated criteria to search all products again before showing the new results.

In addition, for pages using the Results Layout component, Commerce Search shows only up to 5,000 additional results after the first results page, even if there are more results. For example, say you set the results per page to 20, and a search request results in 10,000 products. Commerce Search orders the results based on sort settings and displays the first page of 20 results. It then provides 250 additional pages of 20 products each for a total of 5,020 viewable results. By comparison, if you set  the results per page to the maximum setting of 200, the first page shows 200 results. Commerce Search then provides 25 more pages of 200 products each for a total of 5,200 viewable results.

Commerce Search shows the most relevant results for any sort or filter settings. To view more results, customers can use sorting options to reorder output or use filter values to refine their search.

## Search Results Count Approximation

To improve search performance on queries with a large number of results, displayed product and facet counts are approximated. When a search reaches this high threshold of results, computing the exact value slows performance and customers generally only need an approximation. To keep results counts lower, consider modifying catalog size, category structure, and filterable attribute value distribution.

## Search Suggestions

Search Suggestions can be enabled in any search component to provide suggestions that match products from your store’s catalog. Catalog suggestions appear after the user enters three or more characters. The suggestions update dynamically as the user continues to enter or delete characters. To keep the search suggestions current with your catalog, perform an update of your Commerce search index. If you also enable Einstein, the suggestions are enhanced by using shoppers’ search activity to learn the best search terms over time.

See [Update the Commerce Search Index](https://csqa5sb0.help.sfdc.sh/s/articleView?id=commerce.comm_search_index_build.htm) and [Enable Commerce Einstein](https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_deploy.htm&release=264.0.0&type=5 "Commerce Einstein features personalize shopper experiences, increase merchandiser productivity, and improve conversion. Enable Commerce Einstein so that merchandisers can turn on storefront activity tracking, turn on semantic search, and configure Einstein recommendations. Commerce Einstein deployment can take up to 24 hours to complete.")

## Search Considerations for Promotions in B2B Stores

Promotion tier pricing isn’t reflected in prices on the Search Results page. However, promotional pricing is reflected on other pages, such as the Product Details and Cart pages.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Promotions aren’t currently supported for D2C stores.

## Troubleshoot Translation and Localization Issues in B2B Stores

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note To get the best search results, make sure [Translation Workbench](https://help.salesforce.com/s/articleView?id=commerce.comm_translation_workbench.htm&type=5&language=en_US) and [Data Translation](https://help.salesforce.com/s/articleView?id=commerce.comm_enable_data_translation.htm&type=5&language=en_US) are enabled, and that [translations are defined](https://help.salesforce.com/s/articleView?id=commerce.comm_create_data_translation.htm&type=5&language=en_US) for all products and languages.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58200e194">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58200e197">Resolution</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d58200e194 ">Stemming isn’t working as expected. For example, different results appear when
              searching for “glove,” “gloves,” and “glove’s.”</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d58200e197 ">
              <p style="margin-bottom:0;">Go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Company Information</strong></span> and enable Data Translations.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d58200e194 ">Searching in a different language doesn’t yield the expected results.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d58200e197 ">Make sure that <a href="https://help.salesforce.com/s/articleView?id=commerce.comm_create_data_translation.htm&amp;type=5&amp;language=en_US" target="_blank"><u>translations are defined</u></a> for all
              products and languages. If you don’t define translations for all products in all
              languages enabled for the store, including the default language, the search returns
              products only when the customer searches for matching values in the product record
              detail.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d58200e194 ">After marking fields as filterable and updating the search index, the filters
              don't appear in the store.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d58200e197 ">
              <p style="margin-bottom:0;">Go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Company Information</strong></span> and enable Data Translations.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d58200e194 ">After adding a language and setting the user’s language to it, an error occurs
              when navigating to a category.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d58200e197 ">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_search_index_build.htm&amp;release=264.0.0&amp;type=5" title="Update your search index so that changes to your products appear on your search and category pages. You can manually update the index or turn on automatic system updates.">Update the Commerce search index</a>
                when you add new languages or translations to your store or product catalog.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d58200e194 ">Picklist values don't appear in the search results after creating a store in a
              different language than the org. </td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d58200e197 ">Make sure to provide translated values to your picklist if your store uses a
              different language than the default language of your org.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Before You Begin](https://help.salesforce.com/s/articleView?id=commerce.comm_search_prereq.htm&release=264.0.0&type=5 "Other features in your B2B Commerce store and in your Salesforce org can affect whether a product is discoverable.")