---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1aaa3af3e6dd9ae06ddb1ea73553e75de4a6dec02526084e065270945097468b
title: Track and Complete Intake for a Participant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_complete_intake_for_a_participant.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complete_intake_for_a_participant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 983db70c74464a506d9ead60e28f087a7790b2a5104db80978678851be2ed46e
description: Use the Intake Lightning app to streamline your intake process and manage applications that are in progress. The Intake app helps you submit one application form for multiple programs, collect applicant information, and check applicant eligibility for all the programs in one place.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Track and Complete Intake for a Participant

Use the Intake Lightning app to streamline your intake process and manage applications that are in progress. The Intake app helps you submit one application form for multiple programs, collect applicant information, and check applicant eligibility for all the programs in one place.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3359e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3359e62 ">To complete participant intake:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3359e62 ">
              <p>Advanced Program Management permission set</p>
              <p>AND</p>
              <p>Track Applications permission set</p>
              <p>AND</p>
              <p>Form Framework User permission set</p>
              <p>AND </p>
              <p>Action Plan permission set</p>
              <p>AND</p>
              <p>Create access for the Action Plan object and fields and Read access for Action Plan
                template object and fields</p>
              <p>AND</p>
              <p>Case Referral permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Is Flow user system permission</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3359e62 ">To update participant eligibility:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3359e62 ">
              <p>Rule Engine Runtime permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Run Decision Tables profile</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3359e62 ">To capture client notes on the application form page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3359e62 ">
              <p>Interaction Summary permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omnistudio User permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3359e62 ">To complete assessments on the application form page: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3359e62 ">
              <p>Industries Assessment permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omnistudio User permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3359e62 ">To create cases and case program records when completing an application:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3359e62 ">Care Plans Access permission set</td>

          </tr>
        </tbody>
      </table>

Before you can track and complete intake for a participant, [set up program participant intake tracking](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_set_up_program_participant_intake_tracking.htm&release=264.0.0&type=5 "Set up your Salesforce org to track participant intake to programs and efficiently manage application forms and follow-ups. Help intake coordinators use the Intake Lightning app to submit one application form for multiple programs, check the applicant’s eligibility for all the programs in one place, and manage in-progress applications. For programs with simpler entry requirements, coordinators can also add a participant to a program with a quick action.").

The participant intake process follows a clear sequence of tasks. Starting with creating an application, to collecting required information, to checking eligibility, and end with completing enrollment. This workflow is a good candidate for Path. With Path, you can guide intake staff through each stage. To ensure complete and accurate data collection, you can highlight key fields that need attention and provide customized guidance at each step. To learn more about setting up Path for Program Enrollment and other Program Management objects, see [Use Path with Nonprofit Objects](https://help.salesforce.com/s/articleView?id=sfdo.npc_use_path_with_nonprofit_objects.htm&language=en_US).

## Create an Application

Start the intake process for one or more programs and review a checklist of requirements.

1. In the Intake app, in the Application Form list view, click **Create Program Application**.
2. Fill in the fields.
    1. In the Account field, search for and select the account that corresponds to the participant applying to the program.
    2. In the Referral field, add the inbound or internal referral that led to the creation of this application if applicable.
    3. In the Programs field, add one or more programs that the participant is applying to.
3. Click **Next**.
    
    A confirmation message appears.
4. In the confirmation message, click **View Application**, or return to the app home page and click the application name in the Application Forms list view.
    
    The Application Form page shows the Intake Checklist. The checklist includes the forms that require completion before you can finish the application and other supporting materials like referrals and interaction summaries.

## Collect Required Information from the Participant

Provide the information required to enroll a participant in one or more programs.

1. In the Application Form page, review the Intake Checklist.
2. For any item in the checklist, click **Edit**, and work with the participant to provide the required information.
3. Save your work.
4. Repeat the previous steps for all the items in the Intake Checklist.
5. If needed, record notes about the participant as you collect information.
    1. Go to the Supporting Material tab.
    2. Click **New Interaction Note**.
    3. Enter a note.
6. If needed, refer the participant to another program or organization.
    1. Go to the Related tab.
    2. Click **New** on the Referrals related list.
    3. Fill in the fields.
    4. Save your changes.

## Check the Participant’s Eligibility

Determine whether a participant is eligible for all the programs in an application form after a change. Salesforce saves a participant’s eligibility status for a program in the Status field of the Application Form Evaluation record. The date field of the record shows the last time that Salesforce checked or updated the status value. After you add information about a participant to your system, you can check a participant’s eligibility in two ways.

- In the Application Form page, locate the Program Eligibility component, and click the button in the component.
    
    Your Salesforce admin sets the button name.
- To view the Application Form Evaluation and details tracked by your organization, click **View Details** in the program’s action menu in the Program Eligibility component.

## Complete the Application

After you complete the items on the Intake Checklist and review the application, you can complete the application.

1. In the Application Form page, click **Complete Application**.
2. Review the programs to enroll the participant in.
    
    If the participant’s status for a program isn’t Eligible, then the program won’t appear in this list.
3. Click **Save**.
    
    The Intake app creates these records for the account associated with the application.
    
    - Program enrollments
    - A case
    - A case program for each program associated with the application
    - A case participant record
    
    The app also populates the Completion Date field on the application form record and the Eligibility Last Verified Date field on the program enrollments.
4. Close the window.
5. Refresh the application form.
    
    The Completion Date is populated.