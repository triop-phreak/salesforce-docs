---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf789202d7d9e289435c496c28d99164b4e0173fbac3376fb9bf494eefed00db
title: Formulas in Setup with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_agentforce_formula.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_formula.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28fc895501b4c0c64a91ad3af7f65cefe18bb579edc52b8d9795f10624d8e0ab
description: Use Agentforce to get help with Salesforce formulas. Create, modify, explain, validate, and fix formulas directly within Setup pages.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Formulas in Setup with Agentforce

Use Agentforce to get help with Salesforce formulas. Create, modify, explain, validate, and fix formulas directly within Setup pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited, and Developer</strong> Editions with <strong>Foundations</strong> or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61959e76">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61959e76 ">To use Setup with Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61959e76 ">
            <p>The required permissions for Setup with Agentforce. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review access requirements for Setup with Agentforce and how to configure this access for users. All users must be assigned permissions to turn on or use the Setup agent.">Grant Permissions to Use Setup with Agentforce</a>.</p>
            <p>AND</p>
            <p style="margin-bottom:0;">The required permissions for the task listed in the
              table.</p>
          </td>

        </tr>
      </tbody>
    </table>

For more information about the existing **Einstein for Formulas** functionality, see [Get an Explanation for a Formula and Fix Errors with Einstein for Formulas](https://help.salesforce.com/s/articleView?id=platform.formulas_einstein_fix_formula.htm&type=5&language=en_US).

Agentforce can help you with these tasks and requests related to formula management.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:50%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61959e136">Supported Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61959e139">Example Requests</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61959e142">Additional Required User Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d61959e136 ">Get information on supported tasks for formula management</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d61959e139 ">
              <ul>
                <li>“What can you do related to formulas?”</li>

                <li>“How can you help me manage formulas?”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d61959e142 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d61959e136 ">Explain a Salesforce formula</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d61959e139 ">
              <ul>
                <li>“Describe the validation rule formula.”</li>

                <li>“Explain what this formula field does.”</li>

                <li>“What does this default value expression do?”</li>

                <li>“Provide a detailed explanation of what this validation rule formula checks and how it
                  prevents invalid data.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d61959e142 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d61959e136 ">Validate a Salesforce formula</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d61959e139 ">
              <ul>
                <li>“Is this formula valid?”</li>

                <li>“Check this formula.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d61959e142 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d61959e136 ">Fix syntax errors in formulas, such as structural errors, typos, and references to
              nonexistent fields</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d61959e139 ">
              <ul>
                <li>“Fix this formula.”</li>

                <li>“Fix the formula for Annual_Revenue__c in the Account object.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d61959e142 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d61959e136 ">Create a Salesforce formula</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d61959e139 ">
              <ul>
                <li>“Create a formula.”</li>

                <li>“Create a formula on Close Date that checks whether the Close Date falls in the current
                  month or in the next month of the same year.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d61959e142 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d61959e136 ">Modify and fix syntax errors in formulas, such as structural errors, typos, and
              references to nonexistent fields</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d61959e139 ">
              <ul>
                <li>“Modify this formula.”</li>

                <li>“Modify the formula on Close Date to check the next three months in the current
                  year.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d61959e142 ">None</td>

          </tr>
        </tbody>
      </table>

## Formula Considerations

- When both Einstein for Formulas and Setup with Agentforce are enabled in your org, the Setup with Agentforce formula actions take precedence.
- All custom objects and these standard objects are supported for creating and modifying formulas.
    - Account
    - Asset
    - Campaign
    - Case
    - Contact
    - Contract
    - Lead
    - Opportunity
    - Quotes
- Spanning relationships (cross-object fields) aren’t supported when creating and modifying formulas.