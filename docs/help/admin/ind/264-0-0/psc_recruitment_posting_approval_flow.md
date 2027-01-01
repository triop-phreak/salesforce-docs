---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c469675aeb3e05e6922b66b56fafac56192a674e66dec4dbb272f25f803735d
title: Set Up an Approval Process for Recruitment Postings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_posting_approval_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_posting_approval_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76c1319417e72175d9418a90cdd9d4da0e60cc6d642a37f2152c31b555d3af58
description: Create an approval process for recruiters to get recruitment postings reviewed and approved by hiring managers. Define the sequence of steps in the approval process. Automatically update a recruitment posting’s state when a hiring manager approves or rejects it.
products:
  - Public Sector
release: "264"
---
# Set Up an Approval Process for Recruitment Postings

Create an approval process for recruiters to get recruitment postings reviewed and approved by hiring managers. Define the sequence of steps in the approval process. Automatically update a recruitment posting’s state when a hiring manager approves or rejects it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63211e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63211e60 ">To create approval processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63211e60 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63211e60 ">To access the Recruitment Posting object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63211e60 ">Talent Recruitment Management Specialist Access</td>

          </tr>
        </tbody>
      </table>

Consider this sample approval process.

- A recruiter prepares a draft job posting by using the Create Recruitment Posting guided flow and submits the recruitment posting record added by the guided flow for the hiring manager’s approval.
- The hiring manager reviews the job posting and approves or rejects it.
- The approval process updates the Status field on the recruitment posting based on the hiring manager’s action.

1. From Setup, in the Quick Find box, enter Approval, and then select **Approval Processes**.
2. Select **Recruitment Postings** as the object to manage approval processes for.
3. Click **Create New Approval Process**, and select **Use Jump Start Wizard**.
4. Enter a name for the process.
    
    For example, Recruitment Posting Approval Workflow.
5. Press Tab to automatically add the unique API name.
6. In the Specify Entry Criteria section, for Use this approval process if the following, select **criteria are met**.
7. In Field, select **Status**. In Operator, select **Equals**. In Value, select **Draft**.
8. In the Select Approver section, select **Let the submitter choose the approver manually**.
    
    The recruiter can select the hiring manager who must review and approve the job posting.
9. Save your changes.
10. Click **View Approval Process Detail Page**.
11. Define an initial submission action.
    1. In the Initial Submission Actions section, click **Add New**, and select **Field Update**.
    2. Enter a name for the field update action.
        
        For example, Update Status to Waiting for Approval.
    3. Press Tab to automatically add the unique API name.
    4. In Field to Update, select **Status**.
    5. In the Specify New Field Value section, under Picklist Options, select **A specific value**, and then select **Waiting for Approval**.
    6. Save your changes.
12. Define approval actions.
    1. In the Approval Steps section, click **Show Actions**.
    2. For Approval Actions, click **Add New**, and select **Field Update**.
    3. Enter a name for the field update action.
        
        For example, Update Status to Active.
    4. Press Tab to automatically add the unique API name.
    5. In Field to Update, select **Status**.
    6. In the Specify New Field Value section, under Picklist Options, select **A specific value**, and then select **Active**.
    7. Save your changes.
13. Define a rejection action.
    1. In the Approval Steps section, click **Show Actions**.
    2. For Rejection Actions, click **Add New** and select **Field Update**.
    3. Enter a name for the field update action.
        
        For example, Reset Status to Draft.
    4. Press Tab to automatically add the unique API name.
    5. In Field to Update, select **Status**.
    6. In the Specify New Field Value section, under Picklist Options, select **A specific value**, and then select **Draft**.
    7. Save your changes.
14. Activate the approval process.

#### See Also

- [Classic Approval Processes](https://help.salesforce.com/s/articleView?id=platform.what_are_approvals.htm&language=en_US)