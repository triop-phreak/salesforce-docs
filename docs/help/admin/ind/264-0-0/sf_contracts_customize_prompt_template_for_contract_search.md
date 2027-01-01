---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3afc729bd28880587c0f888e7685bcce99f0321d2c7c6c3a6ad3d59caaff6206
title: Customize Prompt Templates for Contract Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_customize_prompt_template_for_contract_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_customize_prompt_template_for_contract_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56023b857c6d816922976472d86fe3c81554a1a018f1c36e14b13fb6c7da0436
description: Tailor prompt templates to improve the accuracy and relevance of contract search results for your business needs. Using Prompt Builder, select standard templates such as Contract Q&A or Summarize Contract, save them as new versions, and then customize as needed.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Customize Prompt Templates for Contract Search

Tailor prompt templates to improve the accuracy and relevance of contract search results for your business needs. Using Prompt Builder, select standard templates such as Contract Q&A or Summarize Contract, save them as new versions, and then customize as needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Einstein for Sales, Einstein for Platform, or Einstein for Service add-on, Revenue Cloud Advanced, or Einstein for Industries (X).</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17647e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17647e72 ">To customize prompt templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17647e72 ">Prompt Template Manager permission set</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Prompt Builder**.
2. Select a contract search related template to customize.
    - Contract Q&A
    - Summarize Contract
3. Make the required changes.
4. Click **Save As** and select **Save as a New Version**.
5. Save your changes and click **Activate**.

#### See Also

- [Ingredients of a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_template_ingredients.htm&type=5&language=en_US)
- [Override a Standard Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_override_standard_template.htm&type=5&language=en_US)