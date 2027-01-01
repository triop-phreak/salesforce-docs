---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19bb0f877ece3bd0fc52217a1a4c972c251b0b111a9a8816ed513dc324587f06
title: Configure Multiple Flow Approval Processes for an Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_deploy_request_approvals_component_to_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_request_approvals_component_to_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffd44575930eb61a29cfd3ad7dd5b2745fc43eff93daf4f470280fea793f472a
description: Add the Request Approvals component to an object details page layout in Experience Builder. Configure up to 10 flow approval processes in the component so that credentialed Experience Cloud site visitors can select the process they prefer for submission. You can configure each flow approval process so that submitters can select an approver and add submission comments.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Configure Multiple Flow Approval Processes for an Experience Cloud Site

Add the Request Approvals component to an object details page layout in Experience Builder. Configure up to 10 flow approval processes in the component so that credentialed Experience Cloud site visitors can select the process they prefer for submission. You can configure each flow approval process so that submitters can select an approver and add submission comments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d294924e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d294924e63 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d294924e63 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d294924e63 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d294924e63 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>

                <li>Be a member of the site AND View Setup and Configuration AND an experience admin,
                  publisher, or builder in that site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d294924e63 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d294924e63 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>

                <li>Be a member of the site AND an experience admin or publisher in that site</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you add the Request Approvals component to an object details page, design at least one autolaunched flow approval process. Consider the input that you want from credentialed site visitors. To require credentialed site visitors to select an approver, assign one or more approval steps to the `firstApprover` input variable. To expose submitter comments to approvers, use the `submissionComments` input variable. Test and activate each flow approval process.

You can configure both active and inactive flow approval processes in this component. At run time, credentialed site visitors see only active flow approval processes. Admin users can see and start all configured flow approval processes, including inactive ones.

After a credentialed site visitor submits a record for approval, they see the in-progress flow approval process. They can still see the in-progress submission if its underlying flow approval process is deactivated before the submission finishes. Other credentialed site visitors don't see the in-progress submission if the underlying flow approval process is deactivated. After the submission finishes, only admin users see the now-inactive flow approval process in the component.

Consider how record locking affects submitting a record for multiple approvals before configuring multiple flow approval processes in this component. See the Record Locking and the Request Approvals Component section in [Record Locking in Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concept_record_locking.htm&release=264.0.0&type=5 "Record locking controls who can change a record associated with an in-progress approval submission. The way you implement record locking depends on whether the approval steps in a flow approval process stage run consecutively or concurrently.").

1. In Experience Builder, go to the relevant object details page.
2. From the Components tab, in the quick find box, search for Request Approvals.
3. From the Components panel, drag the **Request Approvals** onto the page.
    
    The Request Approvals panel opens.
4. (Optional) For Title, change the default text of Request Approvals to the component title for credentialed site visitors at run time.
5. To add a flow approval process, click **\+ Add Flow Approval Process**.
    1. For Flow Approval Process, search for and select the autolaunched flow approval process to run when a credentialed site visitor clicks Start.
    2. For Flow Approval Process Label, enter a label to identify the associated flow approval process to credentialed site visitors.
    3. To prevent a credentialed site visitor from adding comments about a submission, select **Hide submitter comments**. The component shows an Approval Request Comments field by default.
    4. To require a credentialed site visitor to select an approver, select **Require submitter to select an approver**.
        
        Consider whether the flow approval process you selected assigns one or more steps to the `firstApprover` resource. If it does, select **Require submitter to select an approver** to prevent the flow approval process from failing when a credentialed site visitor uses this component.
    5. Click **Done**.
6. To add another flow approval process, repeat step 5.
7. (Optional) To edit a configured flow approval process, in the Request Approvals panel, click the process name. Click **Done** when you’re finished.
8. Save your work.