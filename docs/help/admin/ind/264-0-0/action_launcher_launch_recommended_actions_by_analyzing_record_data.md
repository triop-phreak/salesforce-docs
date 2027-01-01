---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee75039e79ac61a458bfe8794daa5d506bb11a9957deedafa98b434cb6a3e856
title: Launch Recommended Actions by Analyzing Record Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/action_launcher_launch_recommended_actions_by_analyzing_record_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.action_launcher_launch_recommended_actions_by_analyzing_record_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 361f87a8639f30b8146a0b004f79a6a8e8275a5bf7d38f0ace89c8b6596137df
description: To assist your customers, Action Launcher can analyze record data and find recommended actions. This method suggests actions by deriving the appropriate purpose from non-conversation record data, such as the Case Subject and Case Description.
products:
  - Manufacturing
release: "264"
---
# Launch Recommended Actions by Analyzing Record Data

To assist your customers, Action Launcher can analyze record data and find recommended actions. This method suggests actions by deriving the appropriate purpose from non-conversation record data, such as the Case Subject and Case Description.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.action_launcher_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Action Launcher in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3484e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3484e83 ">To launch actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3484e83 ">
              <p>Industry Service Excellence </p>
              <p style="margin-bottom:0;">AND </p>
              <p style="margin-bottom:0;">Einstein for Service Innovations</p>
            </td>

          </tr>
        </tbody>
      </table>

To use Recommended Actions, [enable recommended actions](https://help.salesforce.com/s/articleView?id=ind.action_launcher_enable_recommended_actions.htm&type=5&language=en_US). In Action Launcher, turn on Recommended Actions.

You configure the Einstein Prompt Template. The template instructs the generative engine (Einstein) on how to analyze the text in specified record fields and suggest recommended actions.

When a user views a record page, Action Launcher uses a prompt template to analyze the record data. The system then automatically finds recommended actions based on fields like the Case Subject.

1. To search for an action, click **Show Topics** on Action Launcher.
    
    Action Launcher shows two topics, and selects the first topic by default.
2. Select a topic on Action Launcher.
    
    A list of recommended actions appears.
3. To initiate a recommended action, click the action on Action Launcher. See [Create an Action Launcher Prompt Template](https://help.salesforce.com/s/articleView?id=ind.action_launcher_create_an_action_launcher_prompt_template.htm&release=264.0.0&type=5 "Configure an Einstein prompt template to instruct the generative AI engine about how to derive the action's purpose from text, such as the case subject and description.").