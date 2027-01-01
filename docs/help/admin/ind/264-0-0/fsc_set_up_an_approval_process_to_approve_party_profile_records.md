---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67d068be03c04518a81c2e9bd81256f86076ef8a262010de338e4d77475a43d4
title: Set Up an Approval Process to Approve Party Profile Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_set_up_an_approval_process_to_approve_party_profile_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_set_up_an_approval_process_to_approve_party_profile_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4dbd7253b2eb39e479617446404c4aa8578be4ef698d871475a2b23e0650a15e
description: To automate the review of Party Profile records that were created for onboarding applicants, create an approval process. Use approval processes to specify the sequence of steps that are necessary to approve a record.
products:
  - Financial Services
release: "264"
---
# Set Up an Approval Process to Approve Party Profile Records

To automate the review of Party Profile records that were created for onboarding applicants, create an approval process. Use approval processes to specify the sequence of steps that are necessary to approve a record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have the <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d215504e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d215504e66 ">To create and read onboarding-related objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d215504e66 ">Financial Services Cloud Extension permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d215504e66 ">To create an approval process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d215504e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

A Party Profile record represents the information about the profile of the applicant that you’re onboarding. An approval process for Party Profile specifies each step of approval, including from whom to request approval and what to do at each point of the process.

1. From Setup, in the Quick Find box, find and select **Approval Processes**.
2. For Manage Approval Processes For, select **Party Profile.**
3. Click **Create New Approval Process** and then select **Use Standard Setup Wizard**.
4. Enter Approve Party Profileas the name for the approval process.
    
    If you enter a different name, make sure to update the references to the approval process in the flow Onboarding: Request Party Profile Approval.
5. If only certain types of records should enter this approval process, enter that criteria and click **Next**.
6. Select the field to use for automated approval routing.
7. Under Record Editability Properties, select **Administrators ONLY can edit records during the approval process**.
8. Click **Next**.
9. If you created an email template, select the email template that’s used to notify approvers that an approval request has been assigned to them.
10. Select the fields to show on the Approval page layout.
    1. From the Available Fields list, add the fields from the Party Profile object to the Selected Field.
        
        For example, you can select Party Profile Name, Owner Name, Created Date as the fields to show on the Approval page layout.
    2. Select **Display approval history information in addition to the fields selected above**.
    3. Under Security Settings, select **Allow approvers to access the approval page only from within the Salesforce application. (Recommended)**.
11. Specify which users are allowed to submit the initial request for approval.
    
    For example, you can select Party Profile Owner as the Allowed Submitter.
12. Save your changes.

- **[Add an Approval Step to the Approval Process for Onboarding](https://help.salesforce.com/s/articleView?id=ind.fsc_add_an_approval_step_to_the_approval_process.htm&release=264.0.0&type=5)**  
    Add an approval step to determine the records that can advance to that step and the approver, and whether to let an approver’s delegate respond to the requests.
- **[Add Field Updates to the Approval Process for Onboarding](https://help.salesforce.com/s/articleView?id=ind.fsc_add_field_updates_to_the_approval_process.htm&release=264.0.0&type=5)**  
    Field updates change the selected field after the approval process is complete. You can add field updates for Final Approval Actions and Final Rejection Actions.
- **[Activate the Approval Process to Approve Party Profile Records](https://help.salesforce.com/s/articleView?id=ind.fsc_activate_the_approval_process_to_approve_party_profile_records.htm&release=264.0.0&type=5)**  
    After setting up the approval process, always activate the approval process.