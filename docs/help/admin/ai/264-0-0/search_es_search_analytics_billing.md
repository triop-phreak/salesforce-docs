---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b469349fcd67586408a07afc2012abd46d84b7f7b0218b168a03b7975a8246af
title: Billing Considerations for Search Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_es_search_analytics_billing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_es_search_analytics_billing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57c27f14388cecb5ef89cc520017a9ad17db70b463463cf2528063248f421999
description: Search Analytics gives you visibility into search performance through dashboards that show usage and behavior metrics. Search Analytics runs on Data 360 calculated insights, queries, and data prep, which impacts credit consumption in these usage types rather than incurring a flat fee.
products:
  - Cross Cloud
release: "264"
---
# Billing Considerations for Search Analytics

Search Analytics gives you visibility into search performance through dashboards that show usage and behavior metrics. Search Analytics runs on Data 360 calculated insights, queries, and data prep, which impacts credit consumption in these usage types rather than incurring a flat fee.

Use Digital Wallet to check which consumption cards are active in your org, find out how many credits are available on each card, and determine how many credits have been consumed in each usage type.

Some usage types aren't metered for certain licenses or editions, such as a Data 360 Profiles license or Agentforce 1 Edition. Check your licenses and review license documentation for more information.

## Data 360 Usage

When you use Data 360 for data collection and processing, your org consumes credits from either the Data Services consumption card or the Flex Credits consumption card.

- If your contract included Data Service Credits, those are consumed for all Data 360 usage.
- If you run out of Data Service Credits, your org is billed at your Data Service Credit overage rate for the remainder of your term unless more credits are added.
- If you have Flex Credits for Data 360, those credits are consumed instead.

Data Services and Flex Credits organize data services within different usage type groupings. For more information, see [Data Services Billable Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=sf.c360_a_data_usage_types.htm&type=5&language=en_US) and [Flex Credits Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm&type=5&language=en_US). To check multipliers for each usage type, see the [Multipliers for Data Services Rate Card](https://www.salesforce.com/data/rates/multipliers/) or the [Agentforce and Data 360 Flex Credits Rate Card](https://www.salesforce.com/agentforce/rates/). The cost of each credit is determined by your contract.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31868e88">Digital Wallet Consumption Card</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31868e91">Usage Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31868e94">Usage Type Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31868e97">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Digital Wallet Consumption Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d31868e88 "><span>Data Services</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31868e91 ">Batch Calculated Insights</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31868e94 ">
              <p>Usage is calculated based on the number of
                records in all underlying objects used in creating the Calculated Insight each time it
                runs.</p>
              <p style="margin-bottom:0;">The number or underlying object records takes into account data space filters. If
                there are no changes to the underlying objects, there will be no charge for the Insight job
                processing. In the case an object is used multiple times in the Insight definition, the
                records processed will only be counted once. </p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31868e97 ">Search Analytics uses calculated insights to generate the metrics that populate the
              Search Analytics Dashboard and User Insights Dashboard.</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Consumption Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d31868e88 "><span>Data Services</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31868e91 ">Data Queries</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31868e94 ">
              <p>Usage is calculated based on the number of records
                processed. </p>
              <p>The count of records processed depends on the structure of a query as well as
                other related factors such as the total number of records in the objects being
                queried.</p>
              <p style="margin-bottom:0;">When an object is queried in the context of a data space, the number of rows
                processed is based on the total number of processed rows in the source object, not the
                number of rows pertaining to the particular data space.</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31868e97 ">Data queries are used to create Data 360 reports and dashboards.</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Consumption Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d31868e88 "><span>Flex Credits</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31868e91 ">Data 360 Prep</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31868e94 ">
              <p>Usage is calculated based on the data object type.</p>
              <p>For local data lake objects and data model objects, the number of rows used for billing
                calculations is limited to the number of rows in the object. </p>
              <p>For external data lake objects, the actual count of rows read or written is used. This
                number can exceed the number of rows in the object if an object’s rows are read multiple
                times in a single transform run.</p>
              <p>For batch data transforms, usage is calculated based on the higher of the number of rows
                read or number of rows written.</p>
              <p>For incremental batch data transforms, after the first time a transform runs, usage is
                based on the number of rows that have changed since the previous run.</p>
              <p>For batch calculated insights, usage is calculated based on the number of records in all
                underlying objects used in creating the Calculated Insight each time it runs.</p>
              <p style="margin-bottom:0;">The number or underlying object records takes into account data space filters. If there
                are no changes to the underlying objects, there will be no charge for the Insight job
                processing. In the case an object is used multiple times in the Insight definition, the
                records processed will only be counted once.</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31868e97 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Consumption Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d31868e88 "><span>Flex Credits</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d31868e91 ">Data 360 Queries</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31868e94 ">
              <p>Usage is calculated based on the number of records processed. </p>
              <p>The count of records processed depends on the structure of a query as well as other
                related factors such as the total number of records in the objects being queried.</p>
              <p style="margin-bottom:0;">When an object is queried in the context of a data space, the number of rows processed is
                based on the total number of processed rows in the source object, not the number of rows
                pertaining to the particular data space</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d31868e97 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Data 360 Storage Usage

Storage costs are determined by your contract. Use Digital Wallet to check your current usage.

   
| Digital Wallet Consumption Card | Usage Type | Usage Type Description | Notes |
| --- | --- | --- | --- |
| Data Storage | Storage Beyond Allocation | Usage is calculated based on the amount of storage used above the amount allocated. | – |

For more information on how usage is billed, refer to your contract or contact your account executive.

## Reduce Search Analytics Costs

Search Analytics consumes credits from Batch Calculated Insights, Data Queries, Data 360 Prep, and Data 360 Queries each time dashboards, insights, or reports refresh. You can lower consumption rates for Search Analytics by following these tips.

- **Limit how often calculated insights refresh:** Refresh frequency has the largest impact on cost. Insights and dashboards that refresh more often than the source data changes consume credits unnecessarily. Align the schedule with when source data changes. To change the calculated insight schedule, see [Schedule a Calculated Insight in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_schedule_a_calculated_insight_in_data_cloud.htm&type=5&language=en_US).
- **Reduce the underlying dataset size:** Add date filters, for example, 12 months instead of all-time, and use data space filters to limit the records that are processed. Fewer records result in lower prep and insight costs. To update date filters on Search Analytics calculated insights, see [Update the Date Filter in Search Analytics Calculated Insights](https://help.salesforce.com/s/articleView?id=ai.search_es_search_analytics_ci_date_filter.htm&release=264.0.0&type=5 "Calculated insights (CIs) power the data in the Search Analytics dashboards. Some Search Analytics CIs filter out older data so you can make decisions based on the most up-to-date information. To customize CIs and see data for specific data ranges, you can update the SQL expressions.").
- **Use incremental refresh instead of full refresh:** After initial setup, process only changed or new records rather than rescanning all records.
- **Disable or archive unused calculated insights:** Calculated insights that continue to run on a schedule consume credits even if no one is using the output.
- **Minimize dashboard and report runs:** Fewer queries processed means fewer Data Query and Data 360 Query credits consumed.

#### See Also

- [Data Cloud Billable Usage Types](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&language=en_US)
- [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US)