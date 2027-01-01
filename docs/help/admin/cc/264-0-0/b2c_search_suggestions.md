---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cb5d47e8d8045e0ed5b358e32ec4e89546e6bd22a1b42d5dfe45ec9e6be6a94
title: Search Suggestions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_search_suggestions.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_search_suggestions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29a23b440d1b34527e12d2850cb7b647d491ebd22662be36f7cb9fd9f0c08996
description: When a B2C Commerce shopper starts to enter a search term on the storefront, the storefront application shows terms that can help complete the search. Depending on the configuration, search suggestions can range from being a simple list of related terms to being more complex and providing extra details.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Search Suggestions

When a B2C Commerce shopper starts to enter a search term on the storefront, the storefront application shows terms that can help complete the search. Depending on the configuration, search suggestions can range from being a simple list of related terms to being more complex and providing extra details.

The ‘Search-As-You-Type’ feature isn’t controlled by a preference.

To enable Search Autocorrections: click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then navigate to **site** | **Merchant Tools** | **Search** | **Search Preferences** and select **Search Autocorrections**.

When enabled, the spelling of the words in the user's search phrase are automatically corrected or completed before the actual search is executed. When disabled, the terms in the user's search phrase aren’t corrected or completed.

Obtain a corrected and completed version of the phrase using the `Did You Mean` option.

Set the minimum number of characters for the suggestion length at, **site** | **Merchant Tools** | **Search** | **Search Indexes** | **Language Options**.

## Search Suggestion Types

If the shopper selects a category or subcategory in the top or left pane of the storefront, the returned suggestions, spelling corrections, and completed terms are all specific to selected category or subcategory. Search filtering by category is available for product, brand, and category suggestions. Content and suggest phrases aren’t category-specific.

Your storefront application can suggest the following types of content:

- Additional phrases
- Categories
- Brand names
- Products
- Content

List suggestion types by group and link to specific landing pages. For example, when the shopper clicks a suggested category, the respective category landing page opens. When the shopper clicks a suggested phrase, a text search is performed using that phrase. When the shopper clicks a brand name, the brand landing page opens.

Show category, product, and content suggestions with additional information, such as an images, a product category, or a price.

The shopper's search phrase is matched anywhere in the searchable content. For example, when a shopper enters shoe into the search box, a product `red sport shoes` is suggested.

Linguistic search rules such as synonyms and stopwords are also considered when searching for relevant suggestions. Search phrases are automatically corrected and completed, resulting in suggestions that are more relevant.

## B2C Commerce Einstein Search Recommendations

B2C Commerce Einstein can improve searches with personalized type-ahead guidance.  When enabled, this feature provides AI-driven autocorrection and term completion.

For information about Einstein Search Recommendations and how to enable it, see [Commerce Cloud Einstein Search Recommendations](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_search_recommendations.htm&release=264.0.0&type=5 "Turn on B2C Commerce Einstein Search Recommendations in Search Preferences to give shoppers personalized, real-time type-ahead guidance.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The suggestion term blocklist does not affect Einstein search recommendations, and they aren’t guaranteed to yield results.

## Simple Search Suggestions

For simple search term suggestions, the search field provides a list of up to 10 terms that help complete the query. The list of provided terms updates with each letter the shopper types into the search field. The search query uses any suggestion the shopper selects.

## Search Suggestions Terms

Search entries and suggestions are case insensitive. That is, entering a search term in either upper or lower case doesn’t affect what search suggestions appear. In addition, search suggestions always appear in lower case to avoid duplicates based on capitalization.

When creating suggestions, keep the following in mind:

- If both singular and plural values are added when creating suggestions, the singular value is treated as a duplicate and only the plural form of the suggestion appears. For example, even if you create `blouses` and `blouse` as search suggestions, only `blouses` appears as a suggestion.
- If the plural form of the word has a different stem, both words appear as suggestions. For example, `scarf` and `scarves`.
- If you add only the singular form of a word as a suggestion, only that form appears as a suggestion.

All characters are retained from category names for search suggestions, including hyphens and ampersands. The full name of categories and brands always appears in the search suggestion.

B2C Commerce automatically includes the following in the Suggest index:

- All brand names for all products in the storefront catalog
- All display names of all categories from the site's storefront catalog

You can also add terms or prevent terms from being suggested using the Search Suggestion feature in Business Manager. For example, add `fringe` as a suggestion for a new line of clothing, or add `Adult Videos` to the blocklist to prevent it from appearing in suggestions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The suggestion term blocklist affects only suggested terms.

German umlaut and eszett characters (ü, ß) and standard replacement characters (ue, ss) are supported. Search suggestions appear as they’re stored in the product catalog. For example, whether you enter träger or traeger, you see `trägertops` and `träger-tops` as suggestions for both.

## Hit Count

Beside each search term, the shopper sees a hit count. The hit count indicates the number of products or articles that search has found in the storefront. Suggestions are sorted by hit count.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The hit count doesn't consider the availability of the product, so it's possible for customers to click suggestions for products that are currently out of stock.

If you take products that are unavailable offline and rebuild the Suggest Index, these hits disappear. You can also customize the no results page to indicate that the selected product is out of stock and suggest alternatives. If you don't want to show the hit count, a developer can alter the Internet Store Markup Language (ISML) template to remove the hit count.

## Search Suggestion Limitations

To help improve performance, the suggestion index includes these term limitations.

- Suggestions that don't provide results aren’t included.
- Query results with more than 50 characters aren’t included.
- When adding a custom search suggestion, the term must appear in indexed catalog data. Providing search suggestions for indexed content data is not currently supported.
- Term completion and auto correction is skipped if the search phrase includes wild-card phrases, negative phrases, or quoted phrases.

## Differences Between Simple and Enhanced Search

This table calls out differences between simple and enhanced search term completion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.5423197492163%">
          <col style="width:31.34796238244514%">
          <col style="width:35.10971786833856%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d264124e309">Term Completion Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d264124e312">Simple Search</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d264124e315">Enhanced Search</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Term Completion Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d264124e309 ">Category, brand, and extra phrase support</td>

            <td data-label="Simple Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d264124e312 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/checkmark_16x16.png" alt="Checkmark"></div>
            </td>

            <td data-label="Enhanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d264124e315 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/checkmark_16x16.png" alt="Checkmark"></div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Term Completion Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d264124e309 ">Product and content page support</td>

            <td data-label="Simple Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d264124e312 ">&nbsp;</td>

            <td data-label="Enhanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d264124e315 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/checkmark_16x16.png" alt="Checkmark"></div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Term Completion Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d264124e309 "><code>Search as you type</code> support for products, content,
              categories, and brands</td>

            <td data-label="Simple Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d264124e312 ">&nbsp;</td>

            <td data-label="Enhanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d264124e315 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/checkmark_16x16.png" alt="Checkmark"></div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Term Completion Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d264124e309 ">Match support</td>

            <td data-label="Simple Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d264124e312 ">
              <p>Whole phrase match</p>
              <p style="margin-bottom:0;">For example, suggests <code>digital
                              camera</code> when shopper types <code>digit</code>, but not
                when shopper types <code>camera</code>.</p>
            </td>

            <td data-label="Enhanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d264124e315 ">
              <p>Independent word match</p>
              <p style="margin-bottom:0;">For example, suggests <code>digital
                              camera</code> when the shopper enters
                <code>camera</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Term Completion Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d264124e309 ">
              <p>Hit count provided</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Hit counts are precalculated and can be outdated.</div>
                  </div>
                </div>
              </div>
            </td>

            <td data-label="Simple Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d264124e312 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/checkmark_16x16.png" alt="Checkmark"></div>
            </td>

            <td data-label="Enhanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d264124e315 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Term Completion Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d264124e309 ">
              <p>Autocorrection and autocompletion support</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> For example, both terms of the input text, <code>digit
                                 cam</code> auto-complete to<code> digital
                              camera</code>.</div>
                  </div>
                </div>
              </div>
            </td>

            <td data-label="Simple Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d264124e312 ">&nbsp;</td>

            <td data-label="Enhanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d264124e315 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/checkmark_16x16.png" alt="Checkmark"></div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Term Completion Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d264124e309 ">All standard features used for storefront search are used for enhanced
              search suggest, such as compound words, stop words, and sorting
              rules.</td>

            <td data-label="Simple Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d264124e312 ">&nbsp;</td>

            <td data-label="Enhanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d264124e315 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/checkmark_16x16.png" alt="Checkmark"></div>
            </td>

          </tr>
        </tbody>
      </table>