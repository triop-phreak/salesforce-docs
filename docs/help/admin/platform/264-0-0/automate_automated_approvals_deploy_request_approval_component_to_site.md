---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd14d02ecd819124059f7b945187b2914ea83347e9973f9e0a045cccad4728eb
title: Configure a Single Flow Approval Process for an Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_deploy_request_approval_component_to_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_request_approval_component_to_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 860935eda1ca282ecd942e1a328459b082770eded10c428658c3c5d77e9dcd55
description: Add the Request Approval component to an object details page layout in Experience Builder. Credentialed Experience Cloud site visitors can submit a record for approval by using the component. Configure the component so that submitters can select an approver and add submission comments. You can configure only one flow approval process in the Request Approval component.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Configure a Single Flow Approval Process for an Experience Cloud Site

Add the Request Approval component to an object details page layout in Experience Builder. Credentialed Experience Cloud site visitors can submit a record for approval by using the component. Configure the component so that submitters can select an approver and add submission comments. You can configure only one flow approval process in the Request Approval component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d294447e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d294447e61 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d294447e61 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d294447e61 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d294447e61 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>

                <li>Be a member of the site AND View Setup and Configuration AND an experience admin,
                  publisher, or builder in that site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d294447e61 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d294447e61 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>

                <li>Be a member of the site AND an experience admin or publisher in that site</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you add the Request Approval component to an object details page, design an autolaunched flow approval process. Consider the input that you want from credentialed site visitors. To require credentialed site visitors to select an approver, assign one or more approval steps to the `firstApprover` input variable. To expose submitter comments to approvers, use the `submissionComments` input variable. Test and activate the flow approval process.

You can configure both active and inactive flow approval processes in this component. At run time, credentialed site visitors see only active flow approval processes. Admin users can see and start all configured flow approval processes, including inactive ones.

After a credentialed site visitor submits a record for approval, they see the in-progress flow approval process. They can still see the in-progress submission if its underlying flow approval process is deactivated before the submission finishes. Other credentialed site visitors don't see the in-progress submission if the underlying flow approval process is deactivated. After the submission finishes, only admin users see the now-inactive flow approval process in the component.

To configure multiple flow approval processes for an object detail page, see [Configure Multiple Flow Approval Processes for an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_request_approvals_component_to_site.htm&release=264.0.0&type=5 "Add the Request Approvals component to an object details page layout in Experience Builder. Configure up to 10 flow approval processes in the component so that credentialed Experience Cloud site visitors can select the process they prefer for submission. You can configure each flow approval process so that submitters can select an approver and add submission comments.").

1. In Experience Builder, go to the relevant object details page.
2. From the Components tab, in the quick find box, search for Request.
3. From the Components panel, drag the **Request Approval** onto the page.
    
    The Request Approval panel opens.
4. (Optional) For Title, change the default text of Request Approval to the component title for credentialed site visitors at run time.
5. For Flow Approval Process, search for and select the autolaunched flow approval process to run when a credentialed site visitor clicks Start.
6. For Flow Approval Process Label, enter a label to identify the associated flow approval process to credentialed site visitors.
7. To prevent a credentialed site visitor from adding comments about a submission, select **Hide submitter comments**. The component shows an Approval Request Comments field by default.
8. To require a credentialed site visitor to select an approver, select **Require submitter to select an approver**.
    
    Consider whether the flow approval process you selected in step 6 assigns one or more steps to the `firstApprover` resource. If it does, select **Require submitter to select an approver** to prevent the flow approval process from failing when a credentialed site visitor uses this component.
9. Save your work.