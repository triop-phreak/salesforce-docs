---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0869a33cbf09aed5fdafae1f88c1dc6130e50095079fc84cc4253992a34b038
title: Verify Masked Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_audit_data_mask.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_data_mask.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 207f330f53108b306ee5e60a2442913ca225bf0e972f3bd72e117d24bfce50a2
description: After you have configured data masking to in the Einstein Trust Layer Setup, you'll want to verify that sensitive data is masked and also monitor it over time.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Verify Masked Data

After you have configured data masking to in the Einstein Trust Layer Setup, you'll want to verify that sensitive data is masked and also monitor it over time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with an Einstein for Sales, Einstein for Platform, Einstein for Service, Einstein 1 Service, or Einstein GPT Service add-on. To purchase add-ons, contact your Salesforce account executive.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33710e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33710e64 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33710e64 ">Prompt Template Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33710e64 ">To view and access reports and dashboards</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33710e64 ">Data Cloud User</td>

          </tr>
        </tbody>
      </table>

There are two ways in which you can verify what data is masked.

- Using Prompt Builder, you can see what data will be masked at run time. See [Get to Know Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_get_to_know.htm&release=264.0.0&type=5 "Prompt Builder features a guided, visual layout that takes you through each stage of your prompt’s lifecycle, from creation, to testing, and activation.").
- To monitor data masking activity, build a standard Data 360 report to confirm that sensitive data, such as credit card or phone numbers, are properly masked in your LLM prompts. The following steps walk you through the steps to creating a Data 360 report.

Before you can view data in Data 360, you must [Turn on Einstein Generative AI Data Collection](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&release=264.0.0&type=5 "To collect Einstein generative AI audit and feedback data, turn it on in Einstein Setup. For orgs with only one dataspace, it’s turned on by default when Agentforce is turned on.").

1. From Data Cloud, on the Reports tab, click **Reports**.
2. In the Data Cloud report category, select the **GenAIGatewayRequest** report. This report uses the Generative AI Request data model object (DMO).
3. Click **Start Report**.
4. Add columns to the report.
    
    Here’s a list of columns to add:
    
    - Timestamp
    - Model
    - \# promptTokens
    - Prompt
    - MaskedPrompt
5. Run the report. The report lists all prompts with the data and their corresponding masked text.