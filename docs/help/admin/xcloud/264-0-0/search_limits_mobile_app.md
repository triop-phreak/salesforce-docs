---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e01c75725e18b0ba6e42b083dd97b7d5528394a7e9853d539b4ac188958b248
title: How Is Search Different in the Salesforce Mobile App?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/search_limits_mobile_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.search_limits_mobile_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f174aa3eee312126d66199fe68858fcda8b9ace3350bf335621569efef781d54
description: Not every Lightning Experience feature is available in the Salesforce mobile app. Find out what’s different and not available when you search across a Salesforce org.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# How Is Search Different in the Salesforce Mobile App?

Not every Lightning Experience feature is available in the Salesforce mobile app. Find out what’s different and not available when you search across a Salesforce org.

Global search in the Salesforce mobile app uses the same search index as Lightning Experience and Salesforce Classic, so you always search the same data. You also see the same set of recently accessed records in instant results. The search scope (the list of objects you use the most) influences search results, but some standard objects aren't available in the Salesforce mobile app. You don’t always see the same search results. Also, the scope for mobile searches and the desktop is independent, so searches on one platform don’t affect the results you see on the other. And the global search interface is different, so there are visual and navigational differences to consider.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.50537634408602%">
          <col style="width:78.49462365591397%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Search Features</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">The Salesforce mobile app supports personalization, natural language search, and
              recommended results.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Instant Results</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Instant results show in a dropdown menu below the search box. They include
                  recent items and matching records. Only recent items found in Instant Search
                  includes a secondary field from search layouts. The other matching records will
                  not include a secondary field. If you don’t see a record in instant results,
                  perform a full search by tapping the Search for option.</li>

                <li>The mobile app doesn’t support actionable instant results.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Search Results</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>For Salesforce for iOS, global search returns results for the first 155
                  characters of your search term. Feed search returns results for the first 100
                  characters. For Salesforce for Android, search returns results for the entire
                  search term, regardless of the number of characters.</li>

                <li>External results for federated search objects aren’t available. However, you can add
                  custom objects created for federated search to the navigation menu.</li>

                <li>List views aren’t included in search results.</li>

                <li>Full search results, which you see when you enter text in the search bar then tap
                  <strong class="uicontrol">Search</strong> or the <strong class="uicontrol">Search for</strong> option, show Top
                  Results. Top Results lists the top three records for the objects you use the most. Results
                  are grouped by object and sorted by relevance.
                </li>

                <li>To view results for specific objects, tap the object name in the search scope bar
                  beneath the search box.</li>

                <li>You can’t sort search results.</li>

                <li>You can't filter search results. Search filters that are added to URLs are also
                  unsupported.</li>

                <li>Global search allows you to infinitely scroll through results across all objects.</li>

                <li>Search results show the first five fields from the search layout.</li>

                <li>The Recommended Results is highlighted at the top of the search results, but record
                  previews and actions aren't available.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Lookup Searchers</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Salesforce mobile app supports lookups. The lookup experience can vary
              depending on which feature that you’re using, so review the documentation for the
              feature.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Chatter Feed Searches</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Use the Chatter feed search and not the global search. Global search doesn't find
              information in feeds.</td>

          </tr>
        </tbody>
      </table>