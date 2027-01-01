---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44f02e1bfc49170af16f9b4b6f5210137dc68cc2b00765d42836a59e65dbf317
title: Get Record Prioritization Data Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_get_record_prioritization_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_get_record_prioritization_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfe9c699507117dfe0a8f69d6da7dc9b439c3cd6ea30656833387624309141b3
description: Get record data and field metadata to prioritize records for a user. This action is used in the Get Opportunity Details flow as part of the Prioritize Opportunities standard agent action.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Get Record Prioritization Data Action

Get record data and field metadata to prioritize records for a user. This action is used in the Get Opportunity Details flow as part of the Prioritize Opportunities standard agent action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the New Action window, search for Prioritization, and select **Get Record Prioritization Data**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134962e81">field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134962e84">description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d134962e81 ">
              <strong class="uicontrol">Layout Type</strong>
            </td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134962e84 ">
              <p>The type of layout, which determines the fields to retrieve data for. Valid values
                are: </p><a name="flow_ref_elements_actions_get_record_prioritization_data__ul_qvj_mwj_mcc"><!-- --></a>
              <ul id="flow_ref_elements_actions_get_record_prioritization_data__ul_qvj_mwj_mcc">
                <li><code>Full</code>: Based on the default Full layout
                  record.</li>
                <li><code>Compact</code>: Based on the primary Compact layout
                  record.</li>
                <li><code>Search</code>: Based on all Search layout records.</li>
              </ul>
              <p style="margin-bottom:0;">The default value is <code>Compact</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d134962e81 ">
              <strong class="uicontrol">Optional Fields</strong>
            </td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134962e84 ">The optional fields to retrieve data for.</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d134962e81 ">
              <strong class="uicontrol">Record ID</strong>
            </td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134962e84 ">Required. The record IDs to retrieve data for.</td>

          </tr>
        </tbody>
      </table>

## Store Output Values

 
| field | description |
| --- | --- |
| **Field Metadata** | The field metadata for the record IDs. |
| **Record Data** | The record data for the record IDs. |

## Usage

The Get Record Prioritization Data action is a part of the Get Opportunity Details flow, which is designed to retrieve record data and field metadata record prioritization. It’s primarily used with the Prioritize Opportunities standard agent action.

## Limitations

This action is limited to usage within a flow. It can’t be invoked through other methods such as Apex, REST API, Agentforce, Prompt Studio, or Einstein Bots. While actions can typically be invoked through frameworks such as InvocableActionService, this specific action is restricted to flows.