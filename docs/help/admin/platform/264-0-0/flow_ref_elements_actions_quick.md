---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0350ad51dc05c576d28fdcfc391abc785ac1cf44c1b71f3138f8a52996a14b62
title: Global or Object-Specific Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_quick.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_quick.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e20915a9800fb9977358733bb80602303ab8a030100febb7ad6ca78c53a1f4e0
description: Call an object-specific or global action that’s already been configured in your org. Only Create, Update, and Log a Call actions are available.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Global or Object-Specific Action

Call an object-specific or global action that’s already been configured in your org. Only Create, Update, and Log a Call actions are available.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the Action field, select the object-specific or global action to configure.

The API name for each object-specific action is prefixed with the object it’s associated with, such as quickAction-Task.UpdatePriority. The API name for each global action has no prefix, such as quickAction-NewAccount.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.825311942959%">
          <col style="width:82.174688057041%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d246621e78">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d246621e81">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d246621e78 ">
              <strong class="uicontrol">Related Record ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d246621e81 ">
              <p>Only for object-specific actions. The ID of the record from which the action
                runs. </p>
              <p>For example, the action creates a case that’s associated with a given
                account. Assign the ID for that account to <strong class="uicontrol">Related Record
                  ID</strong>.</p>
              <p style="margin-bottom:0;">This parameter accepts single-value resources of any type.
                That value is treated as text.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d246621e78 ">
              <var>Input Parameter</var>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d246621e81 ">
              <p>Varies for each action. </p>
              <p>The action layout determines which parameters are
                required. Required parameters appear by default and can’t be removed.

                If a required field has a default or predefined value, that field is optional in
                object-specific and global actions in the flow. If you later remove the field’s
                default or predefined value and you didn’t set a value in the flow, the interview
                fails at run time.</p>
              <p style="margin-bottom:0;">The value must be compatible with the parameter. </p>
            </td>

          </tr>
        </tbody>
      </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example Your org has an object-specific action that creates a case record on an account. The flow calls that action at run time and uses values from earlier in the flow to identify the account ID.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note At run time, the record isn’t created or updated until the interview’s transaction completes. Transactions are complete when the interview either finishes or runs a Screen, Local Action, or Wait element.

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")
- [Flow Elements](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements.htm&release=264.0.0&type=5 "An element represents an action that the flow can run. Examples include reading or writing Salesforce data, displaying information and collecting data from flow users, running business logic, or manipulating data.")
- [Customize What Happens When a Flow Fails](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_fault.htm&release=264.0.0&type=5 "Learn how fault paths customize what happens when a flow fails. Choose how to notify admins, guide users, and take a follow-up action.")
- [Move and Connect Elements to Change a Flow Route](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_route_add.htm&release=264.0.0&type=5 "Identify which elements the flow runs and in what order by connecting the elements on your canvas together. To change the run order, move elements and add or remove connectors.")