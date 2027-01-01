---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8cf12e945436ac84bc8c04aca6d5d1d4817b3cf5b58e488970901a25feb0add
title: Calculate Key Performance Indicators for Consumer Goods Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_concept_analytics_calculate_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62cb30c06721d9942eef41c02c1b2b8c72a6289972f0b55eaf4d11d006059b88
description: Learn the definitions and calculations of key metrics shown in Analytics for Consumer Goods dashboards.
products:
  - Consumer Goods
release: "264"
---
# Calculate Key Performance Indicators for Consumer Goods Analytics

Learn the definitions and calculations of key metrics shown in Analytics for Consumer Goods dashboards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

This table lists the key metrics, their calculations, and dashboards where they appear.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:18.51851851851852%">
        <col style="width:25.37037037037037%">
        <col style="width:34.44444444444444%">
        <col style="width:21.666666666666664%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43226e69">Metric</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43226e72">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43226e75">Calculation</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43226e78">Available in Dashboards</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Revenue</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Total revenue generated from products, product categories, stores, territories,
            sales rep, or accounts.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">Sum of all 'TotalPrice' field values in the OrderItem object.</td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Account Embedded</li>

              <li>Last Visit Store Performance - Desktop Embedded</li>

              <li>Last Visit Store Performance - Mobile Embedded</li>

              <li>Product Performance</li>

              <li>Sales Manager Home</li>

              <li>Sales Rep Performance</li>

              <li>Sales Rep Self Performance - Desktop Embedded</li>

              <li>Sales Rep Self Performance - Mobile Embedded</li>

              <li>Store Embedded</li>

              <li>Store Insights</li>

              <li>Store Performance</li>

              <li>Territory Performance</li>

              <li>Whitespace Analysis</li>

              <li>Whitespace Embedded</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Quantity</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Total sales volume for products, product categories, stores, territories, sales
            rep, or accounts.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">Sum of all 'Quantity' field values in the OrderItem object.</td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Account Embedded</li>

              <li>Last Visit Store Performance - Desktop Embedded</li>

              <li>Last Visit Store Performance - Mobile Embedded</li>

              <li>Product Performance</li>

              <li>Sales Rep Performance</li>

              <li>Store Embedded</li>

              <li>Store Insights</li>

              <li>Store Performance</li>

              <li>Territory Performance</li>

              <li>Whitespace Analysis</li>

              <li>Whitespace Embedded</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Quantity</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Average quantity of a store, all stores, or similar stores.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Average of all 'Quantity' field values in the OrderItem object.</p>
            <p style="margin-bottom:0;">For similar
              stores, the average quantity of a specific store group is calculated based on the
              'RetailLocationGroupId' field in the RetailStore object.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d43226e78 ">Store Embedded</td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Revenue</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Average revenue generated from a store, all stores, or similar stores.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Average of all 'TotalPrice' field values in the OrderItem object.</p>
            <p style="margin-bottom:0;">For similar
              stores, the average revenue of a specific store group is calculated based on the
              'RetailLocationGroupId' field in the RetailStore object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Facing Compliance</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Average facing compliance of the store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5">Average
                compliance percentage</a>
            </p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'Type' is 'Facing' in the
              RetailVisitKpi object.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Account Embedded</li>

              <li>Last Visit Store Performance - Desktop Embedded</li>

              <li>Last Visit Store Performance - Mobile Embedded</li>

              <li>Product Performance</li>

              <li>Sales Rep Performance</li>

              <li>Sales Rep Self Performance - Desktop Embedded</li>

              <li>Sales Rep Self Performance - Mobile Embedded</li>

              <li>Store Embedded</li>

              <li>Store Insights</li>

              <li>Store Performance</li>

              <li>Territory Performance</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Promotion Compliance</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Average promotion compliance of the store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5">Average
                compliance percentage</a>
            </p>
            <div>
              <p>Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'PromotionId' exists in the RetailVisitKpi object.</p>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Store Compliance</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Overall compliance of the store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5">Average
                compliance percentage</a>
            </p>
            <p style="margin-bottom:0;">Filter applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' in the RetailVisitKpi
              object.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Account Embedded</li>

              <li>Last Visit Store Performance - Desktop Embedded</li>

              <li>Last Visit Store Performance - Mobile Embedded</li>

              <li>Product Performance</li>

              <li>Sales Rep Performance</li>

              <li>Sales Rep Self Performance - Desktop Embedded</li>

              <li>Sales Rep Self Performance - Mobile Embedded</li>

              <li>Store Embedded</li>

              <li>Store Insights</li>

              <li>Store Performance</li>

              <li>Territory Performance</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Share-of-Shelf Compliance</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Average share-of-shelf compliance of the store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5">Average
                compliance percentage</a>
            </p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True', 'Type' is 'ShareOfShelf', and
              'PromotionId' doesn’t exist in the RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Inventory Compliance</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Average inventory compliance of the store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5">Average
                compliance percentage</a>
            </p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'Type' is 'Inventory' in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Out-of-Stock Compliance</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Average out-of-stock compliance of the store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5">Average
                compliance percentage</a>
            </p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'Type' is 'OutOfStock' in the
              RetailVisitKpi object.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Last Visit Store Performance - Desktop Embedded</li>

              <li>Last Visit Store Performance - Mobile Embedded</li>

              <li>Product Performance</li>

              <li>Sales Rep Self Performance - Desktop Embedded</li>

              <li>Sales Rep Self Performance - Mobile Embedded</li>

              <li>Store Embedded</li>

              <li>Store Insights</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Price Compliance</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Average Price Compliance of the Store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5">Average
                compliance percentage</a>
            </p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'Type' is 'Price' in the
              RetailVisitKpi object.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Account Embedded</li>

              <li>Last Visit Store Performance - Desktop Embedded</li>

              <li>Last Visit Store Performance - Mobile Embedded</li>

              <li>Product Performance</li>

              <li>Sales Rep Performance</li>

              <li>Store Embedded</li>

              <li>Store Insights</li>

              <li>Store Performance</li>

              <li>Territory Performance</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Avg Store Compliance</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in store compliance compared to a previous period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>(Average Store Compliance for the period selected in the Duration filter) -
              (Average Store Compliance for the period selected in the Compare To filter) / (Average
              Store Compliance for the period selected in the Compare To filter)</p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' in the RetailVisitKpi
              object.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Account Embedded</li>

              <li>Last Visit Store Performance - Desktop Embedded</li>

              <li>Last Visit Store Performance - Mobile Embedded</li>

              <li>Product Performance</li>

              <li>Store Performance</li>

              <li>Territory Performance</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Avg Share-of-Shelf Compliance</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in share-of-shelf compliance compared to a previous
            period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>(Average Share-of-Shelf Compliance for the period selected in the Duration
              filter) - (Average Share-of-Shelf Compliance for the period selected in the Compare To
              filter) / (Average Share-of-Shelf Compliance for the period selected in the Compare To
              filter)</p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'Type' is 'ShareOfShelf' in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Avg Facing Compliance</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in facing compliance compared to a previous period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>(Average Facing Compliance for the period selected in the Duration filter) -
              (Average Facing Compliance for the period selected in the Compare To filter) /
              (Average Facing Compliance for the period selected in the Compare To filter)</p>
            <p style="margin-bottom:0;">Filters
              applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'Type' is 'Facing' in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Avg Promotion Compliance</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in promotion compliance compared to a previous period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>(Average Promotion Compliance for the period selected in the Duration filter) -
              (Average Promotion Compliance for the period selected in the Compare To filter) /
              (Average Promotion Compliance for the period selected in the Compare To
              filter)</p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'PromotionId' exists in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Avg Inventory Compliance</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in inventory compliance compared to a previous period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>(Average Inventory Compliance for the period selected in the Duration filter) -
              (Average Inventory Compliance for the period selected in the Compare To filter) /
              (Average Inventory Compliance for the period selected in the Compare To
              filter)</p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'Type' is 'Inventory' in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Out-of-Stock Occurrences</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in out-of-stock occurrences compared to a previous
            period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>(Count of out-of-stock occurrences during the period selected in the Duration
              filter) - (Count of out-of-stock occurrences during the period selected in the Compare
              To filter) / (Count of out-of-stock occurrences during the period selected in the
              Compare To filter)</p>
            <p>Out-of-stock occurrences are the count of the RetailVisitKpi
              object records.</p>
            <p style="margin-bottom:0;">Filters applied: 'ActualBooleanValue' is 'True' and 'Type' is
              'OutOfStock' in the RetailVisitKpi object.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e78 ">Store Performance</td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Out-of-Stock Compliance</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in out-of-stock compliance compared to a previous
            period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>(Average out-of-stock compliance for the period selected in the Duration filter)
              - (Average out-of-stock compliance for the period selected in the Compare To filter) /
              (Average out-of-stock compliance for the period selected in the Compare To
              filter)</p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'Type' is 'OutOfStock' in the
              RetailVisitKpi object.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Store Embedded</li>

              <li>Product Performance</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Avg Price Compliance</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in price compliance compared to a previous period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">(Average price compliance for the period selected in the Duration filter) -
            (Average price compliance for the period selected in the Compare To filter) / (Average
            price compliance for the period selected in the Compare To filter)</td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Account Embedded</li>

              <li>Last Visit Store Performance - Desktop Embedded</li>

              <li>Last Visit Store Performance - Mobile Embedded</li>

              <li>Product Performance</li>

              <li>Sales Rep Performance</li>

              <li>Store Embedded</li>

              <li>Store Insights</li>

              <li>Store Performance</li>

              <li>Territory Performance</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Out-of-Stock Compliance (Last Visit)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">
            <p>Percentage change in out-of-stock compliance compared to the prior visit.</p>
            <p style="margin-bottom:0;">Prior
              visit is the visit before the last visit.</p>
          </td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>(Average out-of-stock compliance during last visit) - (Average out-of-stock
              compliance during prior visit) / (Average out-of-stock compliance during prior
              visit)</p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'Type' is 'OutOfStock' in the
              RetailVisitKpi object.</p>
          </td>


          <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Last Visit Store Performance - Desktop Embedded</li>

              <li>Last Visit Store Performance - Mobile Embedded</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Avg Inventory Compliance (Last Visit)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in inventory compliance compared to the prior visit.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>(Average inventory compliance during last visit) - (Average inventory compliance
              during prior visit) / (Average inventory compliance during prior visit)</p>
            <p style="margin-bottom:0;">Filters
              applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'Type' is 'Inventory' in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Avg Promotion Compliance (Last Visit)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in promotion compliance compared to the prior visit.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>(Average promotion compliance during last visit) - (Average promotion compliance
              during prior visit) / (Average promotion compliance during prior visit)</p>
            <p style="margin-bottom:0;">Filters
              applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and Type' is 'Facing' in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Avg Facing Compliance (Last Visit)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in facing compliance compared to the prior visit.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>(Average facing compliance during last visit) - (Average facing compliance during
              prior visit) / (Average facing compliance during prior visit)</p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and Type' is 'Facing' in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Avg Share-of-Shelf Compliance (Last Visit)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in share-of-shelf compliance compared to the prior
            visit.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>(Average share-of-shelf compliance during last visit) - (Average share-of-shelf
              compliance during prior visit) / (Average share-of-shelf compliance during prior
              visit)</p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'Type' is 'ShareOfShelf' in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Avg Store Compliance (Last Visit)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in store compliance compared to the prior visit.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>(Average store compliance during last visit) - (Average store compliance during
              prior visit) / (Average store compliance during prior visit)</p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' in the RetailVisitKpi
              object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Price Compliance (Last Visit)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in price compliance compared to the prior visit.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>(Average price compliance during last visit) - (Average price compliance during
              prior visit) / (Average price compliance during prior visit)</p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and ‘Type’ is ‘Price’ in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Stores Without Orders</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Store names and days since the last order was placed. If there are no orders in
            the last 3 months, then it’s the number of days since the store creation.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Days between 'ActivatedDate' and today.</p>
            <p>If there are no orders in last 3
              months: Days between 'CreatedDate' and today.</p>
            <p>Filter applied: The value of the
              field 'ActivatedDate' is in the last 3 months.</p>
            <p style="margin-bottom:0;">'ActivatedDate' is a field in
              the Order object. 'CreatedDate' is a field in the RetailStore object. 'OrderId' is a
              field in the OrderItem object.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Account Embedded</li>

              <li>Territory Performance</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Out-of-Stock Occurrences</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Number of out-of-stock occurrences in the selected period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Count of records in the RetailVisitKpi object</p>
            <p style="margin-bottom:0;">Filters applied:
              'ActualBooleanValue' is 'True' and 'Type' is 'OutOfStock' in the RetailVisitKpi
              object.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Account Embedded</li>

              <li>Sales Rep Performance</li>

              <li>Store Performance</li>

              <li>Territory Performance</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Net Promoter Score</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Net promoter score of the store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Percentage of promoters - Percentage of detractors </p>
            <p>Percentage of promoters:
              (Records with 'ResponseValueBucket' field value as 'Promoters') / (Total records in
              the SurveyQuestionResponse object)</p>
            <p>Percentage of detractors: (Records with
              'ResponseValueBucket' field value as 'Detractors') / (Total records in the
              SurveyQuestionResponse object)</p>
            <p style="margin-bottom:0;">The value of the 'ResponseValueBucket' field is
              derived from the 'NumberValue' field in the SurveyQuestionResponse object. The
              'NumberValue' field holds the NPS score. If the NPS score is in the range 8–10,
              'ResponseValueBucket' is 'Promoter'. If the NPS score is in the range 0–6,
              'ResponseValueBucket' is 'Detractor'.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Store Insights</li>

              <li>Store Performance</li>

              <li>Territory Performance</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Total Cases</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Total number of cases for the store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">Count of total cases in the 'Id' field of the Case object.</td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Store Insights</li>

              <li>Store Performance</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Total Cases</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in total number of cases compared to previous period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">(Count of total cases for the period selected in the Duration filter - Count of
            total cases for the period selected in the Compare To filter) / Count of total cases
            for the period selected in the Compare To filter</td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Open Cases</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Total number of open cases for the store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Count of values in the 'Id' field of the Case object.</p>
            <p style="margin-bottom:0;">Filter applied:
              'IsClosed' is 'false' in the Case object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Net Promoter Score</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in Net Promoter Score compared to a previous period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">(Percentage of Net Promoter Score during the period selected in the Duration
            filter - Percentage of Net Promoter Score during the period selected in the Compare To
            filter) / Percentage of Net Promoter Score during the period selected in the Compare
            To filter</td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">High Priority Visits Not Completed</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Number of high-priority visits not completed.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Count of values in the 'Visits' field.</p>
            <p>Filters applied: 'Status' is 'Abandoned'
              or 'Planned' and 'VisitPriority' is 'High'.</p>
            <p style="margin-bottom:0;">'Status', 'Visits', and
              'VisitPriority' are fields in the Visit object.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d43226e78 ">Store Performance</td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in High Priority Visits Not Completed</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in the number of high-priority visits not completed compared to
            a previous period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>(Count of visits during the period selected in the Duration filter) - (Count of
              visits during the period selected in the Compare To filter) / (Count of visits during
              the period selected in the Compare To filter)</p>
            <p>Filters applied: 'Status' is
              'Abandoned' or 'Planned' and 'VisitPriority' is 'High'.</p>
            <p style="margin-bottom:0;">'Status', 'Visits',
              and 'VisitPriority' are fields in the Visit object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Visit Frequency</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Frequency of store visits.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Number of visits / Unique number of dates in the 'ActualVisitStartTime' field in
              the Visit object</p>
            <p>Filters applied: 'Status' is 'Abandoned' or
              'Completed'.</p>
            <p style="margin-bottom:0;">'Status' and 'Visits' are fields in the Visit object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Order Value</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Average value of orders placed during the selected period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Sum of values in the 'TotalPrice' field / Count of distinct values in 'OrderId'
              field</p>
            <p style="margin-bottom:0;">'TotalPrice' and 'OrderId' are fields in the OrderItem object.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d43226e78 ">Product Performance</td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Store Coverage</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Number of stores in which products, categories, brands, or assortments are
            available.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Count of distinct Ids in the 'RetailStoreId' field / Count of all values in the
              'Id' field</p>
            <p style="margin-bottom:0;">'RetailStoreId' is a field in the AssessmentTaskOrder object. 'Id' is a
              field in the RetailStore object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Avg Order Value</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in the average order value compared to the previous
            period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">(Sum of average order value during the period selected in the Duration filter -
            Sum of average order value during the period selected in the Compare To filter) / Sum
            of average order value during the period selected in the Compare To filter</td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Store Coverage</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in store coverage compared to a previous period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">(Store coverage during the period selected in the Duration filter - Store
            coverage during the period selected in the Compare To filter) / Store coverage during
            the period selected in the Compare To filter</td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Orders for Newly Launched Products</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Total number of orders placed for products launched in the last 180 days.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Count of distinct orders.</p>
            <p>Filters applied: 'CreatedDate' and 'ActivatedDate'
              are within the last 180 days.</p>
            <p style="margin-bottom:0;">'CreatedDate' is a field in the Product object.
              'ActivatedDate' is a field in the Order object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Days Until First Order</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Number of days before the first order was placed.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Number of days between 'CreatedDate' and 'ActivatedDate'.</p>
            <p style="margin-bottom:0;">Filters applied:
              'CreatedDate' and 'ActivatedDate' are within the last 180 days.</p>
            <p style="margin-bottom:0;">'CreatedDate' is
              a field in the Product object. 'ActivatedDate' is a field in the Order object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Days After first order</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Number of days after the first order was placed.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Number of days between 'ActivatedDate' and today.</p>
            <p style="margin-bottom:0;">Filter applied:
              'ActivatedDate' is within the last 180 days.</p>
            <p style="margin-bottom:0;">'ActivatedDate' is a field in the
              Order object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Completed Visits</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Total visits completed by a sales rep.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Count of distinct Visit object records.</p>
            <p style="margin-bottom:0;">Filter applied: 'Status' is 'Completed'
              in the Visit object.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Sales Rep Performance</li>

              <li>Sales Rep Self Performance - Desktop Embedded</li>

              <li>Sales Rep Self Performance - Mobile Embedded</li>

              <li>Store Embedded</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Productive Visits</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Total productive visits for a sales rep.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Count of distinct values in the 'Id' field of the Visit object where an order was
              placed.</p>
            <p style="margin-bottom:0;">Filter applied: 'Status' is 'Completed' in the Visit object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Visits</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Total store visits for the selected period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Count of visits.</p>
            <p style="margin-bottom:0;">Filter applied: 'Status' is 'Completed' or 'Abandoned' in the
              Visit object.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Sales Rep Performance</li>

              <li>Store Embedded</li>

              <li>Store Insights</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Visits Per Day</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Average number of store visits each day.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Total visits / Number of days when a visit happened</p>
            <p style="margin-bottom:0;">Filter applied: 'Status' is
              'Completed' or 'Abandoned' in the Visit object.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d43226e78 ">Sales Rep Performance</td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Revenue Per Visit</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Average revenue for each store visit.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Sum of values in the 'TotalPrice' field / Count of store visits</p>
            <p style="margin-bottom:0;">Filter applied:
              'Status' is 'Completed' or 'Abandoned' in the Visit object. 'TotalPrice' is a field
              in OrderItem object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Route Compliance</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Number of planned visits completed.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">Count of completed Visits / Count of store visits where 'Status' is 'Completed'
            or 'Abandoned' in the Visit object.</td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Visits Completed Percent</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage of visits completed by sales reps.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">Count of completed visits / Count of total visits where 'Status' is 'Completed'
            or 'Abandoned' in the Visit object</td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Tasks Completed Percent</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage of tasks completed.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">Sum of '<a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5">Completed_Task_Count</a>' / Count of records in RetailVisitKpi object where
            AssessmentTaskID exists</td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Visits Completed Percent</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage of visits completed for the store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">Count of values in the 'Id' field of the Visit object where 'Status' is
            'Completed' / Count of all 'Id' values in the Visit object</td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e78 ">Store Insights</td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Percent of Productive Visits</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage of productive store visits for a sales rep.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Productive Visits / Total Visits</p>
            <p>Filter applied: 'Status' is 'Completed' or
              'Abandoned' in the Visit object.</p>
            <p style="margin-bottom:0;">A visit is considered as productive if at
              least one order is placed during the visit.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Sales Rep Self Performance - Desktop Embedded</li>

              <li>Sales Rep Self Performance - Mobile Embedded</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Total Visits</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Total number of store visits for a sales rep.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Count of distinct values in the 'Id' field of Visit object.</p>
            <p style="margin-bottom:0;">Filter applied:
              'Status' is 'Completed' or 'Abandoned' in the Visit object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Visits</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Total store visits for the selected period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Count of distinct values in the 'Id' field of the Visit object.</p>
            <p style="margin-bottom:0;">Filter applied:
              'Status' is 'Completed' or 'Abandoned' in the Visit object.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Store Embedded</li>

              <li>Store Insights</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Number of Tasks per Visit</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Average number of tasks for each store visit.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Count of records in the RetailVisitKpi object where AssessmentTaskId exists /
              Count of distinct values in the 'Id' field of the Visit Object</p>
            <p style="margin-bottom:0;">Filter applied:
              'Status' is 'Completed' or 'Abandoned' in the Visit object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Visit Duration</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Average duration of a store visit.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>'ActualVisitEndTime' - 'ActualVisitStartTime'</p>
            <p>Filter applied: 'Status' is
              'Completed' or 'Abandoned' in the Visit object.</p>
            <p style="margin-bottom:0;">'ActualVisitEndTime',
              'ActualVisitStartTime', and 'Status' are fields in the Visit object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Days Since Last Visit</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Number of days since the last store visit.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Days between the last visit date(ActualVisitStartTime) and
              today.</p>
            <p style="margin-bottom:0;">'ActualVisitStartTime' is a field in the Visit object.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Store Embedded</li>

              <li>Store Insights</li>

              <li>Store Performance</li>

              <li>Territory Performance</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Promotions (Live/Total)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Live and total promotions during the selected period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">Count of promotions running today and promotions in the period selected in the
            Duration filter.</td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d43226e78 ">Territory Performance</td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Accounts</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Total number of accounts in the territory.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">Count of distinct values in the 'Id' field of the Account object.</td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Stores</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Total number of stores in the territory.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">Count of distinct values in the 'Id' field of the RetailStore object.</td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Territory Performance</li>

              <li>Whitespace Analysis</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Products Sold</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Number of products sold during the selected period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Count of distinct values in the 'Product2Id' field associated with an
              'OrderId'.</p>
            <p style="margin-bottom:0;">'Product2Id' and 'OrderId' are fields in the OrderItem
              object.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Last Visit Store Performance - Desktop Embedded</li>

              <li>Last Visit Store Performance - Mobile Embedded</li>

              <li>Sales Rep Performance</li>

              <li>Store Embedded</li>

              <li>Store Insights</li>

              <li>Territory Performance</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Team Revenue</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Average revenue of the sales team.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Sum of all values in the 'TotalPrice' field for a specific
              'ParentRoleId'.</p>
            <p style="margin-bottom:0;">'TotalPrice' is a field in the OrderItem object. 'ParentRoleId' is
              a field in the UserRole object.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Sales Rep Self Performance - Desktop Embedded</li>

              <li>Sales Rep Self Performance - Mobile Embedded</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Revenue</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in revenue for the selected period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">(Sum of Revenue during the period selected in the Duration filter - Sum of
            Revenue during the period selected in the Compare To filter) / Sum of Revenue during
            the period selected in the Compare To filter</td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Account Embedded</li>

              <li>Product Performance</li>

              <li>Sales Rep Performance</li>

              <li>Store Embedded</li>

              <li>Store Insights</li>

              <li>Store Performance</li>

              <li>Territory Performance</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Quantity</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in quantity for the selected period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">(Sum of Quantity during the period selected in the Duration filter - Sum of
            Quantity during the period selected in the Compare To filter) / Sum of Quantity during
            the period selected in the Compare To filter</td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Products Sold</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in products sold compared to the previous period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">(Products sold during the period selected in the Duration filter - Products sold
            during the period selected in the Compare To filter) / Products sold during the period
            selected in the Compare To filter</td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Store Embedded</li>

              <li>Store Insights</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Products Sold Across Stores</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Average number of products sold across all stores.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Average of distinct count of values in the 'Product2Id' field associated with an
              'OrderId'</p>
            <p style="margin-bottom:0;">'Product2Id' and 'OrderId' are fields in the OrderItem
              object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Products Sold in Similar Stores</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Average number of products sold in similar stores.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Average of distinct count of values in the 'Product2Id' field associated with an
              'OrderId' for a store group.</p>
            <p style="margin-bottom:0;">For similar stores, the average products sold for a
              specific store group are calculated based on the 'RetailLocationGroupId'
              field.</p>
            <p style="margin-bottom:0;">'Product2Id' and 'OrderId' are fields in the OrderItem object.
              'RetailLocationGroupId' is a field in the RetailStore object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Weekly Revenue</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Average weekly revenue of the territory.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Sum of values in the 'TotalPrice' field / Count of weeks selected in the Duration
              filter</p>
            <p style="margin-bottom:0;">'TotalPrice' is a field in the OrderItem object.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Account Embedded</li>

              <li>Product Performance</li>

              <li>Store Performance</li>

              <li>Territory Performance</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Avg Weekly Revenue</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage in average weekly revenue when compared to previous period.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">Avg Weekly Revenue for the period selected in the Duration filter - Avg Weekly
            Revenue for the period selected in the Compare To filter / Avg Weekly Revenue for the
            period selected in the Compare To filter</td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Last Visit Duration</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Duration of the last store visit.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>'ActualVisitEndTime' - 'ActualVisitStartTime'</p>
            <p style="margin-bottom:0;">Filters applied: 'Status' is
              'Completed' and 'Id' is the last visits Id.</p>
            <p style="margin-bottom:0;">'ActualVisitEndTime',
              'ActualVisitStartTime', 'Status', and 'Id' are fields in the Visit object.</p>
          </td>

          <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="13" style="vertical-align:top;" headers="d43226e78 ">
            <ul>
              <li>Last Visit Store Performance - Desktop Embedded</li>

              <li>Last Visit Store Performance - Mobile Embedded</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Last Visit Start Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Start date of the last store visit.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Value of the 'ActualVisitStartTime' field.</p>
            <p style="margin-bottom:0;">Filters applied: 'Status' is
              'Completed' and 'Id' is the last visits Id.</p>
            <p style="margin-bottom:0;">'ActualVisitStartTime', 'Status', and
              'Id' are fields in the Visit object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Prior Visit Duration</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">
            <p>Duration of the prior store visit.</p>
            <p style="margin-bottom:0;">Prior visit is the visit before the last
              visit.</p>
          </td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>'ActualVisitEndTime' - 'ActualVisitStartTime'</p>
            <p style="margin-bottom:0;">Filters applied: 'Status' is
              'Completed' and 'Id' is the prior visits Id.</p>
            <p style="margin-bottom:0;">'ActualVisitEndTime',
              'ActualVisitStartTime', 'Status', and 'Id' are fields in the Visit object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Prior Visit Start Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">
            <p>Start date of the prior visit.</p>
            <p style="margin-bottom:0;">Prior visit is the visit before the last
              visit.</p>
          </td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Value of the 'ActualVisitStartTime' field.</p>
            <p style="margin-bottom:0;">Filters applied: 'Status' is
              'Completed' and 'Id' is the prior visits Id.</p>
            <p style="margin-bottom:0;">'ActualVisitStartTime', 'Status',
              and 'Id' are fields in the Visit object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Products Sold</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in the number of products compared to the prior visit.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">(Unique products sold during the last store visit - Unique products sold during
            the prior visit) / Unique products sold during the prior visit</td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Tasks Completed Percent</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in the tasks completed compared to the prior visit.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">(Percentage of tasks completed during the last visit - Percentage of tasks
            completed during the prior visit) / Percentage of tasks completed during the prior
            visit</td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Total Tasks</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Percentage change in total tasks compared to the prior visit.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">(Count of total tasks during last visit - Count of total tasks during prior
            visit) / Count of total tasks during prior visit</td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Total Tasks</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Total tasks for the last store visit.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Count of records in RetailVisitKpi object where AssessmentTaskID exists.</p>
            <p style="margin-bottom:0;">'Id'
              is a field in the Visit object. 'AssessmentTaskID' is a field in the AssessmentTask
              object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Tasks Completed</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Total tasks completed during the last store visit.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Sum of '<a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5">Completed_Task_Count</a>'.</p>
            <p style="margin-bottom:0;">Filter applied: 'Id' is the last visit’s Id and
              'Status' is 'Completed' in the Visit object. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Required Tasks</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Total required tasks for the last store visit.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Count of records in RetailVisitKpi object where AssessmentTaskID exists.</p>
            <p style="margin-bottom:0;">Filter
              applied: 'IsRequired' is 'true' and 'Id' is the last visit’s Id.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Required Tasks</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">
            <p>Percentage change in total required tasks compared to the prior visit.</p>
            <p style="margin-bottom:0;">Prior
              visit is the visit before the last visit.</p>
          </td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>(Count of required tasks during last visit - Count of required tasks during prior
              visit) / Count of required tasks during prior visit</p>
            <p style="margin-bottom:0;">Filter applied: 'IsRequired' is
              'true'.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Required Tasks Completed</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Total required tasks completed during the last store visit.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Sum of '<a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5">Completed_Task_Count</a>'.</p>
            <p style="margin-bottom:0;">Filter applied: 'IsRequired' is 'true' and 'Id' is
              the last visit’s Id.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Change in Required Tasks Completed</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">
            <p>Percentage change in total required tasks completed compared to the prior
              visit.</p>
            <p style="margin-bottom:0;">Prior visit is the visit before the last visit.</p>
          </td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>(Sum of required tasks completed during the last visit - Sum of required tasks
              completed tasks during the prior visit) / Sum of required tasks completed tasks during
              the prior visit</p>
            <p style="margin-bottom:0;">Filter applied: 'IsRequired' is 'true' and 'Status' is 'Completed'
              in the Visit object. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Share of Shelf (Actual)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Actual share of shelf of the store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Average of <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5">Actual Share of
                Shelf</a></p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'Type' is 'ShareOfShelf' in the
              RetailVisitKpi object.</p>
          </td>


          <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="18" style="vertical-align:top;" headers="d43226e78 ">Store Insights</td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Share of Shelf (Target)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Target share of shelf of the store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Average of <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5">Target Share of
                Shelf</a></p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'Type' is 'ShareOfShelf' in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Share of Shelf Percentage (Actual)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Actual share of shelf as a percentage of the target.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Avg Share of Shelf (Actual) / Avg Share of Shelf (Target) * 100</p>
            <p style="margin-bottom:0;">Filters
              applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'Type' is 'ShareOfShelf' in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Facing (Actual)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Actual facing of the store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5">Average
                of Actual Facing</a>
            </p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'Type' is 'Facing' in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Facing (Target)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Target facing of the store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5">Average
                of Target Facing</a>
            </p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'Type' is 'Facing' in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Actual Facing Percentage</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Actual facing as a percentage of the target.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Avg Facing (Actual) / Avg Facing (Target) * 100</p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'Type' is 'Facing' in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Price (Actual)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Actual Price for the store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5">Average
                of Actual Price</a>
            </p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and, 'Type' is 'Price' in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Price (Target)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Target Price for the store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5">Average
                of Target Price</a>
            </p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and, 'Type' is 'Price' in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Actual Price Percentage</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Actual Price as a percentage of the target.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Avg Facing (Actual) / Avg Facing (Target) * 100</p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and, 'Type' is 'Price' in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Promotion (Actual)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Actual promotion of the store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5">Average
                of Actual Promotion</a>
            </p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'PromotionId' exists in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Promotion (Target)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Target promotion of the store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5">Average
                of Target Promotion</a>
            </p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'PromotionId' exists in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Actual Promotion Percentage</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Actual promotion as a percentage of the target.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Avg Promotion (Actual) / Avg Promotion (Target) * 100</p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'PromotionId' exists in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Inventory (Actual)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Actual inventory of the store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5">Average
                of Actual Inventory</a>
            </p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'Type' is 'Inventory' in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Avg Inventory (Target)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Target inventory of the store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5">Average
                of Target Inventory</a>
            </p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'Type' is 'Inventory' in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Actual Inventory Percentage</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Actual inventory as a percentage of the target.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Avg Inventory (Actual) / Avg Inventory (Target) * 100</p>
            <p style="margin-bottom:0;">Filters applied: <a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&amp;release=264.0.0&amp;type=5"><sup>'Include_In_Compliance'</sup></a> is 'True' and 'Type' is 'Inventory' in the
              RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Out-of-Stock Occurrences (Actual)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Actual out-of-stock occurrences of the store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Average of all values in the field 'ActualBooleanValue'.</p>
            <p style="margin-bottom:0;">Filters applied:
              'ActualBooleanValue' is 'True' and 'Type' is 'OutOfStock' in the RetailVisitKpi
              object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Out-of-Stock Occurrences (Target)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Target out-of-stock occurrences of the store.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Average of all values in the 'TargetBooleanValue' field</p>
            <p style="margin-bottom:0;">Filters applied:
              'TargetBooleanValue' is 'True' and 'Type' is 'OutOfStock' in the RetailVisitKpi
              object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e69 ">Actual Out-of-Stock Occurrences Percentage</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e72 ">Actual out-of-stock occurrences as a percentage of the target.</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e75 ">
            <p>Out-of-Stock Occurrences (Actual) / Out-of-Stock Occurrences (Target) *
              100</p>
            <p style="margin-bottom:0;">Filters applied: 'ActualBooleanValue' is 'True' and 'Type' is 'OutOfStock' in
              the RetailVisitKpi object.</p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Common Calculations">
      <caption>Common Calculations</caption>
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43226e2363">Metric</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43226e2366">Calculation</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e2363 ">Average Compliance Percentage</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e2366 ">
            <p>When the 'DataType' is 'Number', then compliance is calculated as follows: 100 -
              (ActualIntegerValue - TargetIntegerValue) / (TargetIntegerValue * 100).</p>
            <p>When the 'DataType' is 'Decimal', then compliance is calculated as follows: 100 -
              (ActualDecimalValue - TargetDecimalValue) / (TargetDecimalValue * 100).</p>
            <p>When the 'DataType' is 'Boolean', then compliance is calculated as follows: 100 -
              ((ActualBooleanValue - TargetBooleanValue) * 100).</p>
            <p>When ‘Type’ is ‘Price’, ‘DataType’ is either 'Number', or ‘Decimal’, and the actual
              value is equal to the target value, then the compliance percentage is 100, otherwise
              it's 0.</p>
            <p style="margin-bottom:0;">'DataType' is a field in the AssessmentIndicatorDefinition object.
              'ActualIntegerValue', 'ActualDecimalValue', 'ActualBooleanValue',
              'TargetIntegerValue', 'TargetDecimalValue', and 'TargetBooleanValue' are fields in
              the RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e2363 ">Completed Task Count</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e2366 ">
            <p>'Completed_Task_Count' is '1' when a value exists in any of these fields:</p>
            <ul>
              <li>ActualIntegerValue</li>

              <li>ActualDecimalValue</li>

              <li>ActualBooleanValue</li>

              <li>ActualDateTimeValue</li>

              <li>ActualStringValue</li>

            </ul>
            <p style="margin-bottom:0;">If none of these fields have a value, then 'Completed_Task_Count' is '0'.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e2363 ">Average of Actual Value</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e2366 ">
            <p>When 'DataType' is 'Number' or 'Decimal': Average of all values in the fields
              'ActualIntegerValue' or 'ActualDecimalValue'. When 'DataType' is 'Boolean': Average
              of all values in the 'ActualBooleanValue' field.</p>
            <p style="margin-bottom:0;">'DataType' is a field in the AssessmentIndicatorDefinition object.
              'ActualIntegerValue', 'ActualDecimalValue', 'ActualBooleanValue', and 'Type' are
              fields in RetailVisitKpi object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e2363 ">Average of Target Value</td>

          <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d43226e2366 ">
            <p>When 'DataType' is 'Number' or 'Decimal': Average of all values in the fields
              'TargetIntegerValue' or 'TargetDecimalValue'. When 'DataType' is 'Boolean': Average
              of all values in the 'TargetBooleanValue' field.</p>
            <p style="margin-bottom:0;">'DataType' is a field in the AssessmentIndicatorDefinition object.
              'TargetIntegerValue' 'TargetDecimalValue' 'TargetBooleanValue', and 'Type' are
              fields in RetailVisitKpi object.</p>
          </td>

        </tr>
      </tbody>
    </table>

1

'Include\_In\_Compliance' is 'True' when:

'DataType' is 'Number', a value exists in the 'ActualIntegerValue' field, and 'Type' is 'ShareOfShelf', 'Inventory', ‘Price’ or 'Facing'.

'DataType' is 'Decimal', a value exists in the 'ActualDecimalValue' field, and 'Type' is 'ShareOfShelf', 'Inventory', ‘Price’ or 'Facing'.

'DataType' is 'Boolean', a value exists in the 'ActualBooleanValue' field, and either 'Type' is 'OutOfStock' or a value exists in the 'PromotionId' field.

In all other cases, 'Include\_In\_Compliance' is 'False'.