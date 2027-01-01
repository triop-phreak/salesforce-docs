---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84b08bfe593b5209e06fea3c2c572a3c292755fb54c12152a155aeedf254eea6
title: Set Search Preferences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_setting_search_preferences.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_setting_search_preferences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 226302cd36bd3c051415ab9c9d275f3d8604fa72c86be2a50da61b0045aa88d8
description: The search preferences that you configure control how search behaves on your B2C Commerce instance. You can export these preferences.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Search Preferences

The search preferences that you configure control how search behaves on your B2C Commerce instance. You can export these preferences.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Search** | **Search Preferences**.
2. On the Search Preferences page, select your instance type: Sandbox/Development, Staging, or Production.
3. In the **Availability Settings** section:
    1. To hide products that aren’t available, select **Show Orderable Products Only**.
        
        You can also set **Show Orderable Products Only** at the Product Level.
    2. To set the availability threshold below which B2C Commerce ranks products lower, enter a value in **Availability Low Ranking Threshold**. B2C Commerce moves lower-ranked products to the end of the search results. For example, with a value of 0.3, B2C Commerce moves all products with availability of 0.3 or less to the end of the search results.
        
        B2C Commerce ranks products at query time instead of index-building time. Therefore, a change to a rule or threshold takes effect immediately. B2C Commerce doesn’t sort results by availability. Instead, it shifts products according to sorting criteria. You can control the priority of Availability Ranking and any other sorting criteria in the storefront. To control the priority, use the Sorting Configuration to change the predefined order of possible sorting conditions.
4. In the Search Settings section:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d115262e132">Setting</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d115262e135">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e132 ">
                  <p style="margin-bottom:0;">To turn on personalized search query correction that uses Einstein AI, select
                    <strong class="uicontrol">Einstein Search Recommendations</strong>.
                  </p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e135 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e132 ">
                  <p style="margin-bottom:0;">To ignore leading zeros for all searchable attributes, such as product IDs,
                    select <strong class="uicontrol">Ignore Leading Zeros</strong>.</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e135 ">
                  <p>For example, when this setting is turned on, searching for
                    <kbd>8234</kbd> or <kbd>008234</kbd> finds
                    <code>008234</code>. When this setting is turned off, leading zeros are part of the search term. For example, only
                    <kbd>008234</kbd> finds <code>008234</code>, an exact
                    match.
                  </p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> To activate this setting, rebuild the product catalog.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e132 ">
                  <p style="margin-bottom:0;">To make regional linguistic search rules available for a language locale,
                    select <strong class="uicontrol">Dictionary Locale Fallback</strong>. Linguistic search rules include stop words, category name exclusions, synonyms,
                    hypernyms, compound words, common phrases, search suggestions, and stemming
                    exceptions. When you select this setting, B2C Commerce applies the rules to the related region locales (en_US). It also applies the linguistic rules defined
                    for the region locale itself.</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e135 ">
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                        <p>Locale fallback in the Search Dictionaries module works only from country
                          locale to language locale, such as en_GB to en. Fallback from a language locale to the default locale is <em>not</em> available for Search Dictionaries.</p>
                      </div>
                    </div>
                  </div>
                  <p style="margin-bottom:0;">Each page of an affected search rule shows a message that indicates this
                    setting. To have a region locale use only its own linguistic rules, turn off this setting.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e132 ">
                  <p style="margin-bottom:0;">To automatically correct or complete search terms before B2C Commerce runs the search, select <strong class="uicontrol">Search Autocorrections</strong>.</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e135 ">
                  <p>A spell-corrected or completed version of the search phrase can appear as
                    <code>Did You Mean</code> regardless of this setting.
                  </p>
                  <p style="margin-bottom:0;">When this setting is turned off, search terms aren’t corrected or completed.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e132 ">
                  <p style="margin-bottom:0;">The <strong class="uicontrol">Search Suggestions</strong> setting is deprecated.&nbsp;Enhanced search suggestion is always on, and you can't turn it on or off with this preference.</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e135 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e132 ">
                  <p style="margin-bottom:0;">Select <strong class="uicontrol">Search Redirect Keyword Rules</strong> to use expanded match types: <code>Exact</code> (same as Disabled), <code>Phrase</code>, <code>Broad</code>, and <code>Negative</code>.</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e135 ">
                  <p style="margin-bottom:0;">To use exact match, turn off this setting (the default).</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e132 ">
                  <p style="margin-bottom:0;">To add promotion IDs for searchable promotions to the product index, select <strong class="uicontrol">Include Promotion IDs in the Product Index</strong>.</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e135 ">
                  <p style="margin-bottom:0;">See <a href="https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-promotions-for-developers.html#apis-for-promotions" target="_blank">APIs for Get Promotion Products</a> for additional information.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e132 ">
                  <p style="margin-bottom:0;">To merge Variation Groups, select <strong class="uicontrol">Merged Variation Groups Display Mode</strong>.</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e135 ">
                  <p style="margin-bottom:0;">Variation Groups appear as individual search hits in the storefront search.
                    When a search returns many individual products, this setting shows all Variation Groups merged as the base product in the search results.</p>
                </td>

              </tr>
            </tbody>
          </table>
5. In the Notification Settings for Search Indexer section:
    1. To notify the specified users when the number of indexing errors exceeds the threshold after indexing, select **Notification Email**.
    2. In the Indexing Error Threshold field, enter the number of indexing errors that triggers the notification.
    3. In the Email to Addresses field, enter one or more comma-separated email addresses for the notification.
        
        If you configure at least one email address, B2C Commerce sends a notification email to that address when it finds unbucketed refinement values during indexing.
6. In the Notification Settings for Unbucketed Refinement Values section:
    1. To notify the specified users about unbucketed refinement values, select **Notification Email**.
    2. In the Email to Addresses field, enter one or more comma-separated email addresses for the notification.
        
        A new product import can bring in refinement attributes that existing bucketing rules don’t cover. When products with unbucketed values appear on the storefront, they can confuse customers and degrade the storefront experience. This setting helps merchants identify these unbucketed values before they appear on the storefront.
        
        If you configure at least one email address, B2C Commerce sends a notification email to that address when it finds unbucketed refinement values during indexing.
        
        Don't turn on this setting on a Production instance.
7. In the Notification Settings for Search Dictionary section:
    1. To notify the specified users about new search dictionaries, select **Notification Email**.
    2. In the Email to Addresses field, enter one or more comma-separated email addresses for the notification.
8. Click **Apply** to save your changes or **Reset** to revert to the previous settings.

You can configure the search suggest and search auto correct settings in multiple ways, with different results. The examples in this table come from spelling suggestion examples that use SiteGenesis.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d115262e426">Search Suggestions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d115262e429">Search Auto Correct</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d115262e432">Storefront - Enhanced Search Suggest</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d115262e435">Results</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Search Suggestions" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e426 ">Enabled or Disabled</td>

            <td data-label="Search Auto Correct" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e429 ">Enabled</td>

            <td data-label="Storefront - Enhanced Search Suggest" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e432 ">Enabled</td>

            <td data-label="Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e435 ">See spelling suggestion examples</td>

          </tr>
          <tr class="">
            <td data-label="Search Suggestions" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e426 ">Enabled or Disabled</td>

            <td data-label="Search Auto Correct" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e429 ">Enabled</td>

            <td data-label="Storefront - Enhanced Search Suggest" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e432 ">Disabled</td>

            <td data-label="Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e435 ">
              <p>Performs no Search Suggest</p>
              <p style="margin-bottom:0;">Auto spells corrected search results</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Search Suggestions" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e426 ">Enabled or Disabled</td>

            <td data-label="Search Auto Correct" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e429 ">Disabled</td>

            <td data-label="Storefront - Enhanced Search Suggest" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e432 ">Disabled</td>

            <td data-label="Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e435 ">Opens No Search Results page</td>

          </tr>
          <tr class="">
            <td data-label="Search Suggestions" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e426 ">Enabled or Disabled</td>

            <td data-label="Search Auto Correct" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e429 ">Disabled</td>

            <td data-label="Storefront - Enhanced Search Suggest" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e432 ">Enabled</td>

            <td data-label="Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d115262e435 ">
              <p>Search suggestion performs auto spell-correct</p>
              <p style="margin-bottom:0;">Opens No Search Results page</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Search and Navigation for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_search_overview.htm&release=264.0.0&type=5 "Use B2C Commerce to control how customers find your products on your own site and through external search engines, such as Google.")