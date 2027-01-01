---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b49bb306e5c2dcbc72e599e94190661978c40b33ed63c4c19cdbf51b895cc1b8
title: Billing Considerations for Data 360 Enrichments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_enrichment_considerations_cost.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_enrichment_considerations_cost.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db68b70bb36d890397a7f483b01702210055bd9636b9339178910bee8d46944c
description: Usage of enriched related lists and copy field enrichments impacts credit consumption.
products:
  - Data 360
release: "264"
---
# Billing Considerations for Data 360 Enrichments

Usage of enriched related lists and copy field enrichments impacts credit consumption.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)

Tip

This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US&type=5).

Enrichments directly generate usage only in the categories listed below.

Data 360 enrichments are supported by other Data 360 data services that function independently of the enrichments and may serve additional purposes. Enrichments don’t generate new usage for these underlying services. Each of these services is billed on its own schedule and at its own rate.

Use Digital Wallet to check which consumption cards are active in your org, find out how many credits are available on each card, and determine how many credits have been consumed in each usage type.

Some usage types aren't metered for certain licenses or editions, such as a Data 360 Profiles license or Agentforce 1 Edition. Check your licenses and review license documentation for more information.

For more information on how Data 360 usage is billed, refer to your contract or contact your account executive.

## Data 360 Usage

When you use Data 360 for data collection and processing, your org consumes credits from either the Data Services consumption card or the Flex Credits consumption card.

- If your contract included Data Service Credits, those are consumed for all Data 360 usage.
- If you run out of Data Service Credits, your org is billed at your Data Service Credit overage rate for the remainder of your term unless more are added.
- If you have Flex Credits for Data 360, those credits are consumed instead.

Data Services and Flex Credits organize data services within different usage type groupings. For more information, see [Data Services Billable Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5&language=en_US) and [Flex Credits Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm&type=5&language=en_US). To check multipliers for each usage type, see the [Multipliers for Data Services Rate Card](https://www.salesforce.com/data/rates/multipliers/) or the [Agentforce & Data 360 Flex Credits Rate Card](https://www.salesforce.com/agentforce/rates/). The cost of each credit is determined by your contract.

## Direct Billing Points for Related List Enrichments

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d154753e111">Digital Wallet Card</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d154753e114">Usage Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d154753e117">Usage Type Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d154753e120">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d154753e111 "><span>Data Services</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d154753e114 ">Data Queries</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d154753e117 ">
              <p>Usage is calculated based on the number of records
                processed. </p>
              <p>The count of records processed depends on the structure of a query as well as
                other related factors such as the total number of records in the objects being
                queried.</p>
              <p style="margin-bottom:0;">When an object is queried in the context of a data space, the number of rows
                processed is based on the total number of processed rows in the source object, not the
                number of rows pertaining to the particular data space.</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d154753e120 ">Salesforce queries Data Cloud every time a Salesforce user loads a page with an
              enriched related list.</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d154753e111 "><span>Data Services</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d154753e114 ">Data Federation or Sharing Rows
              Accessed</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d154753e117 ">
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

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d154753e120 ">If a related list enrichment includes data from a federated data source, and
              query acceleration is disabled, then the federated source is queried every time the
              enriched related list loads.</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d154753e111 ">Flex Credits</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d154753e114 ">Data 360 Queries</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d154753e117 ">
              <p>Usage is calculated based on the number of records processed. </p>
              <p>The count of records processed depends on the structure of a query as well as other
                related factors such as the total number of records in the objects being queried.</p>
              <p style="margin-bottom:0;">When an object is queried in the context of a data space, the number of rows processed is
                based on the total number of processed rows in the source object, not the number of rows
                pertaining to the particular data space</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d154753e120 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Reduce Related List Enrichment Costs

To reduce the cost of Data Cloud services used in related list enrichments, optimize underlying services with these approaches.

- **Define Filter Criteria**—Make sure that your filter criteria is defined to avoid unnecessary costs. We recommend restricting the criteria to the use case that you’re trying to support per enrichment.
- **Monitor and Optimize**—Regularly monitor credit consumption and adjust your configurations as needed to optimize performance and stay within budget constraints.

For more information on how usage is billed, refer to your contract or contact your account executive.

## Direct Billing Points for Copy Field Enrichments

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d154753e241">Digital Wallet Card</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d154753e244">Usage Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d154753e247">Usage Type Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d154753e250">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d154753e241 "><span>Data Services</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d154753e244 ">Data Queries</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d154753e247 ">
              <p>Usage is calculated based on the number of records
                processed. </p>
              <p>The count of records processed depends on the structure of a query as well as
                other related factors such as the total number of records in the objects being
                queried.</p>
              <p style="margin-bottom:0;">When an object is queried in the context of a data space, the number of rows
                processed is based on the total number of processed rows in the source object, not the
                number of rows pertaining to the particular data space.</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d154753e250 ">
              <p>Data queries are used to copy data from Data 360 to Salesforce object
                records. </p>
              <p>When a copy field enrichment is created, Salesforce queries Data
                360 for data to store in the copied field.</p>
              <p>After initial setup, copy field
                data, updates are identified by batch queries and synced into your records
                incrementally.</p>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_actions.htm&amp;type=5&amp;language=en_US" target="_blank">Billing Considerations for Data Actions</a> for
                billing costs when events are below 250,000. Data queries billing costs apply once
                events exceed 250,000.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d154753e241 ">Flex Credits</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d154753e244 ">Data 360 Queries</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d154753e247 ">
              <p>Usage is calculated based on the number of records processed. </p>
              <p>The count of records processed depends on the structure of a query as well as other
                related factors such as the total number of records in the objects being queried.</p>
              <p style="margin-bottom:0;">When an object is queried in the context of a data space, the number of rows processed is
                based on the total number of processed rows in the source object, not the number of rows
                pertaining to the particular data space</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d154753e250 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Reduce Copy Field Enrichment Costs

To reduce the cost of Data Cloud services used in copy field enrichments, optimize underlying services with these approaches.

- **Clearly Define Requirements**—Clearly define the specific data points you need in order to enrich your CRM records. This helps ensure efficient data ingestion and avoids unnecessary costs.
- **Optimize Calculated Insights**—Focus on building efficient Calculated Insights by minimizing the number of Data Cloud records involved. This reduces processing costs and improves performance.
- **Monitor and Optimize**—Regularly monitor credit consumption and adjust your configurations as needed to optimize performance and stay within budget constraints.

For more information on how usage is billed, refer to your contract or contact your account executive.

#### See Also

- [_Salesforce Help_: Data 360 Billable Usage Types](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&release=264.0.0&type=5 "Usage of certain Data 360 features impacts credit consumption. If you purchased credits before February 24, 2026, your org consumes Data Services credits for Data 360 services. Orgs purchasing or renewing after February 24, 2026 can have either Data Services or Flex Credits. To monitor your usage in these Data Services usage categories, access your org’s Digital Wallet. If your org has a Data 360 Profiles-type license, some usage types aren't consumed. For more information on how usage is billed, refer to your contract or contact your account executive.")
- [_Salesforce Help_: About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US)