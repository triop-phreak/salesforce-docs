---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 242c3a39102f544dcd70f5c6f2298f05e2c26549ee351443a3eb7f66b097d3b7
title: How Is Search Different in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/search_desktop_mobile_comp.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.search_desktop_mobile_comp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 812b231bd6b78fc4a4468f15e0549a394bd746fabe597787d58779094d0caaaa
description: Global search in Lightning Experience and Salesforce Classic uses the same search index, so you're always searching the same data. You see the same set of recently accessed records in instant results. The search scope (the list of objects you use the most) influences search results, but some standard objects aren't available in Lightning Experience. You don’t always see the exact same search results. Lastly, the global search interface is different between these experiences, so there are visual and navigational differences to consider.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# How Is Search Different in Salesforce Classic

Global search in Lightning Experience and Salesforce Classic uses the same search index, so you're always searching the same data. You see the same set of recently accessed records in instant results. The search scope (the list of objects you use the most) influences search results, but some standard objects aren't available in Lightning Experience. You don’t always see the exact same search results. Lastly, the global search interface is different between these experiences, so there are visual and navigational differences to consider.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/articleView?id=overview_edition_lex_only.htm&amp;type=5&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Available in: all editions except <strong>Database.com</strong></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note Although small differences in the order of search results can occur, you’re still searching the same set of data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:38.038277511961724%">
        <col style="width:23.923444976076556%">
        <col style="width:38.038277511961724%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44107e68">Feature</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44107e71">Lightning Experience</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44107e74"> Salesforce Classic</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d44107e68 ">Access Search</td>

          <td data-label="Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d44107e71 ">Search box in the header.</td>

          <td data-label="Salesforce Classic" class="slds-cell-wrap" style="vertical-align:top;" headers="d44107e74 ">Search box in the header.</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d44107e68 ">Instant Results When Search Box Is Selected</td>

          <td data-label="Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d44107e71 ">You see a list of your most recently used records across all objects.</td>

          <td data-label="Salesforce Classic" class="slds-cell-wrap" style="vertical-align:top;" headers="d44107e74 ">Not available. Start typing to see instant results.</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d44107e68 ">Instant Results as You Type</td>

          <td data-label="Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d44107e71 ">The characters you type filter the list of most recently used records. As you type, the
            list also starts showing matching records across multiple objects that you haven't accessed
            recently.</td>

          <td data-label="Salesforce Classic" class="slds-cell-wrap" style="vertical-align:top;" headers="d44107e74 ">The characters you type filter the list of most recently used records.</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d44107e68 ">Full Search Results</td>

          <td data-label="Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d44107e71 ">
            <p>You see <strong class="uicontrol">Top Results</strong>, which lists the top results for your most
              frequently used objects. Change the object to see more results.</p>
            <p style="margin-bottom:0;">Results are sorted by
              relevance.</p>
          </td>

          <td data-label="Salesforce Classic" class="slds-cell-wrap" style="vertical-align:top;" headers="d44107e74 ">
            <p>You see the top 5 records for each of your most recently used objects.</p>
            <p style="margin-bottom:0;">Results are
              grouped by object and sorted by relevance.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d44107e68 ">Sorting and Filtering Results </td>

          <td data-label="Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d44107e71 ">
            <p>You can sort results by column heading or by using the sort menu.</p>
            <p style="margin-bottom:0;">You can filter
              results for some objects.</p>
          </td>

          <td data-label="Salesforce Classic" class="slds-cell-wrap" style="vertical-align:top;" headers="d44107e74 ">
            <p>You can sort results by column heading.</p>
            <p style="margin-bottom:0;">If enabled by your admin, filtering is also
              available.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d44107e68 ">Chatter Feed Search</td>

          <td data-label="Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d44107e71 ">From the search results page, select <strong class="uicontrol">Chatter</strong> in the sidebar to
            see results from the All Company Feed.</td>

          <td data-label="Salesforce Classic" class="slds-cell-wrap" style="vertical-align:top;" headers="d44107e74 ">From the search results page, use <strong class="uicontrol">Search Feeds</strong> to see Feed
            updates from everything at your company.</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d44107e68 ">Search Term Characters</td>

          <td data-label="Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d44107e71 ">Returns results for the first 100 characters of your search term.</td>

          <td data-label="Salesforce Classic" class="slds-cell-wrap" style="vertical-align:top;" headers="d44107e74 ">
            <p><strong class="uicontrol">Sidebar and Advanced</strong>: Returns results for the first 80 characters
              of your search term.</p>
            <p style="margin-bottom:0;"><strong class="uicontrol">Global</strong>: Returns results for the first 100 characters of your search
              term.</p>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Common Einstein Search Cases](https://help.salesforce.com/s/articleView?id=ai.search_common_situations.htm&type=5&language=en_US)