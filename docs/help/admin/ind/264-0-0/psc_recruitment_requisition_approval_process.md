---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dce7ca430a987dda68a7bc7fad8d4fe396959fe132667673bfe53ab6abd17ce2
title: Set Up an Approval Process for Recruitment Requisitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_requisition_approval_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_requisition_approval_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 182303e1c4652261431f9d13bc638d2545d3abcb52d2b6c05835f6289b93487f
description: Create an approval process for recruiters to get recruitment requisitions reviewed and approved by hiring managers. Define the sequence of steps in the approval process. Automatically update a recruitment requisition’s approval status when a hiring manager approves or rejects it.
products:
  - Public Sector
release: "264"
---
# Set Up an Approval Process for Recruitment Requisitions

Create an approval process for recruiters to get recruitment requisitions reviewed and approved by hiring managers. Define the sequence of steps in the approval process. Automatically update a recruitment requisition’s approval status when a hiring manager approves or rejects it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56963e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56963e60 ">To create approval processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56963e60 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56963e60 ">To access the Recruitment Requisition object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56963e60 ">Talent Recruitment Management Specialist Access</td>

          </tr>
        </tbody>
      </table>

Consider this sample approval process.

- A recruiter creates a draft requisition and submits it for approval, and selects the hiring manager who must approve it.
- The hiring manager reviews the details and approves or rejects the requisition.
- The approval process updates the Approval Status field on the recruitment requisition to match the hiring manager’s action.

1. From Setup, in the Quick Find box, enter Approval, and then select **Approval Processes**.
2. Select **Recruitment Requisitions** as the object to manage the approval processes for.
3. Click **Create New Approval Process**, and select **Use Jump Start Wizard**.
4. Enter a name for the process.
    
    For example, Requisition Approval Workflow.
5. Press Tab to automatically add the unique API name.
6. In the Specify Entry Criteria section, for Use this approval process if the following, select **criteria are met**.
7. In Field, select **State**. In Operator, select **Equals**. In Value, select **Draft**.
8. In the Select Approver section, select **Let the submitter choose the approver manually**.
    
    The recruiter can select the hiring manager who must review and approve the recruitment requisition.
9. Save your changes.
10. Click **View Approval Process Detail Page**.
11. Define an initial submission action.
    1. In the Initial Submission Actions section, click **Add New**, and select **Field Update**.
    2. Enter a name of the field update action.
        
        For example, Update State to Waiting for Approval.
    3. Press Tab to automatically add the unique API name.
    4. In Field to Update, select **State**.
    5. In the Specify New Field Value section, under Picklist Options, select **A specific value**, and then select **Waiting for Approval**.
    6. Save your changes.
12. Define approval actions.
    1. In the Approval Steps section, click **Show Actions**.
    2. For Approval Actions, click **Add New**, and select **Field Update**.
    3. Enter a name for the field update action.
        
        For example, Update Approval Status to Approved.
    4. Press Tab to automatically add the unique API name.
    5. In Field to Update, select **Approval Status**.
    6. In the Specify New Field Value section, under Picklist Options, select **A specific value**, and then select **Approved**.
    7. Save your changes.
    8. Similarly, create an approval action that updates the value of the State field to Sourcing.
13. Define a rejection action.
    1. In the Approval Steps section, click **Show Actions**.
    2. For Rejection Actions, click **Add New** and select **Field Update**.
    3. Enter a name for the field update action.
        
        For example, Update Approval Status to Rejected.
    4. Press Tab to automatically add the unique API name.
    5. In Field to Update, select **Approval Status**.
    6. In the Specify New Field Value section, under Picklist Options, select **A specific value**, and then select **Rejected**.
    7. Save your changes.
    8. Similarly, create a rejection action that updates the value of the State field to Draft.
14. Activate the approval process.

#### See Also

- [Classic Approval Processes](https://help.salesforce.com/s/articleView?id=platform.what_are_approvals.htm&language=en_US)