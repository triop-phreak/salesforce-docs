---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61ba32ef816d60628b066a52e912a5808aca0d07161681c198a5361ea4bde2bc
title: Ground with Data 360 DMO Merge Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_ground_dmo.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_ground_dmo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 754d12eacc3987b6dc72c3a47cc33984af1a2428430fec554141abbf6ebd9975
description: Ground your prompt templates with data model objects (DMOs) from Data 360 in Prompt Builder.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Ground with Data 360 DMO Merge Fields

Ground your prompt templates with data model objects (DMOs) from Data 360 in Prompt Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73593e67">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73593e67 ">To create and manage prompt templates in Prompt Builder:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73593e67 ">
            <p>Prompt Template Manager permission set</p>
            <ul>
              <li>Manage Prompt Templates</li>

              <li>Execute Prompt Templates</li>

            </ul>
            <p>OR</p>
            <p style="margin-bottom:0;">Customize Application permission set</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73593e67 ">To create and manage retrievers:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73593e67 ">Data Cloud permission set</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73593e67 ">To run prompts with Einstein Search:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73593e67 ">Data Cloud User permission set</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73593e67 ">To access models in AI Models (formerly Einstein Studio) in Prompt Builder:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73593e67 ">AI Models permission set</td>

        </tr>
      </tbody>
    </table>

Data model objects are harmonized groupings of data created from data streams, insights, and other sources. DMOs are the products of organizing and mapping your data in Data 360 and are a critical part of creating connections across all your data.

It only takes two steps to enable Prompt Builder to use your DMO data for grounding in prompt templates. First, use [Data 360 enrichments](https://help.salesforce.com/s/articleView?id=data.c360_a_enrich_your_org_with_data_and_insights.htm&type=5&language=en_US) to create relationships between your DMOs in Data 360 and Salesforce objects. Data 360 enrichments support enriching the Contact and Lead objects in Salesforce. Data 360 supports two types of data relationships between DMOs and Salesforce objects–copy fields and related lists of DMOs on Salesforce objects. You can use data of a supported relationship type relevant to Contact and Lead within Data 360 DMOs for grounding in Prompt Builder.

Then, after the data enrichment is complete, the newly created relationships with DMOs appear as native data within Salesforce CRM and are available for grounding in Prompt Builder just like any other native Salesforce data. You can find your DMO under the **Actions** section of the **Insert Resources** dropdown menu.

#### See Also

- [Enrich Your Org with 360 Data And Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_enrich_your_org_with_data_and_insights.htm&type=5&language=en_US)
- [Work with Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&type=5&language=en_US)
- [_Trailhead_: Customer 360 Data Model for Data 360](https://trailhead.salesforce.com/content/learn/modules/customer-360-data-model-for-customer-data-platform)