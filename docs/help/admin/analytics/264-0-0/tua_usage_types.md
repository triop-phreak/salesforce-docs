---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f43646d961d6eb094c6c767f9970bbe3ac8e5efc13aeed5fa1395e385f35b8e8
title: Billing Considerations for Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_usage_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_usage_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d18ad4830fa29f309b7da40bac4843f9051af73e73978ba7a585d3c86d724a8d
description: Tableau Next is built on Data 360 and generative AI services. Usage of certain Tableau Next features impacts credit consumption. Credit consumption can be either Data Services or Flex Credits. In addition, many Tableau Next features are available on an unmetered basis. Unmetered usage does not consume credits.
products:
  - Tableau Next
release: "264"
---
# Billing Considerations for Tableau Next

Tableau Next is built on Data 360 and generative AI services. Usage of certain Tableau Next features impacts credit consumption. Credit consumption can be either Data Services or Flex Credits. In addition, many Tableau Next features are available on an unmetered basis. Unmetered usage does not consume credits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_tip.png)

Tip Use Digital Wallet to check which consumption cards are active in your org, find out how many credits are available on each card, and determine how many credits have been consumed in each usage type.

## Unmetered vs. Metered Consumption in Tableau Next

When a user has an unmetered license, some Tableau Next features and services don’t consume credits.

- With an unmetered Creator or Consumer license, or with the Unmetered User Based Access Tableau Next, Data Queries, Data Transforms, and Analytics Actions of Agentforce initiated from Tableau Next are unmetered.
- With a Limited Consumer or Included App license, viewing and exploring analytics assets in Tableau Next Apps for Salesforce is unmetered.
- For more information, see [About Unmetered Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_about_unmetered_usage.htm&language=en_US).

For metered consumption, three categories of usage are possible:

- Data 360 Usage
- Data 360 Storage Usage
- Agentforce and Generative AI Usage

Depending on your license and the features you use, usage types in one of those categories could be charged. See the following tables for details.

Usage in an Exploratory Org (previously called a Personal Org) consumes credits at the same rate as usage in your production org. Exploratory Orgs don’t get the reduced consumption rate that applies to sandboxes.

## Data 360 Usage

When you use Data 360 for data collection and processing, your org consumes credits from either the Data Services consumption card or the Flex Credits consumption card.

- If your contract included Data Service Credits, those are consumed for all Data 360 usage.
- If you run out of Data Service Credits, your org is billed at your Data Service Credit overage rate for the remainder of your term unless more credits are added.
- If you have Flex Credits for Data 360, those credits are consumed instead.

Data Services and Flex Credits organize data services within different usage type groupings. For more information, see [Data Services Billable Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5&language=en_US) and [Flex Credits Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm&type=5&language=en_US).

To check multipliers for each usage type, review the type’s rate card.

- [Multipliers for Data Services Rate Card](https://www.salesforce.com/data/rates/multipliers/)
- [Agentforce & Data 360 Flex Credits Rate Card](https://www.salesforce.com/agentforce/rates/)

The cost of each credit is determined by your contract.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:12.5%">
          <col style="width:12.5%">
          <col style="width:25%">
          <col style="width:12.5%">
          <col style="width:12.5%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14030e162">Digital Wallet Card</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14030e165">Usage Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14030e168">Usage Type Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14030e171">Consumption Without Tableau Next Unmetered Permission</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14030e174">Consumption With Tableau Next Unmetered Permission</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14030e178">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e162 "><span>Data Services</span></td>


            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e165 ">Internal Data Pipeline</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e168 ">
              <p>Usage is calculated based on the number of
                rows of structured data ingested from Salesforce via the Salesforce CRM connector, Marketing
                Cloud connector, B2C Commerce CDP connector, Salesforce B2C Commerce Intelligence connector,
                and Marketing Cloud Personalization connector. </p>
              <p style="margin-bottom:0;">As of August 7, 2025, usage of this type
                is included with Data 360 and doesn't consume credits. For details, see <a href="https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2025_idp_free.htm&amp;release=256&amp;type=5&amp;language=en_US" target="_blank">Ingest Salesforce Data into Data 360 for
                  Free</a>.</p>
            </td>

            <td data-label="Consumption Without Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e171 ">Unmetered</td>

            <td data-label="Consumption With Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e174 ">Unmetered</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e178 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e162 "><span>Data Services</span></td>


            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e165 ">Batch Data Pipeline (External Data Pipeline)</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e168 ">Usage is calculated based on the number of rows
              batch data processed by Data 360 data streams across all connectors, with the exception of
              structured data ingested via the Internal Data Pipeline.</td>

            <td data-label="Consumption Without Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e171 ">Metered</td>

            <td data-label="Consumption With Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e174 ">Unmetered</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e178 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e162 "><span>Data Services</span></td>


            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e165 ">Streaming Data Pipeline (External Data
              Pipeline)</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e168 ">
              <p>Usage is calculated based on the number of
                rows of streaming data processed by Data 360 across all data streams with stream processing,
                with the exception of structured data ingested via the Internal Data Pipeline. </p>
              <p style="margin-bottom:0;">Data
                streams that report usage with this usage type include streams created by the Website and
                Mobile App connector and streaming ingestion API. When you use ingestion API in bulk mode,
                it uses the Batch Data Pipeline usage type instead.</p>
            </td>

            <td data-label="Consumption Without Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e171 ">Metered</td>

            <td data-label="Consumption With Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e174 ">Metered</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e178 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e162 "><span>Flex Credits</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e165 ">Data 360 Streaming Pipeline</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e168 ">
              <p>Usage is calculated based on the data object type.</p>
              <p>For streaming data ingestion, usage is calculated based on the number of rows of
                streaming data processed by Data 360 across all data streams with stream processing, with
                the exception of structured data that is ingested via the Internal Data Pipeline.</p>
              <p>Data streams that report usage with this usage type are streams created by Website and
                Mobile App Connector, and the ingestion API when used in streaming mode. Bulk mode of
                ingestion API is not included.</p>
              <p>For streaming data transforms, usage is calculated based on the higher of the number of
                rows read or the number of rows written. When performing joins, the number of rows read is
                calculated by multiplying the number of records from the streaming input object by the
                number of joined objects.</p>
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

            <td data-label="Consumption Without Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e171 ">Metered</td>

            <td data-label="Consumption With Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e174 ">Metered</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e178 ">
              <p>Streaming data ingestion, streaming data transforms, and streaming calculated insights
                consume credits in this usage type if you don’t have any Data Services credits. </p>
              <p style="margin-bottom:0;">Internal and batch data ingestion is unmetered when you’re using Flex Credits.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e162 "><span>Data Services</span></td>


            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e165 ">Batch Data Transforms</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e168 ">
              <p>Usage is calculated based on the higher of the
                number of rows read or number of rows written.</p>
              <p style="margin-bottom:0;">For incremental batch data transforms,
                after the first time a transform runs, usage is based on the number of rows that have
                changed since the previous run.</p>
            </td>

            <td data-label="Consumption Without Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e171 ">Metered</td>

            <td data-label="Consumption With Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e174 ">Unmetered</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e178 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e162 "><span>Data Services</span></td>


            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e165 ">Batch Calculated Insights</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e168 ">
              <p>Usage is calculated based on the number of
                records in all underlying objects used in creating the Calculated Insight each time it
                runs.</p>
              <p style="margin-bottom:0;">The number or underlying object records takes into account data space filters. If
                there are no changes to the underlying objects, there will be no charge for the Insight job
                processing. In the case an object is used multiple times in the Insight definition, the
                records processed will only be counted once. </p>
            </td>

            <td data-label="Consumption Without Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e171 ">Metered</td>

            <td data-label="Consumption With Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e174 ">Metered</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e178 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e162 "><span>Flex Credits</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e165 ">Data 360 Prep</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e168 ">
              <p>Usage is calculated based on the data object type.</p>
              <p>For local data lake objects and data model objects, the number of rows used for billing
                calculations is limited to the number of rows in the object.</p>
              <p>For external data lake objects, the actual count of rows read or written is used. This
                number can exceed the number of rows in the object if an object’s rows are read multiple
                times in a single transform run.</p>
              <p>For incremental batch transforms, after the first time a transform runs, usage is
                calculated based on the number of rows that changed since the previous run.</p>
              <p style="margin-bottom:0;">For batch calculated insights, usage is calculated based on the number of records in all
                underlying objects used in creating the Calculated Insight each time it runs.</p>
            </td>

            <td data-label="Consumption Without Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e171 ">Metered</td>

            <td data-label="Consumption With Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e174 ">
              <p>Data transforms aren’t metered.</p>
              <p style="margin-bottom:0;">Other usage that falls into this category is metered.</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e178 ">You consume credits in this usage type if you don’t have any Data Services
              credits.</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e162 "><span>Data Services</span></td>


            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e165 ">Streaming Data Transforms</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e168 ">
              <p>Usage is calculated based on the number of
                rows read. </p>
              <p style="margin-bottom:0;">When performing joins, the number of rows read is calculated by multiplying
                the number of records from the streaming input object by the number of joined
                objects.</p>
            </td>

            <td data-label="Consumption Without Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e171 ">Metered</td>

            <td data-label="Consumption With Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e174 ">Metered</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e178 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e162 "><span>Data Services</span></td>


            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e165 ">Streaming Calculated Insights</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e168 ">Usage is calculated based on the number
              of records processed. </td>

            <td data-label="Consumption Without Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e171 ">Metered</td>

            <td data-label="Consumption With Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e174 ">Metered</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e178 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e162 "><span>Data Services</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e165 ">Data Federation or Sharing Rows
              Accessed</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e168 ">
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

            <td data-label="Consumption Without Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e171 ">Metered</td>

            <td data-label="Consumption With Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e174 ">Metered</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e178 ">This category is billed if a query uses data federation live queries.</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e162 "><span>Flex Credits</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e165 ">Data 360 Zero Copy Sharing-Out</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e168 ">
              <p>Usage is calculated based on the number of rows returned to fulfill an external data
                lake’s data share request. The number of rows accessed depends on the structure of the
                query and isn’t the same as the number of rows in the source data.</p>
              <p>For data sharing between Data Cloud orgs, this usage type applies to the target org for
                all queries.</p>
              <p style="margin-bottom:0;">Data 360 is hosted only on Amazon Web Services (AWS) across multiple AWS regions. Same
                region is when Data Cloud and the data share target are hosted in the same AWS region. Same
                cloud is when Data Cloud and the data share target are hosted on the same cloud.</p>
            </td>

            <td data-label="Consumption Without Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e171 ">Metered</td>

            <td data-label="Consumption With Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e174 ">Metered</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e178 ">
              <p>Data shares consume credits in this usage type if you don’t have Data Services
                credits.</p>
              <p style="margin-bottom:0;">Unaccelerated data federation doesn’t consume credits when you’re using Flex Credits.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e162 "><span>Data Services</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e165 ">Data Queries</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e168 ">
              <p>Usage is calculated based on the number of records
                processed. </p>
              <p>The count of records processed depends on the structure of a query as well as
                other related factors such as the total number of records in the objects being
                queried.</p>
              <p style="margin-bottom:0;">When an object is queried in the context of a data space, the number of rows
                processed is based on the total number of processed rows in the source object, not the
                number of rows pertaining to the particular data space.</p>
            </td>

            <td data-label="Consumption Without Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e171 ">Metered</td>

            <td data-label="Consumption With Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e174 ">Unmetered</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e178 ">Queries can be generated from any source that calls Tableau Next, including the API,
              <span>Data 360</span> reports, semantic layer test models, or other sources.
            </td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e162 "><span>Flex Credits</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e165 ">Data 360 Queries</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e168 ">
              <p>Usage is calculated based on the number of records processed.</p>
              <p>The count of records processed depends on the structure of a query as well as other
                related factors such as the total number of records in the objects being queried.</p>
              <p style="margin-bottom:0;">When an object is queried in the context of a data space, the number of rows processed is
                based on the total number of processed rows in the source object, not the number of rows
                pertaining to the particular data space.</p>
            </td>

            <td data-label="Consumption Without Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e171 ">Metered</td>

            <td data-label="Consumption With Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e174 ">Unmetered</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e178 ">Queries consume this category when you don’t have Data Services credits.</td>

          </tr>
        </tbody>
      </table>

## Data 360 Storage Usage

Storage costs are determined by your contract. Use Digital Wallet to check your current usage.

     
| Digital Wallet Card | Usage Type | Usage Type Description | Consumption Without Tableau Next Unmetered Permission | Consumption With Tableau Next Unmetered Permission | Notes |
| --- | --- | --- | --- | --- | --- |
| Data Storage | Storage Beyond Allocation | Usage is calculated based on the amount of storage used above the amount allocated. | Metered | Metered | Tableau Next stores calculated insights and transformed object data in Data 360. |

## Agentforce and Generative AI Usage

When your org uses Agentforce or generative AI, it consumes Agentforce Flex Credits or Einstein Requests credits. If you have any active Einstein Requests credits, those credits are consumed first. If you run out of Einstein Requests credits or never had any, your org consumes Agentforce Flex Credits. For more information, see [Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&type=5&language=en_US) and [Einstein Requests Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_einstein_requests.htm&language=en_US&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note For customers who acquired Tableau+ before October 24, 2025, usage of Tableau Next AI features consumes Einstein Request credits. For more information, see [About Tableau+ Bundle](https://help.tableau.com/current/online/en-us/to_tab_plus_features.htm).

To check multipliers for each usage type, see the [Agentforce & Data 360 Flex Credits Rate Card](https://www.salesforce.com/agentforce/rates/).

The cost of each credit is determined by your contract.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:12.5%">
          <col style="width:12.5%">
          <col style="width:25%">
          <col style="width:12.5%">
          <col style="width:12.5%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14030e712">Digital Wallet Card</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14030e715">Usage Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14030e718">Usage Type Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14030e721">Consumption Without Tableau Next Unmetered Permission</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14030e724">Consumption With Tableau Next Unmetered Permission</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14030e728">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e712 "><span>Flex Credits</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e715 ">Standard Action</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e718 ">
              <p>Usage is determined by the number of standard actions called by the agent in a text
                conversation. Currently, every standard action called by the agent is metered as one
                standard action, irrespective of the number of tokens processed.</p>
              <p>Standard agent
                actions are actions that are available out-of-the-box. To check the list of Standard
                actions, see <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&amp;language=en_US&amp;type=5" target="_blank"><u>Standard Action Reference</u></a>.</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Use of some standard agent actions require that a subscription has been purchased for
                      each user that accesses these actions, such as a subscription to Agentforce for Sales
                      Add-on or Agentforce for Service Add-on. To determine which subscription is required for
                      such standard actions, see Standard Action Reference at <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&amp;language=en_US&amp;type=5" target="_blank"><u>Standard Action Reference</u></a>. While this
                      requirement is not technically enforced yet, users who don’t have the required add-on
                      license will lose access to such actions for which they don’t have a license when the
                      requirement is enforced.</div>
                  </div>
                </div>
              </div>
            </td>

            <td data-label="Consumption Without Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e721 ">Metered</td>

            <td data-label="Consumption With Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e724 ">Unmetered</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e728 ">When metered, this usage type is billed for agent actions invoked by the Data Analysis
              and Data Alert Management subagents in Tableau Agent.</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e712 "><span>Flex Credits</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e715 ">
              <p>Standard Prompts</p>
              <p>Basic Prompts</p>
              <p style="margin-bottom:0;">Advanced Prompts</p>
            </td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e718 ">
              <p>Usage is calculated based on two factors: the number of direct requests to the LLM
                via the LLM gateway, and whether the gateway uses a Salesforce managed large language
                model. The specific category depends on the model that is used. See Large <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&amp;language=en_US&amp;type=5" target="_blank">Language Model Support</a> to find out which usage types
                apply.</p>
              <p>All Standard, Basic, and Advanced prompts process up to 2,000 tokens per
                prompt. Token usage is rounded up in 2,000-token increments. All Standard, Basic, and
                Advanced prompts that exceed this limit will be metered as multiple prompts, with each
                additional 2,000-token chunk counting as a new prompt. For example, a prompt with a total
                of 6,500 input and output tokens will be metered as 4 prompts.</p>
              <p>Tokens are units of
                data processed by the AI models.</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Advanced Prompts were launched with a designated multiplier listed in the Agentforce
                      <a href="https://www.salesforce.com/agentforce/rates/" target="_blank">Flex Credits Rate Card</a>. Salesforce will start metering the use of Advanced
                      Prompts on July 21, 2026.
                    </div>
                  </div>
                </div>
              </div>
            </td>

            <td data-label="Consumption Without Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e721 ">Metered</td>

            <td data-label="Consumption With Tableau Next Unmetered Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e724 ">Metered</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14030e728 ">
              <p>Keep in mind that Tableau Next MCP Server tools can invoke Tableau Next agentic
                capabilities, which consume Flex Credits as prompts. These calls are metered, even if your
                org has the Tableau Next Unmetered permission. If your org still has Einstein Requests
                credits, they're consumed first.</p>
              <p style="margin-bottom:0;">You're not billed when the action qualifies as unmetered human context usage. For more
                information, see <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Metering for Agentforce and Generative AI
                    Usage</u></a>.</p>
            </td>

          </tr>
        </tbody>
      </table>

For more information on how usage is billed, refer to your contract or contact your account executive.

#### See Also

- [Data Cloud License Billing and Limits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_license.htm&language=en_US)
- [Billing Considerations for Semantic Layer](https://help.salesforce.com/s/articleView?id=analytics.c360_a_billing_considerations_for_semantic_layer.htm&language=en_US)
- [Agentforce and Generative AI Usage and Billing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&language=en_US)
- [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US)
- [Understanding Credit Consumption: Breaking Down a Use Case](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/EnRelList_UseCase_WP.pdf)
- [Get Started with Data 360 Consumption](https://trailhead.salesforce.com/content/learn/modules/data-cloud-credit-consumption-quick-look/get-started-with-data-cloud-credit-consumption)