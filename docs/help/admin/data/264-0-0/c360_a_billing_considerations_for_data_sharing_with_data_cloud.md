---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8db4952143439335f8330e9904ba6566a151000060d6c6445efabcbd0057878a
title: Billing Considerations for Data Sharing Between Data 360 Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_billing_considerations_for_data_sharing_with_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_sharing_with_data_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51afb2a7f75d4e1a16fbcf3f002e0355602883eba8c470ca0dcb7e9181ecdbf9
description: Data Sharing Between Data 360 Orgs impacts the consumption of credits used for billing on both the source and target orgs.
products:
  - Data 360
release: "264"
---
# Billing Considerations for Data Sharing Between Data 360 Orgs

Data Sharing Between Data 360 Orgs impacts the consumption of credits used for billing on both the source and target orgs.

Use Digital Wallet to check which consumption cards are active in your org, find out how many credits are available on each card, and determine how many credits have been consumed in each usage type.

Some usage types aren't metered for certain licenses or editions, such as a Data 360 Profiles license or Agentforce 1 Edition. Check your licenses and review license documentation for more information.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)

Tip

This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US&type=5).

## Data 360 Usage

When you use Data 360 for data collection and processing, your org consumes credits from either the Data Services consumption card or the Flex Credits consumption card.

- If your contract included Data Service Credits, those are consumed for all Data 360 usage.
- If you run out of Data Service Credits, your org is billed at your Data Service Credit overage rate for the remainder of your term unless more credits are added.
- If you have Flex Credits for Data 360, those credits are consumed instead.

Data Services and Flex Credits organize data services within different usage type groupings. For more information, see [Data Services Billable Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5&language=en_US) and [Flex Credits Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm&type=5&language=en_US). To check multipliers for each usage type, see the [Multipliers for Data Services Rate Card](https://www.salesforce.com/data/rates/multipliers/) or the [Agentforce & Data 360 Flex Credits Rate Card](https://www.salesforce.com/agentforce/rates/). The cost of each credit is determined by your contract.

## Usage Types Consumed on the Source Org

A source org is a Data 360 org that shares Data 360 objects with another Data 360 org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d238308e99">Digital Wallet Card</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d238308e102">Usage Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d238308e105">Usage Type Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d238308e108">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e99 "><span>Data Services</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e102 ">Data Queries</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e105 ">
              <p>Usage is calculated based on the number of records
                processed. </p>
              <p>The count of records processed depends on the structure of a query as well as
                other related factors such as the total number of records in the objects being
                queried.</p>
              <p style="margin-bottom:0;">When an object is queried in the context of a data space, the number of rows
                processed is based on the total number of processed rows in the source object, not the
                number of rows pertaining to the particular data space.</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e108 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e99 "><span>Flex Credits</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e102 ">Data 360 Queries</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e105 ">
              <p>Usage is calculated based on the number of records processed. </p>
              <p>The count of records processed depends on the structure of a query as well as other
                related factors such as the total number of records in the objects being queried.</p>
              <p style="margin-bottom:0;">When an object is queried in the context of a data space, the number of rows processed is
                based on the total number of processed rows in the source object, not the number of rows
                pertaining to the particular data space</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e108 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Usage Types Consumed on the Target Org

A target org is a Data 360 org that receives a data share from another Data 360 org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d238308e188">Digital Wallet Card</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d238308e191">Usage Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d238308e194">Usage Type Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d238308e197">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e188 "><span>Data Services</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e191 ">Data Federation or Sharing Rows
              Accessed</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e194 ">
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

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e197 ">This usage type applies to the target org for all queries, regardless of cloud
              or region.</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e188 "><span>Flex Credits</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e191 ">Data 360 Zero Copy Sharing-Out</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e194 ">
              <p>Usage is calculated based on the number of rows returned to fulfill an external
                data lake’s data share request. The number of rows accessed depends on the structure of the
                query and isn’t the same as the number of rows in the source data.</p>
              <p>For data sharing
                between Data Cloud orgs, this usage type applies to the target org for all
                queries.</p>
              <p style="margin-bottom:0;">Data 360 is hosted only on Amazon Web Services (AWS) across multiple AWS
                regions. Same region is when Data Cloud and the data share target are hosted in the same
                AWS region. Same cloud is when Data Cloud and the data share target are hosted on the same
                cloud.</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e197 ">This usage type applies to the target org for all queries, regardless of cloud
              or region.</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e188 "><span>Data Services</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e191 ">Data Queries</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e194 ">
              <p>Usage is calculated based on the number of records
                processed. </p>
              <p>The count of records processed depends on the structure of a query as well as
                other related factors such as the total number of records in the objects being
                queried.</p>
              <p style="margin-bottom:0;">When an object is queried in the context of a data space, the number of rows
                processed is based on the total number of processed rows in the source object, not the
                number of rows pertaining to the particular data space.</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e197 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e188 "><span>Flex Credits</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e191 ">Data 360 Queries</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e194 ">
              <p>Usage is calculated based on the number of records processed. </p>
              <p>The count of records processed depends on the structure of a query as well as other
                related factors such as the total number of records in the objects being queried.</p>
              <p style="margin-bottom:0;">When an object is queried in the context of a data space, the number of rows processed is
                based on the total number of processed rows in the source object, not the number of rows
                pertaining to the particular data space</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d238308e197 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

For more information on how Data 360 usage is billed, refer to your contract or contact your account executive.

#### See Also

- [_Salesforce Help_: Data 360 Billable Usage Types](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&release=264.0.0&type=5 "Usage of certain Data 360 features impacts credit consumption. If you purchased credits before February 24, 2026, your org consumes Data Services credits for Data 360 services. Orgs purchasing or renewing after February 24, 2026 can have either Data Services or Flex Credits. To monitor your usage in these Data Services usage categories, access your org’s Digital Wallet. If your org has a Data 360 Profiles-type license, some usage types aren't consumed. For more information on how usage is billed, refer to your contract or contact your account executive.")
- [_Salesforce Help_: About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US)