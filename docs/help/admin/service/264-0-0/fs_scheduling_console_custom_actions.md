---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc58a10622e2cee6c9527ced5b72efb1184a713221ca57a8004fed2fb42997da
title: Custom Actions in the Scheduling Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_scheduling_console_custom_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_custom_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bcd69c85b6521417560feec93d10ab632447b3437cf8a5a3482c90df895875d
description: Extend the Scheduling Console with custom actions that give dispatchers quick access to org-specific automations and workflows directly from the Gantt, service appointment list, map, and console header.
products:
  - Field Service
release: "264"
---
# Custom Actions in the Scheduling Console

Extend the Scheduling Console with custom actions that give dispatchers quick access to org-specific automations and workflows directly from the Gantt, service appointment list, map, and console header.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

Custom actions let you tailor the Scheduling Console to your organization's specific workflows and business processes. Dispatchers can then run them from multiple locations within the console.

When building custom actions, design them around real dispatcher workflows — such as bulk updates, emergency response handling, or territory-wide scheduling changes.

You can add custom actions to several locations in the Scheduling Console:

- Service appointment popovers on the Gantt, the service appointment list, and the map.
- The service resource popover, resource absence popover, and break popover on the Gantt.
- The service appointment side panel.
- The action bar on the Gantt and in the service appointment list, when one or more records are selected.
- The **More Actions** menu in the console header, for custom actions that don't require selecting a record.

When you create a custom action, you specify the **Action Type**, which determines how the action launches when a dispatcher clicks it. Use autolaunched flows or Apex actions for background automation, such as bulk reassignment or scheduling updates. Use Lightning Web Components, screen flows, or Visualforce actions when dispatchers need an interactive UI or step-by-step guidance. See [Code Examples: Scheduling Console Custom Actions](https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-code-samples-scheduling.html).

- **Lightning Web Component** — Launches your custom Lightning Web Component in a dialog.
- **Flow** — Runs a screen flow in a dialog for dispatcher input, or an autolaunched flow in the background.
- **Apex Class** — Calls the selected Apex class.
- **Visualforce Page** — Opens the selected Visualforce page.

For visual actions, you can define the content and button labels that appear in the dialog.

**Create Custom Actions**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d32597e152">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32597e152 ">To create custom permissions:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32597e152 ">Manage Custom Permissions</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32597e152 ">To add custom actions to the Scheduling Console:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32597e152 ">FSL Admin permission set</td>

        </tr>
      </tbody>
    </table>

Configure custom actions in the Scheduling Console Settings page.

1. Decide what you want your action to do and where it appears.
2. Create a Lightning Web Component, Flow, Apex class, or Visualforce page to connect to an action.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_important.png)
    
    Important
    
    - Including flows or Lightning web components via Lightning Out in Visualforce pages isn’t supported. See [Lightning Out Considerations and Limitations](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-considerations.html).
    - Using iframes in Visualforce pages isn’t recommended. It can cause Content Security Policy (CSP) violations.
3. Create a custom permission to limit who sees the action, or identify an existing one to use.
4. From Setup, enter Scheduling Console Settings in the Quick Find box, then select **Scheduling Console Settings**.
5. From the Scheduling Console Settings page, click **Manage** in the Actions section to open the Create Custom Actions dialog and then create your custom action. See [Customize the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_customize_settings.htm&type=5&language=en_US).

You can reorder custom actions within each action category to control how they appear in the action menu. Keep action names short and clear so that dispatchers can understand their purpose at a glance. After you create or edit a custom action, refresh the Gantt to ensure the changes appear in the Scheduling Console.