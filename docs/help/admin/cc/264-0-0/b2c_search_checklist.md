---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5cdb74d8354510da414963d0c3957e4eeba302e240220a516def054341a0bc3
title: Search Checklist for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_search_checklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_search_checklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed9d0e710e3f915ef992eea4364884a81bd241f5397b8320ddc5919c6e023d7c
description: The search checklist contains the tasks that can be performed to customize search in B2C Commerce. Outside of the basic search setup, most of these are optional but recommended.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Search Checklist for B2C Commerce

The search checklist contains the tasks that can be performed to customize search in B2C Commerce. Outside of the basic search setup, most of these are optional but recommended.

We also recommend reading the [B2C Commerce - Site Search Platform Adoption Playbook](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/Commerce_Cloud_Site_Search_Platform_Adoption_Playbook.pdf), designed to help you serve relevant side search results to increase revenue.

## Basic Search Setup

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113569e47">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113569e50">Role</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113569e53">Complete</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e47 ">
              <p> Configure the search pipeline and search templates. </p>
              <p style="margin-bottom:0;">If you’re using SiteGenesis as starting point of
                your application the search pipeline is already configured. See also
                <a href="https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-understanding-the-search-pipeline.html" target="_blank">Understanding the Search Pipeline</a> and <a href="https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/LegacyDeveloperDocumentation.pdf" target="_blank">SiteGenesis Application Search Implementation</a>.
              </p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e50 ">Developer</td>

            <td data-label="Complete" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e53 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e47 ">
              <p> &nbsp; <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_configure_searchable_attributes.htm&amp;release=264.0.0&amp;type=5" title="When a search query is entered in B2C Commerce, only product or content attributes that are configured as searchable attributes are searched, and only products or content assets that contain the search term in a searchable attribute are returned in search results. If the searched term is contained in an attribute that isn't a searchable attribute, the product isn't returned in the search results.">Configure Searchable Attributes</a>
              </p>
              <p style="margin-bottom:0;">To find products by an attribute, such as product name, make sure that
                the attribute is indexed and searchable.</p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e50 ">Merchant</td>

            <td data-label="Complete" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e53 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e47 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_setting_search_preferences.htm&amp;release=264.0.0&amp;type=5" title="The search preferences that you configure control how search behaves on your B2C Commerce instance. You can export these preferences.">Configure
                  Search Preferences</a>
              </p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e50 ">Merchant</td>

            <td data-label="Complete" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e53 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e47 ">
              <p style="margin-bottom:0;">
                Create
                a No Results Found Page
              </p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e50 ">Developer</td>

            <td data-label="Complete" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e53 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e47 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_updating_indexes.htm&amp;release=264.0.0&amp;type=5" title="If you change your B2C Commerce search configuration, rebuild the appropriate index to see the changes in your storefront.">Update Indexes</a>
              </p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e50 ">Merchant</td>

            <td data-label="Complete" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e53 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e47 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_search_index_rebuild_schedule.htm&amp;release=264.0.0&amp;type=5" title="Use an index schedule to rebuild an index automatically and regularly in B2C Commerce.">Configure
                  Index Rebuild Schedule</a>
              </p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e50 ">Merchant</td>

            <td data-label="Complete" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e53 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Configure How Products Are Found on the Site

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113569e207">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113569e210">Role</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113569e213">COMPLETE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e207 ">
              <p style="margin-bottom:0;"> &nbsp; <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_synonyms.htm&amp;release=264.0.0&amp;type=5" title="Synonyms are words or phrases that mean exactly or nearly the same as another word or phrase in B2C Commerce search. If a number of terms are defined as synonyms, then searching for one of those terms returns the results for all of the terms. You can also exclude specific synonyms using negative synonyms. Brand synonyms are automatically generated.">Configure Synonyms</a>
              </p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e210 ">Merchant</td>

            <td data-label="COMPLETE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e213 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e207 ">
              <p style="margin-bottom:0;"> &nbsp; <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_hypernyms.htm&amp;release=264.0.0&amp;type=5" title="A hypernym is a broad term for a group of B2C Commerce products. A hyponym is a term for an item in the group that the hypernym describes. A hypernym returns the results of all of its hyponyms, but the hyponyms only return their own results. Exclude specific hypernyms using negative hypernyms.">Configure Hypernyms and
                  Hyponyms</a>
              </p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e210 ">Merchant</td>

            <td data-label="COMPLETE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e213 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e207 ">
              <p style="margin-bottom:0;"> &nbsp; <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_common_phrases.htm&amp;release=264.0.0&amp;type=5" title="A common phrase is a search term with 2-5 words that are next to each other and in a specific order. Use common phrases to decrease noise in your search results and give B2C Commerce customers more targeted results for multi-word search queries.">Configure Common
                  Phrases</a>
              </p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e210 ">Merchant</td>

            <td data-label="COMPLETE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e213 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e207 ">
              <p style="margin-bottom:0;"> &nbsp; <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_compound_words.htm&amp;release=264.0.0&amp;type=5" title="A compound word is a query term that a customer can enter as a single term or a phrase. If a compound word appears in a search phrase as a single term, it's automatically split. B2C Commerce treats each part of the split word as a separate search term.">Configure Compound
                  Words</a>
              </p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e210 ">Merchant</td>

            <td data-label="COMPLETE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e213 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e207 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_stop_words.htm&amp;release=264.0.0&amp;type=5" title="Stop words aren’t indexed in B2C Commerce and therefore are ignored when they’re entered in a query. These are words that don't influence the result of a search query, such as articles and prepositions (a, an, the, in, on, for). This has a significant effect on the size of the index and the efficiency of the search result.">Configure Stop Words</a>
              </p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e210 ">Merchant</td>

            <td data-label="COMPLETE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e213 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e207 ">
              <p style="margin-bottom:0;">
                Exclude Specific Category Names from
                Indexing
              </p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e210 ">Merchant</td>

            <td data-label="COMPLETE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e213 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e207 ">
              <p style="margin-bottom:0;"> &nbsp; <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_catalog_level_search_refinement_definitions.htm&amp;release=264.0.0&amp;type=5" title="Search refinement definitions determine the selections shown in the B2C Commerce storefront search refinement list.">Configure Keyword Search Refinements</a>
              </p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e210 ">Merchant</td>

            <td data-label="COMPLETE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e213 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e207 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_creating_new_search_refinement_definitions.htm&amp;release=264.0.0&amp;type=5" title="Before creating search refinements, if you're refining by attribute values, make sure that the attribute has data and is indexed. To create search refinements for the keyword search, create them for the root category for the B2C Commerce storefront catalog.">Configure
                  Category Navigation Search Refinements</a>
              </p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e210 ">Merchant</td>

            <td data-label="COMPLETE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e213 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e207 ">
              <p style="margin-bottom:0;"> &nbsp; <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_search_suggestions.htm&amp;release=264.0.0&amp;type=5" title="When a B2C Commerce shopper starts to enter a search term on the storefront, the storefront application shows terms that can help complete the search. Depending on the configuration, search suggestions can range from being a simple list of related terms to being more complex and providing extra details.">Customize Search
                  Suggestions</a>
              </p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e210 ">Merchant</td>

            <td data-label="COMPLETE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e213 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e207 ">
              <p style="margin-bottom:0;">
                &nbsp;Create
                a Stemming Exception List
              </p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e210 ">Merchant</td>

            <td data-label="COMPLETE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e213 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Configure How Products Are Sorted in the Search Results

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113569e437">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113569e440">Role</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113569e443">COMPLETE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e437 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_creating_sorting_rules.htm&amp;release=264.0.0&amp;type=5" title="Implement personalized sorting rules within your B2C Commerce storefront.">Create Sorting
                  Rules</a>
              </p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e440 ">Merchant</td>

            <td data-label="COMPLETE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e443 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e437 ">
              <p style="margin-bottom:0;"> &nbsp; <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_creating_sorting_rules.htm&amp;release=264.0.0&amp;type=5" title="Implement personalized sorting rules within your B2C Commerce storefront.">Configure a
                  Default Sorting Rule for Results Returned by Keyword Search</a>
              </p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e440 ">Merchant</td>

            <td data-label="COMPLETE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e443 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e437 ">
              <p style="margin-bottom:0;"> &nbsp; <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_sorting_rules.htm&amp;release=264.0.0&amp;type=5" title="Use B2C Commerce sorting rules to control the order in which search results appear to help your customers quickly find the products they’re interested in.">Configure a Default
                  Sorting Rule for Results Returned by Navigating to Category Landing
                  Pages</a>
              </p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e440 ">Merchant</td>

            <td data-label="COMPLETE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e443 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e437 ">
              <p style="margin-bottom:0;"> &nbsp; <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_storefront_sorting_options.htm&amp;release=264.0.0&amp;type=5" title="B2C Commerce storefront sorting options are sorting rules that customers can apply to their search results. For example, if they want to reorder search results in terms of price, brand name, or release date.">Configure Storefront Sorting Rules that Customers Can Use to Sort the
                  Search Results</a>
              </p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e440 ">Merchant</td>

            <td data-label="COMPLETE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e443 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Configure How Products Are Found by External Search Engines

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113569e557">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113569e560">Role</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113569e563">COMPLETE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e557 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_hostname_alias.htm&amp;release=264.0.0&amp;type=5" title="A hostname alias is required to create short, meaningful URLs for external search engines to index. Assign at least one hostname alias that is the current hostname on which the B2C Commerce instance is running.">Configuring Host Aliases</a>
              </p>
              <p style="margin-bottom:0;">Create short, meaningful URLs for external search engines to index by
                assigning a short alias to a long hostname.</p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e560 ">Developer</td>

            <td data-label="COMPLETE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e563 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e557 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_seo_urls.htm&amp;release=264.0.0&amp;type=5" title="Optimizing site URLs for search engines improves user experience, rankings, linking functionality, and greatly increases site traffic.">Creating SEO URLs</a>
              </p>
              <p style="margin-bottom:0;">Use the URL Rules module to change the URLs for your site and add
                information that can improve your search rank.</p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e560 ">Merchant</td>

            <td data-label="COMPLETE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e563 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e557 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_generating_sitemaps.htm&amp;release=264.0.0&amp;type=5" title="Sitemaps are a standardized way to tell search engines about pages on your site that they can otherwise miss during their normal crawling process.">Generating Sitemaps</a>
              </p>
              <p style="margin-bottom:0;">Create sitemaps for external search engines to improve freshness and
                completeness of data indexed by search engines.</p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e560 ">Developer</td>

            <td data-label="COMPLETE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e563 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e557 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_generating_a_robots_txt_file.htm&amp;release=264.0.0&amp;type=5" title="To create a robots.txt for one or more sites individually, use Business Manager. This robots.txt file is served to any requesting crawlers from the application server. It's stored as a site preference and can be replicated from one instance to another.">Generating a Robots.txt File</a>
              </p>
              <p style="margin-bottom:0;">Add a robots.txt file to control portions of the site you don't want
                search engines to index. This can include non-html resources that can
                cause problems with indexing.</p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e560 ">Developer</td>

            <td data-label="COMPLETE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e563 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e557 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_url_redirects.htm&amp;release=264.0.0&amp;type=5" title="During the initial transition between an existing site and a new B2C Commerce store, consider creating 301 redirects from the old site to the new site. Over time, create redirects from one page or URL to another.">Creating URL
                  Redirects</a>
              </p>
              <p style="margin-bottom:0;">Add redirects from a legacy platform or redirect from an old Salesforce
                B2C Commerce category to a new category.</p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e560 ">Merchant</td>

            <td data-label="COMPLETE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e563 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Improve and Troubleshoot Search

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113569e702">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113569e705">Role</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113569e708">COMPLETE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e702 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshooting_search_results.htm&amp;release=264.0.0&amp;type=5" title="When configuring B2C Commerce search and navigation for your storefront, itʼs important to troubleshoot your search results frequently. Consider things like queries, indexes, stemming, performance, availability ranking, and how you configure your products.">Troubleshoot Search</a>
              </p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e705 ">Merchant</td>

            <td data-label="COMPLETE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e708 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e702 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_using_search_analytics.htm&amp;release=264.0.0&amp;type=5" title="Use B2C Commerce Analytics for monitoring and analyzing search results as an important part of merchandising. Identify when customers are getting no results for searches to uncover emerging market trends. Identify successful searches and determine how many are converting to orders, to see whether you’re stocking what customers want. You can also see whether key words associated with promotions or marketing are used, to determine the success of particular campaigns.">Use Search
                  Analytics</a>
              </p>
            </td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e705 ">Merchant</td>

            <td data-label="COMPLETE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113569e708 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>