---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa74895731ce83bc1f5f3d1df2657e2fef80838b830a6dfa67e5bf737e4e81b8
title: Configure Approval Tracking Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_configure_approval_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_approval_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 920ed11fbf928a3023a4aa20205aebce4dbed7d03996ae317da9bca35376254e
description: Approval tracking components give reps and managers visibility into the quote lock and unlock approval workflow. Add two components to the Quote record page so reps and managers can monitor unlock request status directly from a quote. Together, the components show the complete approval history, pending reviews, approver identity, and review comments for a quote.
products:
  - Life Sciences
release: "264"
---
# Configure Approval Tracking Components

Approval tracking components give reps and managers visibility into the quote lock and unlock approval workflow. Add two components to the Quote record page so reps and managers can monitor unlock request status directly from a quote. Together, the components show the complete approval history, pending reviews, approver identity, and review comments for a quote.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d239965e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d239965e66 ">To configure approval tracking:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d239965e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Quotes**.
2. Select a quote.
3. Click Setup, and then click **Edit Page**.
4. Create a tab on the record page, and enter a name for the tab.
    
    For example, Approvals.
5. Drag **Approval Trace** to the Approvals tab.
    
    Approval Trace is visible to both reps and approvers. It shows the approval history, approver identity, submission dates, and decision comments.
6. Drag **Orchestration Work Guide** to the Approvals tab.
    
    Orchestration Work Guide is visible to approvers only. Approvers use it to view pending requests, approve or reject them, and add comments—all from the Quote record page.
7. Save your changes.
8. Grant read access to the approval objects so reps and managers can view the approval tracking components.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Select a profile, and then click **Edit**.
    3. Fom the Standard Object Permissions section, select **Read** for these objects.
        
        - Approval Submission
        - Approval Work Item
    4. From the Field-Level Security section, click **View** for these objects, and then select **Read Access** for the required fields.
        
        - Approval Submission: Give read access to the Related Record field.
        - Approval Work Item: Give read access to these fields.
            - Approval Chain Name
            - Approval Submission
            - Assigned To
            - Comments
            - Reviewed By
            - Reviewed Date
            - Status
    5. Repeat substeps a—d for all relevant profiles.