---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 424c77da891e61e4d9cf0ac4f220b7108e0cf6b1b10f9ad0033ff52cec13c099
title: Search Intelligence Analytics Dashboard for B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_intelligence_dashboards_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_intelligence_dashboards_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c92504cc85d29f75a04a5797924251bc0f07c1ac1d866701eef98c99b457a458
description: Monitor and analyze your storefront's search performance with the Search Intelligence dashboard to understand shopper search behavior and optimize search results. The Search Intelligence dashboard provides comprehensive analytics about how shoppers search. Use these insights to identify search terms that return no results, track click-through rates, and understand search trends over time. This data helps you improve product findability and optimize the search experience.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Search Intelligence Analytics Dashboard for B2B Stores

Monitor and analyze your storefront's search performance with the Search Intelligence dashboard to understand shopper search behavior and optimize search results. The Search Intelligence dashboard provides comprehensive analytics about how shoppers search. Use these insights to identify search terms that return no results, track click-through rates, and understand search trends over time. This data helps you improve product findability and optimize the search experience.

Before you can view Search Intelligence dashboards, [Set Up Data 360 for B2B Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_datacloud_commerce_setup_b2b_d2c.htm&release=264.0.0&type=5 "Integrate B2B Commerce with Data 360 to gain key business insights and unlock valuable analytics, personalization and automation capabilities for your store.").

To access the Search Intelligence dashboard from your Salesforce org, in the navigation sidebar, select a store from the Store dropdown and click Insights. Select the Search Intelligence tab.

![Search Intelligence dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_search_intelligence.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Search terms are normalized by case and trailing spaces, so “Shoes” and “shoes” are considered as one term. Misspellings, word stems, and synonyms aren't normalized and appear as separate terms.

Use filters to select specific time periods and stores and see high-level statistics about:

- Total searches performed on your site
- Searches that returned at least one product result
- Searches that returned zero results, and
- The percentage of searches where shoppers clicked at least one search result.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20975e83">Product KPI</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20975e86">What the Indicator Shows</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Product KPI" class="slds-cell-wrap" style="vertical-align:top;" headers="d20975e83 ">Search Volume</td>

          <td data-label="What the Indicator Shows" class="slds-cell-wrap" style="vertical-align:top;" headers="d20975e86 ">
            <p>View trends for each metric. Use trend lines to determine whether your search
              health is improving or deteriorating and identify when merchandising actions are needed.</p>
            <ul>
              <li>Monitor search volume patterns</li>

              <li>Track successful searches over time</li>

              <li>Identify spikes in zero-result searches</li>

              <li>Observe click-through rate changes</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product KPI" class="slds-cell-wrap" style="vertical-align:top;" headers="d20975e83 ">Findability</td>

          <td data-label="What the Indicator Shows" class="slds-cell-wrap" style="vertical-align:top;" headers="d20975e86 ">
            <p><strong class="uicontrol">Search Phrases without Results</strong></p>
            <p>This table shows search terms that returned zero results, along with their
              frequency. Zero-result searches indicate:</p>
            <ul>
              <li>Missing products in your catalog</li>

              <li>Need for synonyms </li>

              <li>Potential typos or misspellings</li>

            </ul>
            <p><strong class="uicontrol">Search Phrases with Results</strong></p>
            <p>This table shows successful search terms sorted by search frequency. Use this data
              to:</p>
            <ul>
              <li>Identify the most popular search terms</li>

              <li>Understand what products shoppers are looking for</li>

              <li>Prioritize merchandising efforts for high-volume searches</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product KPI" class="slds-cell-wrap" style="vertical-align:top;" headers="d20975e83 ">Click-Through Rate by Top Search Terms</td>

          <td data-label="What the Indicator Shows" class="slds-cell-wrap" style="vertical-align:top;" headers="d20975e86 ">
            <p> This table shows search terms along with:</p>
            <ul>
              <li>The percentage of total searches</li>

              <li>Number of times a search returned results</li>

              <li>Number of times shoppers clicked the search results</li>

              <li>Percentage of searches where shoppers engaged with results</li>

              <li>Low click-through rates on high-volume searches indicate irrelevant search
                results, poor ranking of relevant products, and boost or bury specific
                products</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product KPI" class="slds-cell-wrap" style="vertical-align:top;" headers="d20975e83 ">Search Terms with Zero Click-Through Rate</td>

          <td data-label="What the Indicator Shows" class="slds-cell-wrap" style="vertical-align:top;" headers="d20975e86 ">
            <p>This table highlights search terms where shoppers didn’t click any results
              despite getting search results. These terms require immediate attention as they indicate:</p>
            <ul>
              <li>Results aren’t relevant to the search query</li>

              <li>Products need better ranking or positioning</li>

              <li>Potential need for product boost, bury, or search result customization</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>