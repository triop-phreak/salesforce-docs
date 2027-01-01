---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dee8c297e31865eed80ca317fce3289d0f64249945f412fed9cf5ea738d0f241
title: Recall an In-Progress Approval Submission
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_manage_recall_inprogress_approval_submission.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_recall_inprogress_approval_submission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30b80379a005d223dadc6a0b156c62fd2b0002b7ad74fca1c89b58ec161c8407
description: Recall an approval submission from the Approval Submissions list view. You can recall only in-progress approval submissions.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Recall an In-Progress Approval Submission

Recall an approval submission from the Approval Submissions list view. You can recall only in-progress approval submissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d358811e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d358811e61 ">To recall an in-progress approval submission that you didn’t submit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d358811e61 ">Approval
              Admin</td>

          </tr>

        </tbody>
      </table>

For more information about recall paths in flow approval processes, see the Recall Paths in Flow Approval Processes section in [Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concept_approval_orchestrations.htm&release=264.0.0&type=5 "A flow approval process contains stages, steps, and decisions to organize complex approval sequences. Create flow approval processes by using the Flow Approval Process tiles in the New Automation window. Create autolaunched flow approval processes in the Approval app. Build flow approval processes in Flow Builder.").

## Open the Approvals App

Use the Approvals app to recall an approval submission.

1. On the navigation bar, click ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/app_launcher_icon.png).
2. In the search box, enter approvals, and then select **Approvals**.
    
    The Approvals app opens.
3. On the Home tab, select a tile.
    - To recall an approval submission that you made, select the **Manage My Approval Submissions** tile.
    - To recall an approval submission that you didn’t submit, select the **Manage All Pending Approval Submissions** tile.
4. To see pending approval submissions, from the dropdown list, select **Pending Approval Submissions**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note The items shown in the list view depend on your access. If you don’t have access to see all pending approval submissions, only pending approval submissions that you made are shown.

## Open the Approval Submissions List View

Use the Approval Submissions list view to recall an approval submission.

1. On the navigation bar, click ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/app_launcher_icon.png).
2. In the search box, enter approval, and then select **Approval Submissions**.
3. To see pending approval submissions, from the dropdown list, select **Pending Approval Submissions**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note The items shown in the list view depend on your access. If you don’t have access to see all pending approval submissions, only pending approval submissions that you made are shown.

## Recall an Approval Submission

Recall an in-progress approval submission.

1. On the Pending Approval Submissions page, from the dropdown for the relevant approval submission, select **Recall**.
2. On the Recall Approval window, click **Next**.
3. Enter comments about why you’re recalling the approval submission, and then click **Recall**.