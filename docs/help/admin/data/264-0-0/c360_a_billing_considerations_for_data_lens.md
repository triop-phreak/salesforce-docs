---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c2e5a4089d645e32e4d4f30f65465f0bd19e1cc5387d6fd35593fa0580e817d
title: Billing Considerations for Data Lens
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_billing_considerations_for_data_lens.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_lens.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da30ff8be1b2723c3a0e9aed2c683252938bcf985049fe8270f5f03333e09686
description: Data Lens uses the Data 360 query layer to fetch and display live data previews, which consumes credits from your Data Services or Flex Credits consumption card.
products:
  - Data 360
release: "264"
---
# Billing Considerations for Data Lens

Data Lens uses the Data 360 query layer to fetch and display live data previews, which consumes credits from your Data Services or Flex Credits consumption card.

Each time Data Lens loads a data preview in Segments, Data Lake Objects, Data Model Objects, or the Data Transform Builder, it consumes Data Queries credits from your Data Cloud Service consumption card or Data 360 Queries credits from your Flex Credits consumption card.

Use Digital Wallet to check which consumption cards are active in your org, find out how many credits are available on each card, and determine how many credits have been consumed in each usage type.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)

Tip

This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US&type=5).

Some usage types aren't metered for certain licenses or editions, such as a Data 360 Profiles license or Agentforce 1 Edition. Check your licenses and review license documentation for more information.

## Data 360 Usage

When you use Data 360 for data collection and processing, your org consumes credits from either the Data Services consumption card or the Flex Credits consumption card.

- If your contract included Data Service Credits, those are consumed for all Data 360 usage.
- If you run out of Data Service Credits, your org is billed at your Data Service Credit overage rate for the remainder of your term unless more credits are added.
- If you have Flex Credits for Data 360, those credits are consumed instead.

Data Services and Flex Credits organize data services within different usage type groupings. For more information, see [Data Services Billable Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5&language=en_US) and [Flex Credits Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm&type=5&language=en_US). To check multipliers for each usage type, see the [Multipliers for Data Services Rate Card](https://www.salesforce.com/data/rates/multipliers/) or the [Agentforce & Data 360 Flex Credits Rate Card](https://www.salesforce.com/agentforce/rates/). The cost of each credit is determined by your contract.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208729e98">Digital Wallet Card</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208729e101">Usage Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208729e104">Usage Type Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208729e107">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d208729e98 "><span>Data Services</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d208729e101 ">Data Queries</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208729e104 ">
              <p>Usage is calculated based on the number of records
                processed. </p>
              <p>The count of records processed depends on the structure of a query as well as
                other related factors such as the total number of records in the objects being
                queried.</p>
              <p style="margin-bottom:0;">When an object is queried in the context of a data space, the number of rows
                processed is based on the total number of processed rows in the source object, not the
                number of rows pertaining to the particular data space.</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d208729e107 ">Data Lens fetches data to populate data previews using data queries.</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d208729e98 "><span>Flex Credits</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d208729e101 ">Data 360 Queries</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208729e104 ">
              <p>Usage is calculated based on the number of records processed. </p>
              <p>The count of records processed depends on the structure of a query as well as other
                related factors such as the total number of records in the objects being queried.</p>
              <p style="margin-bottom:0;">When an object is queried in the context of a data space, the number of rows processed is
                based on the total number of processed rows in the source object, not the number of rows
                pertaining to the particular data space</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d208729e107 ">When an object is queried in the context of a data space, the number of rows
              processed is based on the total number of processed rows in the source object, not
              the number of rows pertaining to the particular data space.</td>

          </tr>
        </tbody>
      </table>

For more information on how usage is billed, refer to your contract or contact your account executive.

## Reduce Data Lens Costs

- **Sample, Don't Scan:** Use Segment Preview, which samples a statistically sufficient set of records rather than scanning the full dataset. Billing is based on the sampled records, not the total records in the underlying object.
- **Refine First:** Refine your segment criteria before previewing to reduce the number of records returned.
- **Focus Your Fields:** Use the List View to hide unnecessary fields and focus queries on only the data you need.
- **Preview Before Publishing:** Preview segments before activation to confirm accuracy and avoid costly re-runs after publishing.

## Understand Data Lens Credit Consumption

- **Credit Type:** Credits are consumed under Data Queries or Data 360 Queries in Digital Wallet—not Segmentation—and are based on the number of records processed each time a preview loads.
- **Record Count:** The total record count depends on your query structure and the size of the objects being queried.
- **Sampled Billing:** Segment Preview bills based on a sampled subset of records, not the full dataset.
- **Cost Consistency:** Previewing a large object costs the same as a small one, as long as the sample size is consistent.