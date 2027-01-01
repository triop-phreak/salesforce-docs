---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb0819165db9b582f199d21c00383439df938ffb83b03b210e7819613cd7816e
title: Billing Considerations for Multi-Currency Usage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_billing_considerations_for_multi_currency.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_multi_currency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dec94162705c65f63bc7becc474ed3269fe772b6b23813b371c6b22be41e0f52
description: Use of multiple currencies in Data 360 impacts the consumption of credits in these usage types. Credits are consumed for setting up currencies and maintaining them over time.
products:
  - Data 360
release: "264"
---
# Billing Considerations for Multi-Currency Usage

Use of multiple currencies in Data 360 impacts the consumption of credits in these usage types. Credits are consumed for setting up currencies and maintaining them over time.

Use Digital Wallet to check which consumption cards are active in your org, find out how many credits are available on each card, and determine how many credits have been consumed in each usage type.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d217834e85">Digital Wallet Consumption Card</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d217834e88">Usage Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d217834e91">Usage Type Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d217834e94">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Digital Wallet Consumption Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d217834e85 "><span>Data Services</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d217834e88 ">Batch Data Pipeline (External Data Pipeline)</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217834e91 ">Usage is calculated based on the number of rows
              batch data processed by Data 360 data streams across all connectors, with the exception of
              structured data ingested via the Internal Data Pipeline.</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d217834e94 ">
              <p style="margin-bottom:0;">There’s no billing impact if there are no changes to the currencies in your CRM orgs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Consumption Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d217834e85 "><span>Data Services</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d217834e88 ">Batch Data Transforms</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217834e91 ">
              <p>Usage is calculated based on the higher of the
                number of rows read or number of rows written.</p>
              <p style="margin-bottom:0;">For incremental batch data transforms,
                after the first time a transform runs, usage is based on the number of rows that have
                changed since the previous run.</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d217834e94 ">
              <p style="margin-bottom:0;">There’s no billing impact when there are no changes to the currencies in your CRM
                orgs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Consumption Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d217834e85 "><span>Flex Credits</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d217834e88 ">Data 360 Prep</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217834e91 ">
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

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d217834e94 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

For more information on how usage is billed, refer to your contract or contact your account executive.