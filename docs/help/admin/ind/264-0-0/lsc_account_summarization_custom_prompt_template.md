---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 230d16135e15d2b6a77352d124b916fc117c5c89c063ae0ffe42208dc24f6a97
title: Create a Custom Prompt Template for Account Summarization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_summarization_custom_prompt_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_custom_prompt_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f2c6225cf62f673bf1399cdf5bdcd455e0a9b87fb53934e124f868d113f612b
description: Configure a custom prompt template to modify the summarization guidelines, add input data, and update the categorization details. When you modify the objects and fields in the cross-object graph, you must update the prompt to summarize the details of the objects and fields you added.
products:
  - Life Sciences
release: "264"
---
# Create a Custom Prompt Template for Account Summarization

Configure a custom prompt template to modify the summarization guidelines, add input data, and update the categorization details. When you modify the objects and fields in the cross-object graph, you must update the prompt to summarize the details of the objects and fields you added.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise and Unlimited Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement, Agentforce for LifeSciences Cloud, Einstein GPT Prompt Builder, and Einstein GPT Platform Add-on licenses, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35897e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35897e60 ">To use Account Summarization:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35897e60 ">Life Science Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35897e60 ">To use prompt templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35897e60 ">
              <p>Prompt Template User permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Access Life Sciences Customer
                Engagement Agentforce</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter and select **Prompt Builder**.
2. Select **Summarize Provider Account Related Information**.
3. Click the dropdown next to Save As and select click **Save as a New Version**.
4. Make modifications to the prompt as per your preference.
    
    Make sure that the output of the prompt template is in this format.
    
    `{"keyInfo": [{"sectionName": "","sectionData": [{"data": ""}]}],"changeInfo": [{"sectionName": "","sectionData": [{"data": ""}]}]}`
5. In Template Settings, choose a model.
6. Activate the prompt.

To use a custom prompt, you must override the autolaunched Generate Provider Account Territory Summary flow and associate the custom prompt with a new version of the flow.

#### See Also

- [Create a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_build_template.htm&type=5&language=en_US)