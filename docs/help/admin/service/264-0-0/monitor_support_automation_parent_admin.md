---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5abf9dee3032a5d89757cc1b2d4f0387ca5c8b41fe725fca1c87972b6825ae2
title: Monitor Support Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/monitor_support_automation_parent_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.monitor_support_automation_parent_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2965e36bfe3358caa9847084c2a7248580d92376af8415d2dcfdc7380eef3437
description: After you set up your customer support automation, monitor your case escalation rule queue, your entitlement process queue, and your automated knowledge article actions.
products:
  - Service Cloud
release: "264"
---
# Monitor Support Processes

After you set up your customer support automation, monitor your case escalation rule queue, your entitlement process queue, and your automated knowledge article actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## Monitor the Case Escalation Rule Queue

When Salesforce triggers a case escalation rule that has time-dependent actions, use the escalation rule queue to view or cancel pending actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d162148e87">User Permissions
                  Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162148e87 ">To manage the case escalation rule queue:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162148e87 ">Modify All Data</td>

              </tr>
            </tbody>
          </table>

1. From Setup, enter Case Escalations in the Quick Find box, then select **Case Escalations**.
2. Click **Search** to view all pending actions for any active case escalation rule, or set the filter criteria and click **Search** to view only the pending actions that match the criteria. The filter isn't case-sensitive.
    
     
    | Filter Option | Definition |
    | --- | --- |
    | Case To Escalate | The Case Number of the escalated case. The Case Number is a unique, automatically generated number used for identifying the case. |
    | Escalation Rule | The name of the rule used to escalate the case. |
    | Rule Entry | The order in which the rule entry will be processed. A rule entry is a condition that determines how a case escalation rule is processed. Each escalation rule can have a maximum of 3000 rule entries. |
    | Escalation Action | The time criteria specified for the case to escalate as defined in the rule entry. |
    | Ignore Business Hours | Indicates if the Ignore Business Hours checkbox is selected on the rule entry, meaning that the rule entry is in effect at all times and ignores your organization's business hours. |
    | Escalate At | The date and time at which the case will escalate as defined in the rule entry. Dates and times display in the time zone of the user viewing the escalation rule queue. |
    | Added Date | The date and time at which the case was added to the queue. Dates and times display in the time zone of the user viewing the escalation rule queue. |
3. To cancel a pending action, select the action you want to cancel and click **Delete**.

## Monitor the Entitlement Process Queue

When Salesforce triggers an entitlement process that has time-dependent milestone actions, use the entitlement process queue to view or cancel pending actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d162148e290">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162148e290 ">To manage the entitlement process queue:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162148e290 ">Modify All Data</td>

              </tr>
            </tbody>
          </table>

1. From Setup, enter Entitlement Processes in the Quick Find box, then select **Entitlement Processes**.
2. Click **Search** to view all pending actions for any active workflow rules, or set the filter criteria and click **Search** to view only the pending actions that match the criteria. The filter isn't case-sensitive.
    
     
    | Filter Option | Definition |
    | --- | --- |
    | Entitlement Process Name | The entitlement process. |
    | Case Number | The case's automatically generated identifying number. |
    | Milestone Name | The milestone that triggered the action. |
    | Evaluation Date | The date the evaluated actions are scheduled to occur. |
    | Created Date | The creation date of the case that triggered the entitlement process. |
    | Username | The user who updated the case to trigger an entitlement process. |
3. To cancel a pending action, select the action you want to cancel and click **Delete**.

## Monitor Automated Knowledge Article Actions

Salesforce Knowledge users can schedule articles to be published or archived on a specific date. Use the automated-process actions queue to view or cancel pending actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d162148e472">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162148e472 ">To manage automated-process actions:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162148e472 ">Modify All Data</td>

              </tr>
            </tbody>
          </table>

1. From Setup, enter Automated Process Actions in the Quick Find box, then select **Automated Process Actions**.
2. Click **Search** to view all pending actions for any article, or set the filter criteria and click **Search** to view only the pending actions that match the criteria. The filter isn't case-sensitive.
    
     
    | Filter Option | Definition |
    | --- | --- |
    | Process Definition | The process that is triggering the action. This value is always “KBWorkflow.” |
    | Object | The object that triggered the pending action. This value is always “Knowledge Article.” |
    | Scheduled Date | The date the pending actions are scheduled to occur. |
    | Create Date | The date the article that triggered the pending action was created. |
    | Created By | The user who created the article that triggered the pending action. |
    | Record Name | The name of the article that triggered the pending action. |
3. To cancel pending actions, select the pending actions you want to cancel and click **Delete**.