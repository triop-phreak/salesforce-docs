---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74270741d850b64e11862127f0f17c73678f48bc9184a5f2148eb1c910a499ce
title: Billing Considerations for Intelligent Context
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_billing_considerations_for_intelligent_context.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_intelligent_context.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fa06db09375484fc24931401c297a3685a853b20b26f9618ea31d9f348d0829
description: Use of Intelligent Context impacts the consumption of credits in these usage types.
products:
  - Data 360
release: "264"
---
# Billing Considerations for Intelligent Context

Use of Intelligent Context impacts the consumption of credits in these usage types.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d123683e89">Digital Wallet Card</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d123683e92">Usage Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d123683e95">Usage Type Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d123683e98">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d123683e89 "><span>Data Services</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d123683e92 ">Intelligent Processing</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123683e95 ">Usage is calculated based on the amount of
              unstructured data that is processed using AI-assisted features such as LLM-based parsing,
              LLM-based visual data preprocessing, image processing, Enriched Indexing, and Intelligent
              Context.</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d123683e98 ">
              <p>When LLM-based parsing is used, entire documents are sent to the LLM for
                processing, and size of all documents is reported against "Intelligent Processing”
                usage type. When LLM-based visual data preprocessing is used, only content that
                contains visual elements or tables is sent to LLM for processing. Size of all
                documents from which any content is sent to the LLM for processing is reported
                against "Intelligent Processing” usage type. The sizes of all other documents from
                which no content is sent to the LLM for processing are reported against
                “Unstructured Data Processed” usage type.</p>
              <p style="margin-bottom:0;">The same guideline applies for documents that are uploaded and indexed in
                Intelligent Context.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d123683e89 "><span>Flex Credits</span></td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d123683e92 ">Data 360 Intelligent Processing</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123683e95 "> Usage is calculated based on the
              amount of unstructured data that is processed using AI-assisted features such as LLM-based
              parsing, LLM-based visual data preprocessing, image processing, Enriched Indexing, and
              Intelligent Context.</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d123683e98 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

For more information on how Data 360 usage is billed, refer to your contract or contact your account executive.

#### See Also

- [_Salesforce Help_: Data Services Billable Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&release=264.0.0&type=5 "Usage of certain Data 360 features impacts credit consumption. If you purchased credits before February 24, 2026, your org consumes Data Services credits for Data 360 services. Orgs purchasing or renewing after February 24, 2026 can have either Data Services or Flex Credits. To monitor your usage in these Data Services usage categories, access your org’s Digital Wallet. If your org has a Data 360 Profiles-type license, some usage types aren't consumed. For more information on how usage is billed, refer to your contract or contact your account executive.")
- [_Salesforce Help_: Flex Credits Billable Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm&release=264.0.0&type=5 "Usage of certain Data 360 features impacts credit consumption. To monitor your usage in Flex Credits usage categories, access your org’s Digital Wallet. If your org has a Data 360 Profiles-type license, some usage types aren't consumed. For more information on how usage is billed, refer to your contract or contact your account executive.")
- [_Salesforce Help_: About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&type=5&language=en_US)
- [_Downloadable PDF_: Understanding Credit Consumption: Breaking Down a Use Case](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/EnRelList_UseCase_WP.pdf)
- [_Trailhead_: Get Started with Data 360 Consumption](https://trailhead.salesforce.com/content/learn/modules/data-cloud-credit-consumption-quick-look/get-started-with-data-cloud-credit-consumption)