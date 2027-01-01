---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3ba57e936966e56ab73ea62e8dc1418815c332a127a6ab1412be94f8d720c71
title: Remove Pending Approval Requests for Classic Approval Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_approval_requests_remove.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_approval_requests_remove.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d40da30c948e7a41a5056e2f834bc5383224080b8d7357accf3a08b986f13b19
description: If you want to clean up old approval requests—such as to delete a classic approval process—remove them from your Salesforce org. After approval requests are removed, the associated records are unlocked and removed from all classic approval processes, so they no longer appear on the approver’s list of pending approval requests.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Remove Pending Approval Requests for Classic Approval Processes

If you want to clean up old approval requests—such as to delete a classic approval process—remove them from your Salesforce org. After approval requests are removed, the associated records are unlocked and removed from all classic approval processes, so they no longer appear on the approver’s list of pending approval requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class="" id="data_approval_requests_remove__d5308e54"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d291872e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d291872e75 ">To remove multiple approval requests:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d291872e75 ">
              <p>Transfer Leads</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Transfer Record</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Try [Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals.htm&release=264.0.0&type=5 "As your company grows, so does the complexity of your approvals, often requiring input from multiple people in different departments across different time zones. This complexity can mean that you spend more time waiting for each person to complete their review in the right order. Flow Approval Processes helps you coordinate multistep reviews that involve users, systems, and conditional paths."), a modern alternative to Classic Approval Processes. This new feature provides a more flexible, user-friendly flow-based interface, and it can trigger on record changes, supporting Apex extensibility and detailed logging for compliance and audit trails. It supports dynamic routing based on data and business rules, unlike Classic Approval Processes, which are tied to specific objects and offer limited support for processes by using conditions. With Flow Approval Processes, you can monitor submitted records and quickly identify bottlenecks, giving you unprecedented visibility into approval workflows. And, like Classic Approval Processes, Flow Approval Processes don’t consume automation credits or orchestration runs.

1. From Setup, enter Mass Transfer Approval Requests in the Quick Find box, then select **Mass Transfer Approval Requests**.
2. Search for the approval requests that you want to remove.
3. Select **Mass remove records from an approval process**.
4. Add comments.
    
    The comments you enter display on the Approval History related list.
5. Select each approval request to remove from the classic approval process.
6. Click **Remove**.

#### See Also

- [Transfer Pending Approval Requests for Classic Approval Processes](https://help.salesforce.com/s/articleView?id=platform.data_approval_requests_transfer.htm&release=264.0.0&type=5 "If users move to a new role before they complete all their pending approval requests, transfer the remainder to another user.")
- [Considerations for Managing Classic Approval Processes](https://help.salesforce.com/s/articleView?id=platform.approvals_considerations_manage.htm&release=264.0.0&type=5 "Keep these things in mind when maintaining existing classic approval processes—including activating and deleting them.")
- [Manage Multiple Approval Requests for Classic Approval Processes](https://help.salesforce.com/s/articleView?id=platform.data_approval_requests.htm&release=264.0.0&type=5 "Transfer multiple approval requests from one user to another or remove multiple approval requests from the classic approval process.")