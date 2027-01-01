---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b87f46cf2fa4e72aac23527cbc8d2399d7561118efa247fb7b2b1d3e91b8b14d
title: Billing Considerations for Segmentation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_billing_considerations_for_segmentation.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_segmentation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49f431ed62b82144c808bfabbb21aa3691804790de2df84728d17630cb095de2
description: Segmentation uses Data 360 for processing and publishing segment data. Use of segmentation impacts the consumption of credits in these usage types.
products:
  - Data 360
release: "264"
---
# Billing Considerations for Segmentation

Segmentation uses Data 360 for processing and publishing segment data. Use of segmentation impacts the consumption of credits in these usage types.

Use Digital Wallet to check which consumption cards are active in your org, find out how many credits are available on each card, and determine how many credits have been consumed in each usage type.

If you have certain licenses or editions, such as a Data 360 Profiles license, some types of usage aren’t metered. Check your licenses and review license documentation for more information.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

The Data 360 Marketing Agent is unmetered. See [Metering for Agentforce and Generative AI Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&language=en_US) for more information.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43638e95">Digital Wallet Consumption Card</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43638e98">Usage Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43638e101">Usage Type Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43638e104">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Digital Wallet Consumption Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e95 "><span>Data Services</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e98 ">Segmentation</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e101 ">Usage is calculated based on the number of records
              processed. </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e104 ">Credits are consumed in this usage type when the segment is published.</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Consumption Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e95 "><span>Flex Credits</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e98 ">Data 360 Segmentation</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e101 ">Usage is calculated based on the number of records processed by a Data 360
              segment.</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e104 ">Credits are consumed in this usage type when the segment is published.</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Consumption Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e95 "><span>Data Services</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e98 ">Data Queries</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e101 ">
              <p>Usage is calculated based on the number of records
                processed. </p>
              <p>The count of records processed depends on the structure of a query as well as
                other related factors such as the total number of records in the objects being
                queried.</p>
              <p style="margin-bottom:0;">When an object is queried in the context of a data space, the number of rows
                processed is based on the total number of processed rows in the source object, not the
                number of rows pertaining to the particular data space.</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e104 ">
              <p>Data queries are used for several purposes when viewing, processing, and
                publishing a segment.</p>
              <ul>
                <li>To count segment membership when a segment is created or saved, and when you
                  click <strong class="uicontrol">Recount</strong>. When <strong class="uicontrol">Automatic Segment Population
                    Count</strong> is off, a count runs only when you click
                  <strong class="uicontrol">Recount</strong>.
                </li>

                <li>To build and run the query based on data space, segment on entity, and include
                  or exclude criteria, and rank or limit rules.</li>

                <li>To create the processing history table.</li>

                <li>To preview the segment.</li>

                <li>To find target audience using broadcast flow through dynamic segments.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Consumption Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e95 "><span>Flex Credits</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e98 ">Data 360 Queries</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e101 ">
              <p>Usage is calculated based on the number of records processed. </p>
              <p>The count of records processed depends on the structure of a query as well as other
                related factors such as the total number of records in the objects being queried.</p>
              <p style="margin-bottom:0;">When an object is queried in the context of a data space, the number of rows processed is
                based on the total number of processed rows in the source object, not the number of rows
                pertaining to the particular data space</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e104 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Consumption Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e95 "><span>Data Services</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e98 ">Sub-second Real-Time Events</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e101 ">
              <p>Usage is calculated based on the sum of the number of profile events, engagement events,
                and API calls processed in the sub-second real-time layer, including accelerated data
                ingest, web and mobile SDKs traffic, server to server API traffic, and real-time ingestion
                API. Profile events, engagement events, and API calls are processed in the real-time layer
                if they are associated with a real-time data graph. </p>
              <p style="margin-bottom:0;">For example, if 3 profile events, 10 engagement events, and 20 API calls are processed
                during a particular billing period, the total processed is 33.</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e104 ">This category applies only to real-time segmentation.</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Consumption Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e95 "><span>Flex Credits</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e98 ">Data 360 Real-Time Pipeline</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e101 ">
              <p>Usage is calculated based on the sum of the number of profile events, engagement events,
                and API calls processed in the sub-second real-time layer, including accelerated data
                ingest, web and mobile SDKs traffic, server to server API traffic, and real-time ingestion
                API. Profile events, engagement events, and API calls are processed in the real-time layer
                if they are associated with a real-time data graph. </p>
              <p style="margin-bottom:0;">For example, if 3 profile events, 10 engagement events, and 20 API calls are processed
                during a particular billing period, the total processed is 33.</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e104 ">This category applies only to real-time segmentation.</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Consumption Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e95 "><span>Data Services</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e98 ">Data Federation or Sharing Rows
              Accessed</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e101 ">
              <p>For data federation, usage
                is calculated based on the number of records retrieved from the source. For a data share,
                usage is calculated based on the number of rows returned to fulfill an external data lake’s
                request. The number of rows accessed depends on the structure of the query and isn’t the
                same as the number of rows in the source data.</p>
              <p>For data sharing between Data 360 orgs,
                this usage type applies to the target org for all queries. </p>
              <p style="margin-bottom:0;">For external data shares,
                this usage type applies only to cross-cloud and cross-region queries. There’s no credit
                consumption if the query originates from the same region and the same cloud.</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d43638e104 ">Credits are consumed in this usage type when a DMO with Value Suggestions
              enabled has external DLOs associated with it.</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note If your Data 360 home org has an active Data 360 Profiles or Data 360 Enterprise Profiles license, some credit consumption for this feature is supplanted by Data 360 Profile billing methods and limits. See Data 360 Profiles License Billing and Limits for more details.

## Data 360 Storage Usage

Storage costs are determined by your contract. Use Digital Wallet to check your current usage.

   
| Digital Wallet Consumption Card | Usage Type | Usage Type Description | Notes |
| --- | --- | --- | --- |
| Data Storage | Storage Beyond Allocation | Usage is calculated based on the amount of storage used above the amount allocated. | Segmentation stores the output of publishes in data model objects. |

For more information on how Data 360 usage is billed, refer to your contract or contact your account executive.

## Reduce Segmentation Costs

You can lower credit consumption rates for segmentation in several ways.

- Turn off **Automatic Segment Population Count** in Feature Manager, and click **Recount** only when you need an updated population. You can save and publish a segment before a count runs.
- Before publishing a segment, ensure quality of results by previewing them on a sample data set.
- Run quality checks on your segments by verifying segment membership before publishing.
- Nest common filters in multiple segments in last membership mode for reuse and lower costs.

Update these settings on segments to minimize consumption.

- **Run Mode**\--If your use case allows for it, don’t schedule segment publishes. For example, you can reduce costs when you’re testing and refining a segment by running it only when you’re ready.
- **Frequency, Run Every,** and **Start Date**\--Reduce credit consumption by reducing the frequency of scheduled publishes.
- **Ends**\--Limit the time period during which the segment runs by setting it to stop running.
- **Lookback Window**\--Reduce the number of records processed by refining your lookback window to only the necessary amount of time required by your use case.

#### See Also

- [_Salesforce Help_: About Digital Wallet](https://help.salesforce.com/s/articleView?id=sf.wallet_about.htm&type=5&language=en_US)
- [_Salesforce Help_: Data Services Billable Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=sf.c360_a_data_usage_types.htm&type=5&language=en_US)
- [_Salesforce Help_: Flex Credits Billable Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm&type=5&language=en_US)
- [_Downloadable PDF_: Understanding Credit Consumption: Breaking Down a Use Case](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/EnRelList_UseCase_WP.pdf)
- [_Trailhead_: Get Started with Data 360 Consumption](https://trailhead.salesforce.com/content/learn/modules/data-cloud-credit-consumption-quick-look/get-started-with-data-cloud-credit-consumption)