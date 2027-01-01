---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf8ab30c2e83deb13b7910ac03a1684b2110c37097d017aec7373306ee4c2cbe
title: Search Analytics Calculated Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_es_SA_CI_Maps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_es_SA_CI_Maps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a320e1bcee683527ed90758989b9a3550fbd6f7c03b22ac242a61281ec99793
description: Search Analytics provides calculated insights (CIs) containing metrics about queries, articles, and interactions. Each CI is created with data model objects (DMOs). These tables contain the relationships between the CIs and DMOs.
products:
  - Cross Cloud
release: "264"
---
# Search Analytics Calculated Insights

Search Analytics provides calculated insights (CIs) containing metrics about queries, articles, and interactions. Each CI is created with data model objects (DMOs). These tables contain the relationships between the CIs and DMOs.

## Search Analytics CIs

In orgs created before Spring ’25, there are two versions of some Search Analytics CIs. The Search Analytics dashboards use the latest version. If you don’t use the previous CI versions in custom dashboards, you can remove them. If you accidentally remove a new CI version, you can get it back by turning off the Search Analytics feature on the Einstein Search Settings page and then turning it back on.

Orgs created after Spring ’25 have only the latest version of the Search Analytics CIs. Use this table to understand the Search Analytics CIs available in your org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38995e49">Calculated Insight Before Spring ’25</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38995e52">Calculated Insight after Spring ’25</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38995e55">Data Model Objects (DMOs)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e49 ">Article Interaction per Search Feature</td>

            <td data-label="Calculated Insight after Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e52 ">Daily Article Interaction per Feature</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e55 ">
              <ul>
                <li> Search Results </li>

                <li> Search Interactions </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e49 ">Article Search per Search Feature</td>

            <td data-label="Calculated Insight after Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e52 ">Daily Article Search per Feature</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e55 ">Search Results</td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e49 ">Average Interactions by Type per Article</td>

            <td data-label="Calculated Insight after Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e52 ">Avg Interactions per Type in Range</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e55 ">
              <ul>
                <li> Search Results </li>

                <li>Search Interactions</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e49 ">Average Interactions for All Articles</td>

            <td data-label="Calculated Insight after Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e52 ">Avg Interactions in Range</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e55 ">
              <ul>
                <li> Search Results </li>

                <li> Search Interactions </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e49 ">Average Interactions per Article</td>

            <td data-label="Calculated Insight after Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e52 ">Avg Interactions per Article in Range</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e55 ">
              <ul>
                <li>Search Results</li>

                <li>Search Interactions</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e49 ">Interactions per Article</td>

            <td data-label="Calculated Insight after Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e52 ">Daily Interactions per Article</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e55 ">
              <ul>
                <li>Search Results</li>

                <li>Search Interactions</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e49 ">Interactions per Query</td>

            <td data-label="Calculated Insight after Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e52 ">Daily Interactions per Query</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e55 ">
              <ul>
                <li>Search Queries</li>

                <li>Search Results</li>

                <li>Search Interactions</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e49 ">Interactions per Search Feature</td>

            <td data-label="Calculated Insight after Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e52 ">Interactions per Search Feature</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e55 ">
              <ul>
                <li>Search Results</li>

                <li>Search Interactions</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e49 ">Mean Reciprocal Rank by Article</td>

            <td data-label="Calculated Insight after Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e52 ">Mean Reciprocal Rank by Article in Range</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e55 ">
              <ul>
                <li>Search Results</li>

                <li>Search Interactions</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e49 ">Mean Reciprocal Rank by Article per Platform</td>

            <td data-label="Calculated Insight after Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e52 ">MRR by Article per Platform in Range</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e55 ">
              <ul>
                <li>Search Queries</li>

                <li>Search Results</li>

                <li>Search Interactions</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e49 ">Most Searched Queries</td>

            <td data-label="Calculated Insight after Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e52 ">Daily Most Searched Queries</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e55 ">Search Queries</td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e49 ">Number of Daily Queries per Platform</td>

            <td data-label="Calculated Insight after Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e52 ">Number of Daily Queries per Platform</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e55 ">Search Queries</td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e49 ">Queries per Search Feature</td>

            <td data-label="Calculated Insight after Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e52 ">Queries per Search Feature</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e55 ">Search Results</td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e49 ">Query Interaction Insights</td>

            <td data-label="Calculated Insight after Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e52 ">Query Interaction Insights</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e55 ">
              <ul>
                <li>Search Queries</li>

                <li>Search Results</li>

                <li>Search Interactions</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e49 ">Query Result Insights</td>

            <td data-label="Calculated Insight after Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e52 ">Query Result Insights</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e55 ">Search Queries</td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e49 ">Search Answers Coverage</td>

            <td data-label="Calculated Insight after Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e52 ">Search Answers Coverage</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e55 ">
              <ul>
                <li>Search Results</li>

                <li>Search Queries</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e49 ">Search Answers Frequency</td>

            <td data-label="Calculated Insight after Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e52 ">Search Answers Daily Frequency</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e55 ">
              <ul>
                <li>Search Results</li>

                <li>Search Queries</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e49 ">Search Answers Precision</td>

            <td data-label="Calculated Insight after Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e52 ">Search Answers Precision</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e55 ">
              <ul>
                <li>Search Results</li>

                <li>Search Interactions</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e49 ">Search Answers Reactions</td>

            <td data-label="Calculated Insight after Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e52 ">Search Answers Reactions</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e55 ">
              <ul>
                <li>Search Results</li>

                <li>Search Interactions</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Search Analytics User Insights CIs

These additional CIs are available when your org includes user data in Search Analytics.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38995e454">Calculated Insight Before Spring ’25</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38995e457">Calculated Insight After Spring ’25</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38995e460">Data Model Objects (DMOs)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e454 ">Daily Impressions per User</td>

            <td data-label="Calculated Insight After Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e457 ">Daily Impressions per User</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e460 ">
              <ul>
                <li>Search Results</li>

                <li>Search Queries</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e454 ">Daily Interactions per User</td>

            <td data-label="Calculated Insight After Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e457 ">Daily Interactions per User</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e460 ">
              <ul>
                <li>Search Queries</li>

                <li>Search Results</li>

                <li>Search Interactions</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e454 ">Daily Queries per User</td>

            <td data-label="Calculated Insight After Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e457 ">Daily Queries per User</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e460 ">
              <ul>
                <li>Search Results</li>

                <li>Search Queries</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculated Insight Before Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e454 ">Daily Users</td>

            <td data-label="Calculated Insight After Spring ’25" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e457 ">Daily Users</td>

            <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="vertical-align:top;" headers="d38995e460 ">
              <ul>
                <li>Search Results</li>

                <li>Search Queries</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>