---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec0c93798d97776d8e210c2685e0faf3008239ef1fb62e1a10258dd1d2dbdbc5
title: Create an Action Launcher Prompt Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/action_launcher_create_an_action_launcher_prompt_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.action_launcher_create_an_action_launcher_prompt_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b684ba277968733f941a46789c2a91dc8e7c9e27af9b08dab24a585d6eee9f5
description: Configure an Einstein prompt template to instruct the generative AI engine about how to derive the action's purpose from text, such as the case subject and description.
products:
  - Manufacturing
release: "264"
---
# Create an Action Launcher Prompt Template

Configure an Einstein prompt template to instruct the generative AI engine about how to derive the action's purpose from text, such as the case subject and description.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.action_launcher_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Action Launcher in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d415e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d415e83 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d415e83 ">Prompt Template Manager permission set: Manage Prompt Templates and Execute Prompt
              Templates</td>

          </tr>
        </tbody>
      </table>

When Contact Center Agents (CCAs) want to view topics, Action Launcher first retrieves information from the related Salesforce record page. It then supplies that data to the prompt template and processes the template instructions to identify the purpose. Finally, Action Launcher recommends actions.

A Flex prompt template is necessary to accommodate the flexible logic that's required to interpret contextual data from records. For example, configure Action Launcher on an Account page. Only prompt templates that have the Account object specified as an input appear for selection in the Lightning App Builder interface.

The template can include other objects, such as Case, as additional inputs. If the Account page loads as a subtab of the Case page, the system makes details from both objects available. This hierarchical relationship between objects helps contextual understanding for accurate action recommendations.

1. Create a Flex prompt template by using Prompt Builder. See [Create a Flex Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_create_flex_prompt_template.htm&type=5&language=en_US).
2. Define the instructions within the prompt template that tell the generative AI engine (Einstein) how to derive the action's purpose from the text. Make sure that the template specifies the text fields from which the purpose must be derived.
    
    The new template is now available to search and select in the Lightning record page. See [**Add the Action Launcher Component to a Page**](https://help.salesforce.com/s/articleView?id=ind.add_the_action_launcher_component_to_a_page.htm&type=5&language=en_US).