---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3af891f2d1e46d295a449cbae598aef0c9d9069dc31bdf8f9f7e13e56111f61a
title: Billing Considerations for Data Graphs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_billing_considerations_for_data_graphs.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_graphs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d23cf5e74b9086ff1b6dc71757284e2e165ea616831152a995743e72f144c54
description: Use of data graphs impacts the consumption of credits per usage types. A data graph creates a transform at the backend and appears in Digital Wallet under those usage types.
products:
  - Data 360
release: "264"
---
# Billing Considerations for Data Graphs

Use of data graphs impacts the consumption of credits per usage types. A data graph creates a transform at the backend and appears in Digital Wallet under those usage types.

Use Digital Wallet to check which consumption cards are active in your org, find out how many credits are available on each card, and determine how many credits have been consumed in each usage type.

Some usage types aren't metered for certain licenses or editions, such as a Data 360 Profiles license or Agentforce 1 Edition. Check your licenses and review license documentation for more information.

## Data 360 Usage

When you use Data 360 for data collection and processing, your org consumes credits from either the Data Services consumption card or the Flex Credits consumption card.

- If your contract included Data Service Credits, those are consumed for all Data 360 usage
- If you run out of Data Service Credits, your org is billed at your Data Service Credit overage rate for the remainder of your term unless more are added
- If you have Flex Credits for Data 360, those credits are consumed instead

Data Services and Flex Credits organize data services within different usage type groupings. For more information, see [Data Services Billable Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5&language=en_US) and [Flex Credits Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm&type=5&language=en_US). To check multipliers for each usage type, see the [Multipliers for Data Services Rate Card](https://www.salesforce.com/data/rates/multipliers/) or the [Agentforce & Data 360 Flex Credits Rate Card](https://www.salesforce.com/agentforce/rates/). The cost of each credit is determined by your contract.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)

Tip

This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US&type=5).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d191983e102">Digital Wallet Card</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d191983e105">Usage Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d191983e108">Usage Type Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d191983e111">Considerations</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e102 "><span>Data Services</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e105 ">Batch Data Transforms</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e108 ">
              <p>Usage is calculated based on the higher of the
                number of rows read or number of rows written.</p>
              <p style="margin-bottom:0;">For incremental batch data transforms,
                after the first time a transform runs, usage is based on the number of rows that have
                changed since the previous run.</p>
            </td>

            <td data-label="Considerations" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d191983e111 ">
              <p dir="ltr">Both batch and streaming data transform meters are essential to keep
                the data graphs updated. </p>
              <p style="margin-bottom:0;">The cost of a data graph refresh isn’t determined exclusively by the amount of
                data changed. Instead, it depends on refresh frequency, data model structure, and
                the fields updated. In certain scenarios, a single change to a DMO can trigger
                updates to a large number of data graph profiles. For example, if the product
                category for a product is updated, all data graph profiles associated with that
                product can be refreshed, potentially resulting in thousands of profile
                updates.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e102 "><span>Flex Credits</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" id="c360_a_billing_considerations_for_data_graphs__data_360_prep_type" style="vertical-align:top;" headers="d191983e105 ">Data 360 Prep</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" id="c360_a_billing_considerations_for_data_graphs__data_360_prep_description" style="vertical-align:top;" headers="d191983e108 ">
              <p>Usage is calculated based on the data object type.</p>
              <p>For local data lake objects and data model objects, the number of rows used for
                billing calculations is limited to the number of rows in the object. </p>
              <p>For external data lake objects, the actual count of rows read or written is used.
                This number can exceed the number of rows in the object if an object’s rows are
                read multiple times in a single transform run.</p>
              <p>For incremental batch transforms, after the first time a transform runs, usage is
                calculated based on the number of rows that changed since the previous run.</p>
              <p style="margin-bottom:0;">For batch calculated insights, usage is calculated based on the number of records
                in all underlying objects used in creating the Calculated Insight each time it
                runs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e102 "><span>Data Services</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e105 ">Streaming Data Transforms</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e108 ">
              <p>Usage is calculated based on the number of
                rows read. </p>
              <p style="margin-bottom:0;">When performing joins, the number of rows read is calculated by multiplying
                the number of records from the streaming input object by the number of joined
                objects.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e102 "><span>Flex Credits</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e105 ">Data 360 Streaming Pipeline</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e108 ">
              <p>Usage is calculated based on the data object type.</p>
              <p>For streaming data ingestion, usage is calculated based on the number of rows of
                streaming data processed by Data 360 across all data streams with stream processing, with
                the exception of structured data that is ingested via the Internal Data Pipeline. </p>
              <p>Data streams that report usage with this usage type are streams created by Website and
                Mobile App Connector, and the ingestion API when used in streaming mode. Bulk mode of
                ingestion API is not included.</p>
              <p>For streaming data transforms, usage is calculated based on the number of rows read. </p>
              <p>When performing joins, the number of rows read is calculated by multiplying the number of
                records from the streaming input object by the number of joined objects.</p>
              <p>For streaming calculated insights, usage is calculated based on the number of records
                processed.</p>
              <p>For streaming data actions, usage is calculated based on the number of records processed
                in the DMO. Records processed are based on the number of new records created or updated in
                the DMO per activation.</p>
              <p style="margin-bottom:0;">If a data graph is being used with the activation, the number of records processed will
                be doubled in the final calculation. For example, when a data graph is being used with the
                activation, if there is 1 new record change in the DMO, this will count as 2 records
                processed.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e102 "><span>Data Services</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e105 ">Data Queries</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e108 ">
              <p>Usage is calculated based on the number of records
                processed. </p>
              <p>The count of records processed depends on the structure of a query as well as
                other related factors such as the total number of records in the objects being
                queried.</p>
              <p style="margin-bottom:0;">When an object is queried in the context of a data space, the number of rows
                processed is based on the total number of processed rows in the source object, not the
                number of rows pertaining to the particular data space.</p>
            </td>

            <td data-label="Considerations" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d191983e111 ">When a data graph includes a DMO from an external data lake,
              querying the data graph may consume data federation credits for live query mode. In
              such cases, "Data Federation or Sharing Rows Accessed” usage type can be billed
              using a different credit multiplier than standard data graph queries. </td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e102 "><span>Flex Credits</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e105 ">Data 360 Queries</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e108 ">
              <p>Usage is calculated based on the number of records processed. </p>
              <p>The count of records processed depends on the structure of a query as well as other
                related factors such as the total number of records in the objects being queried.</p>
              <p style="margin-bottom:0;">When an object is queried in the context of a data space, the number of rows processed is
                based on the total number of processed rows in the source object, not the number of rows
                pertaining to the particular data space</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e102 "><span>Data Services</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e105 ">Sub-second Real-Time Events</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e108 ">
              <p>Usage is calculated based on the sum of the number of profile events, engagement events,
                and API calls processed in the sub-second real-time layer, including accelerated data
                ingest, web and mobile SDKs traffic, server to server API traffic, and real-time ingestion
                API. Profile events, engagement events, and API calls are processed in the real-time layer
                if they are associated with a real-time data graph. </p>
              <p style="margin-bottom:0;">For example, if 3 profile events, 10 engagement events, and 20 API calls are processed
                during a particular billing period, the total processed is 33.</p>
            </td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e111 ">This category applies to real-time data graphs.</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e102 "><span>Data 360 Real-Time Profile</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e105 ">Sub-second Real-Time Profiles &amp;
              Entities</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e108 ">
              <p> Usage is calculated based on the total
                number of unique and active visitors during the billing month. Each unique visitor is
                counted only once per month, regardless of how many times they appear or engage.</p>
              <p style="margin-bottom:0;">For
                example, if 1 million unique visitors become active each day for 30 days, the total count
                is 1 million unique active visitors for that month.</p>
            </td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e111 ">This category applies to real-time data graphs.</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e102 "><span>Flex Credits</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e105 ">Data 360 Real-Time Pipeline</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e108 ">
              <p>Usage is calculated based on the sum of the number of profile events, engagement events,
                and API calls processed in the sub-second real-time layer, including accelerated data
                ingest, web and mobile SDKs traffic, server to server API traffic, and real-time ingestion
                API. Profile events, engagement events, and API calls are processed in the real-time layer
                if they are associated with a real-time data graph. </p>
              <p style="margin-bottom:0;">For example, if 3 profile events, 10 engagement events, and 20 API calls are processed
                during a particular billing period, the total processed is 33.</p>
            </td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e111 ">This category applies to real-time data graphs.</td>

          </tr>
        </tbody>
      </table>

## Data 360 Storage Usage

Storage costs are determined by your contract. Use Digital Wallet to check your current usage.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d191983e358">Digital Wallet Consumption Card</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d191983e361">Usage Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d191983e364">Usage Type Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d191983e367">Considerations</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Digital Wallet Consumption Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e358 "><span>Data Storage</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e361 ">Storage Beyond Allocation</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e364 ">Usage is calculated based on the amount of
              storage used above the amount allocated.</td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e367 ">
              <p style="margin-bottom:0;">Data Graph stores data in Data 360.</p>
            </td>

          </tr>
        </tbody>
      </table>

For more information on how Data 360 usage is billed, refer to your contract or contact your account executive.

- **[Data Graph Processing Costs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graph_processing_costs.htm&release=264.0.0&type=5)**  
    Match the meter to the work, and lower your cost by reducing the source rows a data graph reads.

#### See Also

- [_Salesforce Help_: Data 360 Limits and Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm&type=5&language=en_US)
- [_Salesforce Help_: Data 360 Billable Usage Types](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5&language=en_US)