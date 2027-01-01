---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b03cd2f6e3823155842fed1f6112c57ab98d70bb74e7ed20e6dd460993b20593
title: Use the List in the Actions & Recommendations Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/console_lex_guided_action_using_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.console_lex_guided_action_using_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1b5a37035a5e662386924694043ab66a2d4f4c484055e8c764cc4e671bca32d
description: Learn how the Actions & Recommendations component can walk you through multiple-step procedures. The list of items helps you complete work quickly and consistently with less guesswork.
products:
  - Salesforce Platform
  - Service Cloud
  - Sales Cloud
release: "264"
---
# Use the List in the Actions & Recommendations Component

Learn how the Actions & Recommendations component can walk you through multiple-step procedures. The list of items helps you complete work quickly and consistently with less guesswork.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>,
              <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
            </p>
            <p style="margin-bottom:0;">Lightning console
              apps are available for an extra cost to users with Salesforce Platform user licenses for
              certain products. Some restrictions apply. For pricing details, contact your Salesforce
              account executive. </p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13008e82">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13008e82 ">To run flows from the list:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13008e82 ">
            <p>Run Flows</p>
            <p>OR</p>
            <p><samp class="parmname">Flow User</samp> field enabled on the user
              detail page</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Manage Flow</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13008e82 ">To run an action strategy or recommendation:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13008e82 ">
            <p>Run Flows</p>
            <p>OR</p>
            <p><samp class="parmname">Flow User</samp> field enabled on the user
              detail page</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Manage Flow</p>
          </td>

        </tr>
      </tbody>
    </table>

The Actions tab on the component shows actions associated with the current record page. Clicking a screen flow, for example, starts it in a subtab in a console app or in a window for a standard navigation app. After you confirm the start of an autolaunched flow, it runs in the background without user input. Quick actions run in a window.

The component displays:

- Recommendations that result from applying an Einstein Next Best Action strategy, if the component is configured to show them (1)
- Paused flows associated with the current record, even if they weren’t started from the component (2)
- A history of actions for the current record (3)
- Other actions that you can start as needed when you click Add (4)
- Flows that are marked as mandatory (5). Closing a tab or window without completing a screen flow that’s mandatory causes a warning message to appear. You can dismiss the reminder and complete the flow, or finish it later.

![The component can display a list of actions, including paused flows and recommendations, for the record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/console/images/guided_engagement_service_console_contact_use_case.png)

Keep these things in mind.

- If you select auto-launch when you configure the deployment, the first step in the list opens when the record page loads.
- Each list item has a dropdown menu. If an action is configured as removable, you can delete it from the list using this menu. Also, you can use this menu to reorder items within each pinned or unpinned region.
- Stages display only for in-progress flows that are in focus.
- For console apps, when a step is completed, the subtab closes. If other subtabs are open, you’re taken to the next subtab. If no other subtabs are open, you’re returned to the workspace tab with the component.
- For standard navigation apps, when an action is completed, the window closes.
- Completed actions are in gray and can’t be relaunched. A page refresh removes completed actions. When all actions are completed, a page refresh adds all actions from the deployment to the component again.

- **[Choose a Recommendation from Einstein Next Best Action](https://help.salesforce.com/s/articleView?id=service.console_lex_guided_action_nba.htm&release=264.0.0&type=5)**  
    Consider actions and offers that result when you filter recommendations through Next Best Action strategies. If your admin has set up a deployment to show recommendations, the best ones display in a tab on the Actions & Recommendations component.
- **[Resume Paused Flows from the Actions & Recommendations Component](https://help.salesforce.com/s/articleView?id=service.console_lex_guided_action_resume_pausedflow.htm&release=264.0.0&type=5)**  
    If paused flows are associated with the record, they appear under the **Resume Paused Actions** tab on the Actions & Recommendations component. Paused flows are shown only if you have permission to run flows.
- **[Find Another Action](https://help.salesforce.com/s/articleView?id=service.console_lex_guided_action_list_add.htm&release=264.0.0&type=5)**  
    Sometimes a customer interaction requires a step that doesn’t appear in the Actions & Recommendations component. You can look for more actions when you need them.
- **[Complete Mandatory Actions on the Actions & Recommendations Component](https://help.salesforce.com/s/articleView?id=service.console_lex_guided_action_mandatory.htm&release=264.0.0&type=5)**  
    When you see an asterisk next to an action, it’s a step that’s important to complete. When you try to close a flow that’s mandatory before completing it, a reminder appears that it’s a required step.
- **[View the History of Actions](https://help.salesforce.com/s/articleView?id=service.console_lex_guided_action_history.htm&release=264.0.0&type=5)**  
    The History tab on the Actions & Recommendations component shows the life cycle of actions for the record. In a handoff, the history can help you identify gaps and what step to take next.

#### See Also

- [Customize Lightning Pages for Lightning Console Apps](https://help.salesforce.com/s/articleView?id=service.console_lex_custom_pages.htm&release=264.0.0&type=5 "Use the Lightning App Builder to create custom Lightning pages to ensure that your console users always have the records they need in a layout that works best for them.")
- [_Lightning Flow for Service Developer Guide_ (English only)](https://developer.salesforce.com/docs/atlas.en-us.salesforce_guided_engagement.meta/salesforce_guided_engagement/salesforce_guided_engagement.htm)