---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd62a8275c4347ac646c52226f98acd82f89c700bb5548afc8ddbd24317b801c
title: Create and Manage Value Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_manage_value_maps.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_manage_value_maps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8332f2cd83f190ac38099ec1c1b083f223d128f0bb1fdfec84e0b01110639b3
description: Create, update, and delete value maps from the Global Flow Resources page to reuse mapping logic across flows.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create and Manage Value Maps

Create, update, and delete value maps from the Global Flow Resources page to reuse mapping logic across flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the MuleSoft for Flow: Integration add-on. Exceptions are segment-triggered flows, activation-triggered flows, and broadcast flows, which don't require the MuleSoft for Flow: Integration add-on. <strong>Professional</strong> Edition requires the API access add-on. To purchase an add-on, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">MuleSoft for Flow: Integration features used with Agentforce require the Foundations or Agentforce 1 edition. To purchase these editions, contact your Salesforce account executive.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d132038e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132038e74 ">To create, view, edit, and delete MuleSoft for Flow: Integration
              connections:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132038e74 ">Manage Integration Connections</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132038e74 ">To open, edit, create, activate, or deactivate a flow using all flow types,
              elements, and features available in Flow Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132038e74 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132038e74 ">To create and edit External System Change-Triggered flows in the Automation
              app, regardless of sharing settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132038e74 ">
              <p>Manage Flow</p>
              <p>OR</p>
              <p>Create or Edit Flows</p>
              <p>AND</p><a name="automate_flow_build_manage_value_maps__d3661e299"><!-- --></a>
              <ul id="automate_flow_build_manage_value_maps__d3661e299">
                <li>View Flows </li>

                <li>View All Non-Admin Flows </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132038e74 ">To create and edit External System Change-Triggered flows owned by or shared
              with you with Read/Write access in the Automation app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132038e74 ">
              <p>Create or Edit Flows</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Flows</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132038e74 ">To use MuleSoft for Flow: Integration templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132038e74 ">
              <p>Create or Edit Flows</p>
              <p>OR</p>
              <p style="margin-bottom:0;">View Flows</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132038e74 ">To use MuleSoft for Flow: Integration templates as a non-System Admin:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132038e74 ">App Framework Manage Template</td>

          </tr>
        </tbody>
      </table>

Use the centralized Global Flow Resources page to manage [value maps](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_value_map.htm&release=264.0.0&type=5 "A reusable lookup table that maps source values to target values.") outside Flow Builder. All flows that reference a value map automatically reflect its updates. For limitations and considerations of value maps, see [MuleSoft for Flow: Integration Limits & Considerations](https://help.salesforce.com/s/articleView?id=platform.automate_flow_considerations_mulesoft_for_flow_limits.htm&release=264.0.0&type=5).

1. Open the Automation app, and select **Global Flow Resources**.
2. Click **New**, and select **Value Map**.
3. Enter a label, API name, and an optional description. Then select a source data type and target data type.
4. Add at least one source-to-target mapping entry.
    
    Provide a unique source value within the value map.
5. Under **Set Default Behavior**, select how to handle unmapped source values.
    - **Fail the flow**
    - **Pass through as an unmapped value**
    - **Define a default value**
6. Save the value map.
7. Open the value map from the list, and update mappings in the details view.
    
    All dependent flows that reference this value map use the updated entry values.
8. Open the **Flows using Value Map** related view, and inspect referenced flows.
9. Open the value map, and click **Delete**.
    
    You can delete a value map only when no flows reference it.

## Use a Value Map in Transform

Apply a value map in Transform to translate input values before writing them to a target field.

Use this pattern when source and target systems use different value sets for the same business field.

1. Open your flow in Flow Builder and select a connector action that uses field mapping in Transform.
2. In field mapping, locate the target field that requires translated values.
3. Switch the mapping input mode to **Value Mapping**.
4. Select the source input that contains the value to translate.
5. Select an existing value map, or create one if needed.
6. Confirm the mapped output for the target field, and save your flow.
7. Debug the flow and test mapped and unmapped source values.
    
    The flow returns values based on your value map entries and selected default behavior.

If you update value map entries later, dependent flows that reference this value map use the latest entry values without requiring flow metadata changes.