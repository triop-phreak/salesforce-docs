---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3b6374ad6efa65c38050b5b15817b8742f5f3297623bc260c2467112924e208
title: Use and Customize Insights Prompt Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/csi_use_customize_prompts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.csi_use_customize_prompts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 416bd6a48d48b2b91d51d0af59407ec7647a2bfad506ec22494727d3dd8eb3c3
description: Set up and customize standard prompt templates to tailor AI-driven insights to your business needs, improve system control, and optimize resource use.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Use and Customize Insights Prompt Templates

Set up and customize standard prompt templates to tailor AI-driven insights to your business needs, improve system control, and optimize resource use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations, with Data Cloud enabled and the Customer Signals Intelligence add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4300e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4300e69 ">To create and edit prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4300e69 ">Prompt Template Manager permission set</td>

          </tr>
        </tbody>
      </table>

## Use Prompt Templates

Apply the standard prompt templates to help the large language model (LLM) generate insights on contact reasons, customer sentiments, key phrases, and product or company names.

1. From Setup, use Quick Find to open Prompt Builder.
2. Search for the template you want to use.
    
    The Customer Signals Intelligence prompt templates each map to an AI service. This table lists each template, its AI service, and what it does.
    
    | Prompt Template | Associated AI Service | Description |
    | --- | --- | --- |
    | Extract Topics | Contact Reason Extraction | Extracts topics from text. |
    | Extract Targeted Sentiment | Targeted Sentiment | Extracts targeted sentiments from text, specifically sentiments that are linked to objects or topics. |
    | Extract Customer Sentiment | Sentiment | Extracts customer sentiment from text. |
    | Extract Objects | Entity Extraction | Extracts objects from text. |
    | Extract Keyphrases | Key Phrase Extraction | Extracts key phrases from text. |
    | Extract Product Insights | Product Insights Extraction | Extracts information about specific products from text. |
3. Click the prompt template to open it.
4. Enter your input text.
5. To see a preview of the generated insights, click **Preview**.

## Modify Prompt Templates

Edit standard prompt templates to align them with your specific business requirements.

1. From Setup, use Quick Find to open Prompt Builder.
2. Search for the prompt template you want to edit and open it.
3. Modify the prompt instructions with details specific to your business needs. Although you can’t change the prompt’s output format, you can edit other parts of the prompt.
    
    For example, you can add specific product names, match your compliance standards by editing guidelines and adding explicit instructions, identify key business terms, and modify length requirements.
4. When you’re done, click **Save As** and select **Save as a New Version**. The new version appears in the **Versions** menu.
5. To activate your new version, click **Activate**.