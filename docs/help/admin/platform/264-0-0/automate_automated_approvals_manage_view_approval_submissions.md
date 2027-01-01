---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8be52883b4ece89f2f4e0c1d6da8591d598a8d3fb59dde50ebe0ca8db33f5c13
title: View Approval Submissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_manage_view_approval_submissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_view_approval_submissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e0616a9288c799e41ebb7947b9acc037a419e3594364e4343cb4d80e6c4b6ee
description: Use approval submissions list views to see lists of and details about approval submissions.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# View Approval Submissions

Use approval submissions list views to see lists of and details about approval submissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d199995e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199995e61 ">To view approval submissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199995e61 ">View access is based on sharing settings.</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199995e61 ">To view Manage All Pending Approval Submissions in the Approvals app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199995e61 ">Approval Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199995e61 ">To view Manage My Approval Submissions in the Approvals app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199995e61 ">
              <p>Run Flows</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Read access to the Approval Submission object</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Use the Approval Submission object or the Approvals app to see approval submissions list views.
    - To use the Approval Submission object to view approval submissions, in the App Launcher, find and select **Approval Submissions**.
    - To use the Approvals app to view approval submissions, in the App Launcher, find and select **Approvals**. Then select **Manage All Pending Approval Submissions** or **Manage My Approval Submissions**.
2. To see all in-progress, completed, canceled, recalled, suspended, and failed approval submissions, from the dropdown list, select **All Approval Submissions**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note The items shown in the list view depend on your access. If you don’t have access to see all approval submissions, you can see only the approval submissions that you submitted.
3. To see all in-progress approval submissions, from the dropdown list, select **Pending Approval Submissions**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note The items shown in the list view depend on your access. If you don’t have access to see all approval submissions, you can see only in-progress approval submissions that you submitted.
4. To see all of your in-progress, completed, canceled, recalled, suspended, and failed approval submissions, from the dropdown list, select **My Approval Submissions**.
5. To see details for a specific approval submission, on the approval submission list view, click the link in the **Approval Submission Name** column.
    
    The Details tab shows information about the approval submission, including its status and the name of the person who submitted it. The tab also shows the name of the related record to review, with a link to it, and a link to the orchestration run.
    
    The Related tab shows a list of approval work items created for the approval submission with associated details.
6. To see the history of the orchestration run related to the parent approval submission, on the Details tab, click the link under **Orchestration Run**. Then click the **Related** tab.
    
    A page with lists of the orchestration stage runs, orchestration step runs, and orchestration run log items associated with the orchestration run opens.
7. To see all orchestration stage runs, orchestration step runs, or orchestration run log items, under the relevant list, click **View All**.