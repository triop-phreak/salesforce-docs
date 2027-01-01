---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e23a0dc1f2bf67628d3eb8dc516339572f76b2955a8e02074dba217b30e9889d
title: Control Approver Emails for a Flow Approval Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_manage_control_approver_emails_for_specific_approval_orchestration.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_control_approver_emails_for_specific_approval_orchestration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6333449d807ccd5c4a3c1f51a6b2e9061fcd2196ada6e4a809dd13fad93c19fb
description: To stop sending email notifications to approvers and their delegates for approval submissions based on a specific flow approval process, use the advanced setting Don’t send approver notifications.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Control Approver Emails for a Flow Approval Process

To stop sending email notifications to approvers and their delegates for approval submissions based on a specific flow approval process, use the advanced setting Don’t send approver notifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86356e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86356e62 ">To open, edit, or create an orchestration in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86356e62 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

If Send Approval Work Item Assignment Emails to Approvers in Approval Settings is deselected, the advanced setting Don’t send approver notification has no effect.

1. Open a flow approval process in Flow Builder.
2. On the button bar, click ![View properties button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/gear_button.png).
    
    The Edit version properties window opens.
3. In the Edit version properties window, click **Show Advanced**.
4. Select **Don’t send approver notifications.**, and then click **Done**.
5. Save your work.