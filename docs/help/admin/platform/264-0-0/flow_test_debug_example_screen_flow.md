---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac69dc7264e7b3fbb861337a982b7f5bfa035cf11616dcb25a8ad300c86a0b71
title: Debug a Screen Flow with the Debugger Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_test_debug_example_screen_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_test_debug_example_screen_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12e975923aa0ff860669d76e5cd45f6c0aeb839af7ca3eb8bad3dcebda32544a
description: Debug a screen flow that uses information collected from the screen flow's registration form to create a contact for each policy beneficiary.
release: "264"
---
# Debug a Screen Flow with the Debugger Example

Debug a screen flow that uses information collected from the screen flow's registration form to create a contact for each policy beneficiary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d149555e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149555e53 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149555e53 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

Before activating and distributing your screen flow, you debug the flow to troubleshoot any flow failure.

1. Create or open the [Registration forms](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_loop_through_user_input_in_the_repeater_screen_component.htm&release=264.0.0&type=5 "Add a Repeater component to a screen, and then add child components to represent a beneficiary on a policy. Loop over the output Repeater component to create a collection of Contact records. Then use the collection to create a Contact record for each beneficiary.") screen flow in Flow Builder.
2. Click **Debug**.
3. Set the debug options.
    
    If you want to run the flow as another user, ensure that **Let admins debug flows as other users** is enabled in **Process Automation Settings**.![Flow Debug window with debugging options and input variables](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_debug_screen_flow.png)
4. Click **Run**.
    
    The debug details for the run appear in a panel on the right.
5. Enter the values in the required fields.
    
    ![Debug Details panel showing the registration form screen created by the flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_debug_screen_flow_forms.png)
6. Click **Next**.
7. Review the Debug Details to see the results.
8. (Optional) To restart the flow by using the same or different values for the input variables, click **Change Inputs or Run Again**.
    
    You can’t convert the debug run to a test in the screen flow.