---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca6a27223abd12a55b8df902c527913e008bb5b9d48c9fdae9b3b8fbf6e52ae4
title: Save a Draft of Your Flow as You Build
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_save_a_draft_as_you_build.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_save_a_draft_as_you_build.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8a47d73cdf52dca60d3af13cea9cba9c8ef06fb472fcaa928b2f2cbe986447c
description: You can interact with your flow while an element is open and access the toolbar while editing that element. And you don't need to finish configuring an element before saving your flow.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Save a Draft of Your Flow as You Build

You can interact with your flow while an element is open and access the toolbar while editing that element. And you don't need to finish configuring an element before saving your flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d263041e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d263041e62 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d263041e62 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

These steps show you how you can save an in-progress flow with errors and see the warnings the draft generates.

The property window for most elements is now a panel on the Flow Builder canvas. A panel-based property editor isn't available for Screen and Action elements.

Panel-based property editors don't work in free-form. You can't save a draft in free-form.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create the type of flow that you want to use.
    - From the Automation app, click **New**, then click the category, and then the flow type. For example, to create a record-triggered flow, click **Triggered** | **Record-Triggered Flow**.
    - From Setup, click **New Flow**, then click the category, and then the flow type. For example, to create a screen flow, click **Screens** | **Screen Flow**..
3. Add any element except a Screen or Action to the canvas.
4. Configure the element in the property editor. To intentionally create an error, leave some of the configuration values unspecified.
5. To retain your changes and return to the canvas, click ![X button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_close_element_panel.png)
6. Review the draft of your flow on the canvas. Note the error icon.
    
    ![Flow on the canvas with the error symbol next to the element.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_save_a_draft_initial_error.png)
7. To see warnings about errors in the draft, save the flow.
    
    Your flow is saved, despite having errors. The warning icon (![Warning icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_save_draft_yield.png)) indicates that there are warnings for the flow.
    
    ![Flow on canvas with error symbol and yield symbol displayed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_save_a_draft_second_error.png)
8. To view the details of the warnings about errors in the draft flow, click ![Yield symbol](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_save_draft_yield.png) 
    
    ![Flow on canvas with errors displayed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_save_a_draft_third_error.png)
9. Continue configuring your flow until there are no errors.