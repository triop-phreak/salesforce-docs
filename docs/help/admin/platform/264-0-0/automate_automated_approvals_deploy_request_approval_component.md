---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95106b44887101ea232fc0e4961dc060d155301b6c5904dcf84f6260f82fad2a
title: Configure a Single Flow Approval Process for a Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_deploy_request_approval_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_request_approval_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8f8f1a725b7f92098fd248f2fc6d51d548173e6ab051d4d287b5ee5444f3d49
description: Add the Request Approval component to a record page layout in Lightning App Builder. Submitters can submit a record for approval by using the component. Configure the component so that submitters can select an approver and add submission comments. You can configure only one flow approval process in the Request Approval component.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Configure a Single Flow Approval Process for a Record Page

Add the Request Approval component to a record page layout in Lightning App Builder. Submitters can submit a record for approval by using the component. Configure the component so that submitters can select an approver and add submission comments. You can configure only one flow approval process in the Request Approval component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d172681e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172681e61 ">To customize record page layouts in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172681e61 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you add the Request Approval component to a record page layout, design an autolaunched flow approval process. Consider the input that you want from submitters. To require submitters to select an approver, assign one or more approval steps to the `firstApprover` resource. To expose optional submitter comments to approvers, use the `submissionComments` resource. Test and activate the flow approval process.

You can configure both active and inactive flow approval processes in this component. At run time, non-admin users see only active flow approval processes. Admin users can see and start all configured flow approval processes, including inactive ones.

If a flow approval process is deactivated after a user submits a record for approval, the submitting user and admin users can see the in-progress submission in the component. Other non-admin users don't see the in-progress submission. After the submission finishes, only admin users see the now-inactive flow approval process in the component.

To configure multiple flow approval processes for a record page, see [Configure Multiple Flow Approval Processes for a Record Page](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_request_approvals_component.htm&release=264.0.0&type=5 "Add the Request Approvals component to a record page layout in Lightning App Builder. Configure up to 10 flow approval processes in the component so that submitters can select the process they prefer for submission. You can configure each flow approval process so that submitters can select an approver and add submission comments.").

1. Open the record page where you want to place the component.
2. On the navigation bar, click ![\[Gear icon\]](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/gear.png), and select **Edit Page**.
    
    The record page layout opens in Lightning App Builder.
3. From the Components tab, in the quick find box, search for Request.
4. Drag the **Request Approval** to a location on the record page layout.
    
    The Request Approval panel opens.
5. (Optional) For Title, change the default text of Request Approval to the component title to show users at run time.
6. For Flow Approval Process, search for and select the autolaunched flow approval process to run when the user clicks Start.
7. For Flow Approval Process Label, enter a label to identify the associated flow approval process to users.
8. To prevent the submitter from adding comments about a submission, select **Hide submitter comments**. The component shows an Approval Request Comments field by default.
9. To require the submitter to select an approver, select **Require submitter to select an approver**.
    
    Consider whether the flow approval process you selected in step 6 assigns one or more steps to the `firstApprover` resource. If it does, select **Require submitter to select an approver** to prevent the flow approval process from failing when a submitter uses this component.
10. Save and activate the record page layout.
11. Exit Lightning App Builder.