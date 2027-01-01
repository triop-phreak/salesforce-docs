---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2749232cd55eedf8578eb91907171cd14a42fb878ca07bff75d8d4d9e215fae1
title: Billing Considerations for Data Prism
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_billing_considerations_for_data_prism.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_billing_considerations_for_data_prism.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5ed1130fd7592875ca574c02c8845b5e75efe94935916f22114557ea26e5d84
description: Data Prism uses Data 360 to query sample data and Einstein Requests to call generative AI. Data Prism is called by the Agentforce QueryRecords action and the Data 360 Einstein Segment creation feature. Use of Data Prism impacts the consumption of credits used for billing in these usage types.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Billing Considerations for Data Prism

Data Prism uses Data 360 to query sample data and Einstein Requests to call generative AI. Data Prism is called by the Agentforce QueryRecords action and the Data 360 Einstein Segment creation feature. Use of Data Prism impacts the consumption of credits used for billing in these usage types.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_tip.png)

Tip

This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US&type=5).

Credits aren’t consumed for initial setup of Data Prism. After initial setup, credits are consumed when data is queried and when Data Prisms is used to generate or embed data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:16.666666666666664%">
        <col style="width:16.666666666666664%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d212295e59">Digital Wallet Card</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d212295e62">Usage Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d212295e65">Usage Type Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d212295e68">Notes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d212295e59 "><span>Data Services</span></td>

          <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d212295e62 ">Data Queries</td>

          <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d212295e65 ">
            <p>Usage is calculated based on the number of records
              processed. </p>
            <p>The count of records processed depends on the structure of a query as well as
              other related factors such as the total number of records in the objects being
              queried.</p>
            <p style="margin-bottom:0;">When an object is queried in the context of a data space, the number of rows
              processed is based on the total number of processed rows in the source object, not the
              number of rows pertaining to the particular data space.</p>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d212295e68 ">Data prism uses data queries to retrieve sample data once a year.</td>

        </tr>
        <tr class="">
          <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d212295e59 ">Einstein Requests</td>

          <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d212295e62 ">Standard</td>

          <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d212295e65 ">
            <p>Einstein Requests is a usage metric for generative AI. The use of generative AI
              capabilities, in either a production or sandbox environment, consumes Einstein
              Requests and possibly Data Cloud credits.</p>
            <p style="margin-bottom:0;">API calls to the LLM gateway use Einstein Requests. For each API call to the LLM
              gateway, the number of Einstein Requests used depends on the API call size factor
              and the LLM usage type multiplier.</p>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d212295e68 ">Einstein Requests aren’t billed when using Data Prism in Einstein Segment
            creation.</td>

        </tr>
        <tr class="">
          <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d212295e59 "><span>Data Storage</span></td>

          <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d212295e62 ">Storage Beyond Allocation</td>

          <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d212295e65 ">Usage is calculated based on the amount of
            storage used above the amount allocated.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d212295e68 ">Identity resolution stores the output of ruleset runs in <span>Data 360</span> data model
            objects.</td>

        </tr>
      </tbody>
    </table>

For more information on how Data 360 usage is billed, refer to your contract or contact your account executive.

#### See Also

- [_Salesforce Help_: Data 360 Billable Usage Types](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&language=en_US)
- [_Salesforce Help_: Generative AI Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&language=en_US)