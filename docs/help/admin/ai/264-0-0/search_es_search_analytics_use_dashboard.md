---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f162c82c22dbf9833e0ad66b78a529ce09533543cbdef84fc75e0ff0a79450a
title: Understand the Search Analytics Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_es_search_analytics_use_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_es_search_analytics_use_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4127c0df3d135588bbd98bd20d91610b7fa80d824a1899cfd3a02226b5abaee9
description: Explore the components in the Search Analytics Dashboard, including the data model objects (DMOs) and calculated insights (CIs) that power the data and what each chart or table shows.
products:
  - Cross Cloud
release: "264"
---
# Understand the Search Analytics Dashboard

Explore the components in the Search Analytics Dashboard, including the data model objects (DMOs) and calculated insights (CIs) that power the data and what each chart or table shows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: CRM Analytics and <strong>All Editions</strong> supported by Data Cloud. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;type=5&amp;language=en_US" target="_blank">Data Cloud edition availability.</a> Search Analytics isn't available in Government Cloud.</td></tr></tbody></table>

![Search Analytics dashboard showing each section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/es_search_analytics_dashboard_254.png)

The Search Analytics Dashboard breaks down results into five sections:

- Queries (1)
- Results (2)
- Interactions (3)
- Search Answers (4)
- Search Features (5)

To see all components in each section, click Show More. To return to the main dashboard, click X in the top right corner.

While you can’t update or modify the Search Analytics Dashboard, you can clone it and edit the copy. You can also build custom reports and dashboards using the Search Analytics DMOs and CIs and your Search Analytics data. See [Data Cloud Reports and Dashboards](https://help.salesforce.com/s/articleView?id=data.datacloud_reports_dashboards_overview.htm&type=5&language=en_US).

## Queries

In addition to these components, the Queries section also shows the total number of queries.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20295e110">Component Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20295e113">Source of the Data</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20295e116">Information Included</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e110 ">Queries per Day</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e113 ">Search Queries DMO</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e116 ">
              <p>Chart of the number of queries per day.</p>
              <ul>
                <li>X-Axis: Query Date (YYYY-MMM-DD)</li>

                <li>Y-Axis: Number of Queries</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e110 ">Most Searched Queries</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e113 ">Daily Most Searched Queries CI</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e116 ">Table of query text and the total number of times it was searched.</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e110 ">Number of Queries by Search Object Scope per Day</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e113 ">Search Queries DMO</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e116 ">
              <p>Chart of the number of search queries by search object scope. Search object scope
                indicates the object selected as the scope for the search, such as Account, Case,
                Lead, and so on. </p>
              <ul>
                <li>X-Axis: Query Date (YYYY-MMM-DD)</li>

                <li>Y-Axis: Number of Queries</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e110 ">Number of Queries by Search Channel per Day</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e113 ">Number of Queries per Search Feature component</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e116 ">
              <p>Graph plot of the number of search queries by search channel or platform per day.
                Platforms include Experience Cloud, Global Search, and Knowledge Search Sidebar in
                Case Page.</p>
              <ul>
                <li>X-Axis: Query Date (YYYY-MMM-DD)</li>

                <li>Y-Axis: Number of Queries</li>

                <li>Grouping: Platform</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Results

In addition to these components, the Results section also shows the total number of search results.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20295e236">Component Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20295e239">Source of the Data</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20295e242">Information Included</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e236 ">Results per Day</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e239 ">Search Results DMO</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e242 ">
              <p>Chart of the total number of results shown to users per day.</p>
              <ul>
                <li>X-Axis: Result Date (YYYY-MMM-DD)</li>

                <li>Y-Axis: Number of Results</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e236 ">Most Clicked Articles</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e239 ">Daily Interactions per Article CI</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e242 ">
              <p>Table of total number of clicks by article ID.</p>
              <p style="margin-bottom:0;">Filter: Interaction Type == click</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e236 ">Percentage of Queries With Results per Day</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e239 ">Query Result Insights CI</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e242 ">
              <p>Chart of the percentage of queries with results per day.</p>
              <ul>
                <li>X-Axis: Query Date (YYYY-MMM-DD)</li>

                <li>Y-Axis: Percentage of Queries with Results</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e236 ">Articles by Mean Reciprocal Rank</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e239 ">Mean Reciprocal Rank by Article in Range CI</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e242 ">
              <p>Table of article IDs by Mean Reciprocal Rank (MRR). </p>
              <p>MRR evaluates the quality of a recommendation or results. A higher MRR indicates
                that users frequently engage with the top-ranked articles and suggests that
                Salesforce returns relevant content effectively.</p>
              <p>MRR is calculated over a time period defined in the CI SQL statement. To
                customize the time period, update the SQL statement.</p>
              <p style="margin-bottom:0;">Filter: Interaction Type == click</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e236 ">Average Mean Reciprocal Rank by Search Channel</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e239 ">MRR by Article per Platform in Range CI</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e242 ">
              <p>Chart of the average MRR across search channels.</p>
              <p>MRR is calculated over a time period defined in the CI SQL statement. To
                customize the time period, update the SQL statement.</p>
              <ul>
                <li>X-Axis: Average Mean Reciprocal Rank</li>

                <li>Y-Axis: Search Channel</li>

                <li>Filter: Interaction Type == click</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Interactions

In addition to these components, the Interactions section also shows the total number of interactions and the overall average number of interactions per article.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20295e395">Component Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20295e398">Source of the Data</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20295e401">Information Included</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e395 ">Interactions per Day</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e398 ">Search Interactions DMO</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e401 ">
              <p>Chart of total number of interactions per day.</p>
              <ul>
                <li>X-Axis: Interaction Date (YYYY-MMM-DD)</li>

                <li>Y-Axis: Number of Interactions</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e395 ">Most Interacted Queries</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e398 ">Daily Interactions per Query CI</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e401 ">
              <p>Table of query text and sum of interactions for that query term.</p>
              <p style="margin-bottom:0;">You can use this information to identify popular search terms and optimize
                knowledge articles.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e395 ">Percentage of Queries With Interactions per Day</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e398 ">Query Interaction Insights CI</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e401 ">
              <p>Chart of the percentage of queries with interactions per day.</p>
              <ul>
                <li>X-Axis: Query Date (YYYY-MMM-DD)</li>

                <li>Y-Axis: Percentage of Queries With Interactions</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e395 ">Interactions by Type per Day</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e398 ">Interactions per Search Feature CI </td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e401 ">
              <p>Chart of the number of interactions by type, for all types of search features. </p>
              <ul>
                <li>X-Axis: Interaction Date (YYYY-MM-DD) </li>

                <li>Y-Axis: Number of interactions</li>

                <li>Bar Segments: Interaction type </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e395 ">Average Number of Interactions per Article</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e398 ">Avg Interactions per Article in Range CI</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e401 ">
              <p>Table of article ID and average number of interactions for that article.</p>
              <p style="margin-bottom:0;">The average is calculated over a time period defined in the CI SQL statement. To
                customize the time period, update the SQL statement.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e395 ">Average Number of Interactions per Article by Type</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e398 ">Avg Interactions per Type in Range CI</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e401 ">
              <p>Table of article ID and average number of interactions for that article by
                interaction type.</p>
              <p style="margin-bottom:0;">The average is calculated over a time period defined in the CI SQL statement. To
                customize the time period, update the SQL statement.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Search Answers

In addition to these components, the Search Answers section also shows the total number of Search Answers queries. If Einstein Search Answers or AI-Generated Search Answers isn’t enabled in your org, these charts don’t show any data.

Search Answers queries are queries that trigger Einstein Search Answers to provide a response. These queries can return:

- Responses, which show that Search Answers found knowledge articles that were relevant to the query and generated a response.
- Empty responses, which show that Search Answers couldn’t find relevant sources to generate an answer.

Use data about responses and empty responses to see the types of queries that don't return results so that you can address gaps in your knowledge base.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20295e576">Component Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20295e579">Source of the Data</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20295e582">Information Included</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e576 ">Queries per Day</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e579 ">Queries per Search Feature CI</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e582 ">
              <p>Chart of the total number of Search Answers queries per day.</p>
              <ul>
                <li>X-Axis: Query Date (YYYY-MMM-DD)</li>

                <li>Y-Axis: Number of Queries</li>

                <li>Filter: Search Feature Type == SEARCH_ANSWERS</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e576 ">Most Popular Articles in Search Answers</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e579 ">Daily Article Search per Feature CI</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e582 ">
              <p>Table of the total number of queries an article ID is used for in Search
                Answers.</p>
              <p style="margin-bottom:0;">Filter: Search Feature Type == SEARCH_ANSWERS</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e576 ">Number of Interactions by Type per Day</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e579 ">Interactions per Search Feature CI</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e582 ">
              <p>Total number of interactions by search feature in Search Answers.</p>
              <ul>
                <li>X-Axis: Date</li>

                <li>Y-Axis: Number of Interactions</li>

                <li>Filter: Search Feature Type == SEARCH_ANSWERS</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e576 ">Top Queries with Search Answers</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e579 ">Search Answers Daily Frequency CI</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e582 ">
              <p>Table of query text and frequency of usage in Search Answers where there's at
                least one result.</p>
              <p style="margin-bottom:0;">Filter: Answered == 1</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e576 ">Top Queries with Empty Search Answers</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e579 ">Search Answers Daily Frequency CI</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e582 ">
              <p>Table of query text and frequency of usage in Search Answers where the number of
                results is 0.</p>
              <p style="margin-bottom:0;">Filter: Answered == 0</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e576 ">Precision</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e579 ">Search Answers Precision CI</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e582 ">
              <p>Chart of precision over time. Precision evaluates the accuracy of a
                recommendation or search system and tells you how many results are relevant.</p>
              <ul>
                <li>X-Axis: Date (YYYY-MMM-DD)</li>

                <li>Y-Axis: Precision</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e576 ">Coverage</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e579 ">Search Answers Coverage CI</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e582 ">
              <p>Chart of coverage over time. Coverage describes the ratio of Search Answers
                results to the queries eligible for Search Answers. A coverage close to 1
                indicates that most queries that are eligible for Search Answers product
                results.</p>
              <ul>
                <li>X-Axis: Date (YYYY-MMM-DD)</li>

                <li>Y-Axis: Coverage</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e576 ">Percent Positive and Negative Reactions to the Search Answers per Day</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e579 ">Search Answers Reactions CI</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e582 ">
              <p>Chart of the percentage of positive and negative reactions to Search Answers per
                day.</p>
              <p>A query reaction is positive if the user clicks or hovers in the result, gives
                the result a thumbs up, or clicks Show More. A query reaction is negative if the
                user gives the result a thumbs down.</p>
              <p>If the user doesn’t click or hover in the result, give the result a thumbs up or
                down, or click Show More, the query isn’t given a reaction rating.</p>
              <ul>
                <li>X-Axis: Query Date (YYYY-MMM-DD)</li>

                <li>Y-Axis: Percent (%)</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Search Features

Search Features include the various ways users can search, for example, Global Search, Einstein Search, and Lookup Search.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20295e802">Component Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20295e805">Source of the Data</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20295e808">Information Included</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e802 ">Number of Queries per Search Feature per Day</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e805 ">Search Results DMO</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e808 ">
              <p>Chart of the number of queries by Search Feature.</p>
              <ul>
                <li>X-Axis: Query Date (YYYY-MM-DD) </li>

                <li>Y-Axis: Number of Queries </li>

                <li>Lines: Search Feature </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e802 ">Number of Article Results per Search Feature per Day</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e805 ">Daily Article Search per Feature CI</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e808 ">
              <p>Chart of the number of article results by Search Feature.</p>
              <ul>
                <li>X-Axis: Result Date (YYYY-MM-DD) </li>

                <li>Y-Axis: Number of Article Results </li>

                <li>Lines: Search Feature </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e802 ">Interactions by Type per Search Feature per Day</td>

            <td data-label="Source of the Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e805 ">Interactions per Search Feature CI</td>

            <td data-label="Information Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d20295e808 ">
              <p>Chart of the number of interactions by type by Search Feature.</p>
              <ul>
                <li>X-Axis: Interaction Date (YYYY-MM-DD) </li>

                <li>Y-Axis: number of Interactions </li>

                <li>Bar Segments: Interaction Type </li>

                <li>Trellis: Search Feature </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Get Insights with Search Analytics](https://help.salesforce.com/s/articleView?id=ai.search_es_get_insights_intro.htm&release=264.0.0&type=5 "Discover actionable insights with Search Analytics. Build dashboards to analyze your data. Use insights to make changes to the search engine, optimize content, and train users.")
- [Get Relevant Search Answers](https://help.salesforce.com/s/articleView?id=ai.search_ai_search_answers.htm&release=264.0.0&type=5 "Resolve issues quickly and deflect cases with Einstein Search Answers, AI-Generated Search Answers, and AI-Generated Search Answers from Data Cloud sources. Enter a question or phrase in the global search bar, the Knowledge sidebar on the case console, or from Experience Cloud sites. Search Answers extracts the most relevant response or provides an AI-generated response from your knowledge or Data Cloud data model object (DMO) sources. Search Answers supports only English queries and searches only English language articles and DMO fields.")