---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47443fb904f000104ea5eb16f6576579ece839e2a58dfbb5f1916a4d233369c0
title: Configure Multiple Flow Approval Processes for a Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_deploy_request_approvals_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_request_approvals_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5ebbc79ef5326efd5c702d4e7309e3f5a4f0ada18ec82896059e557153c8c27
description: Add the Request Approvals component to a record page layout in Lightning App Builder. Configure up to 10 flow approval processes in the component so that submitters can select the process they prefer for submission. You can configure each flow approval process so that submitters can select an approver and add submission comments.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Configure Multiple Flow Approval Processes for a Record Page

Add the Request Approvals component to a record page layout in Lightning App Builder. Configure up to 10 flow approval processes in the component so that submitters can select the process they prefer for submission. You can configure each flow approval process so that submitters can select an approver and add submission comments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31834e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31834e63 ">To customize record page layouts in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31834e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you add the Request Approvals component to a record page layout, design at least one autolaunched flow approval process. Consider the input that you want from submitters for each flow approval process. To require submitters to select an approver, assign one or more approval steps to the `firstApprover` resource. To expose optional submitter comments to approvers, use the `submissionComments` resource. Test and activate each flow approval process.

You can configure both active and inactive flow approval processes in this component. At run time, non-admin users see only active flow approval processes. Admin users can see and start all configured flow approval processes, including inactive ones.

If a flow approval process is deactivated after a user submits a record for approval, the submitting user and admin users can see the in-progress submission in the component. Other non-admin users don't see the in-progress submission. After the submission finishes, only admin users see the now-inactive flow approval process in the component.

Consider how record locking affects submitting a record for multiple approvals before configuring multiple flow approval processes in this component. See the Record Locking and the Request Approvals Component section in [Record Locking in Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concept_record_locking.htm&release=264.0.0&type=5 "Record locking controls who can change a record associated with an in-progress approval submission. The way you implement record locking depends on whether the approval steps in a flow approval process stage run consecutively or concurrently.").

1. Open the record page where you want to place the component.
2. On the navigation bar, click ![\[Gear icon\]](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/gear.png), and select **Edit Page**.
    
    The record page layout opens in Lightning App Builder.
3. From the Components tab, in the quick find box, search for Request Approvals.
4. Drag the **Request Approvals** to a location on the record page layout.
    
    The Request Approvals panel opens.
5. (Optional) For Title, change the default text of Request Approvals to the component title to show users at run time.
6. To add a flow approval process, click **\+ Add Flow Approval Process**.
    1. For Flow Approval Process, search for and select the autolaunched flow approval process to run when the user clicks Start.
    2. For Flow Approval Process Label, enter a label to identify the associated flow approval process to users.
    3. To prevent the submitter from adding comments about a submission, select **Hide submitter comments**. The component shows an Approval Request Comments field by default.
    4. To require the submitter to select an approver, select **Require submitter to select an approver**.
        
        Consider whether the flow approval process you selected assigns one or more steps to the `firstApprover` resource. If it does, select **Require submitter to select an approver** to prevent the flow approval process from failing when a submitter uses this component.
    5. Click **Done**.
7. To add another flow approval process, repeat step 6.
8. (Optional) To edit a configured flow approval process, in the Request Approvals panel, click the process name. Click **Done** when you’re finished.
9. Save and activate the record page layout.
10. Exit Lightning App Builder.