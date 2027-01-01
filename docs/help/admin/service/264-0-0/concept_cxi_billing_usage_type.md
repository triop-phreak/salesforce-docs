---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df45d7e6299bfebdba2203e8faae148a9ae9874e97612e06836c94184a7c02dd
title: Billing Considerations for Customer Signals Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/concept_cxi_billing_usage_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.concept_cxi_billing_usage_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f67739544fa2cfddaf2f405a6542c80e77ad4cb86d319b17215cdb776f1f6eb3
description: Customer Signals Intelligence collects and analyzes customer data from various channels to provide actionable insights that improve the overall customer experience. It's a consumption-based product that uses Data Cloud credits, and Flex credits. Customer Signals Intelligence consumes credits used for billing based on your usage of the feature.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Billing Considerations for Customer Signals Intelligence

Customer Signals Intelligence collects and analyzes customer data from various channels to provide actionable insights that improve the overall customer experience. It's a consumption-based product that uses Data Cloud credits, and Flex credits. Customer Signals Intelligence consumes credits used for billing based on your usage of the feature.

### Required Editions

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-customer_experience_intelligence-264-0-0-production-enus/bc445101-86f1-4f87-866a-b02f744e34e3/images/icon_tip.png)

Tip

For this product, you can access Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US&type=5).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with <span>Data 360</span> enabled and the Customer Signals Intelligence add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:19.607843137254903%">
        <col style="width:19.607843137254903%">
        <col style="width:19.607843137254903%">
        <col style="width:41.1764705882353%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4109e87">Card</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4109e90">Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4109e93">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4109e96">Notes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e87 ">Flex Credits</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e90 ">Flex Credits</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e93 ">Usage is calculated based on API calls to the LLM gateway. For example, when you
            generate insight using CSI API calls are made to the LLM gateway.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e96 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&amp;type=5&amp;language=en_US" target="_blank">Einstein Usage</a></td>

        </tr>
        <tr class="">
          <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e87 ">Data Services</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e90 ">Batch Data Pipeline</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e93 ">Usage is calculated based on the amount of batch data processed by <span>Data 360</span> data streams across all connectors. </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e96 ">Batch data pipeline is used to ingest data into <span>Data 360</span> if
            you select the CRM Connector during feature setup. This includes historic data
            ingested when you enable channels during activation.</td>

        </tr>
        <tr class="">
          <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e87 ">Data Services</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e90 ">Data Queries</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e93 ">
            <p>Usage is calculated based on the number of records processed. </p>
            <p style="margin-bottom:0;">The count of
              records processed depends on the structure of a query as well as other related
              factors such as the total number of records in the objects being
              queried.</p>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e96 ">See <span>Data 360</span><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&amp;language=en_US" target="_blank"> Billable Usage Types</a>
          </td>

        </tr>
        <tr class="">
          <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e87 ">Data Services</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e90 ">Batch Data Transforms</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e93 ">
            <p>Usage is calculated based on the higher of the number of rows read or number of
              rows written.</p>
            <p style="margin-bottom:0;">For incremental batch data transforms, after the first time a transform runs, usage
              is based on the number of rows that have changed since the previous run.</p>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e96 ">See <span>Data 360</span><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&amp;language=en_US" target="_blank"> Billable Usage Types</a>
          </td>

        </tr>
        <tr class="">
          <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e87 ">Data Services</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e90 ">Streaming Data Pipeline </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e93 ">Usage is calculated based on the number of records ingested by data streams with
            stream processing. Data streams with stream processing include web, mobile, and
            streaming ingestion API.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e96 ">Streaming data pipeline is used to ingest data into <span>Data 360</span>
            if you select the Custom Connector during feature setup.</td>

        </tr>
        <tr class="">
          <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e87 ">Data Services</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e90 ">Streaming Actions (including lookups)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e93 ">Usage is calculated based on the number of records processed. A lookup is an
            enrichment from a related object. </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d4109e96 ">See <span>Data 360</span><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&amp;language=en_US" target="_blank"> Billable Usage Types</a>
          </td>

        </tr>
      </tbody>
    </table>