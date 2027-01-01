---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bb5ff7753fb45702604c87d2b1bf0df26a479e91d43640145af56de230822b6
title: Process Benefit Applications by Using a Guided Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_review_discovery_framework_benefit_application.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_review_discovery_framework_benefit_application.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdeeef39e967a39e3ad421a9f657b29eb37715a8ddd67cb72b3e8f7ad4793fe4
description: Check whether an application in review is complete and accurate. Correct details based on evidence and, if necessary, return the application for additional information. When the application is complete, if the applicants are eligible, assign them a benefit amount.
products:
  - Public Sector
release: "264"
---
# Process Benefit Applications by Using a Guided Flow

Check whether an application in review is complete and accurate. Correct details based on evidence and, if necessary, return the application for additional information. When the application is complete, if the applicants are eligible, assign them a benefit amount.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71357e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71357e63 ">To use the benefit application review guided flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71357e63 ">
              <p>OmniStudio User</p>
              <p>AND</p>
              <p>Rule Engine Runtime</p>
              <p>AND</p>
              <p>Program and Benefit Management Access</p>
              <p>AND</p>
              <p>Discovery Framework Platform User</p>
              <p>AND</p>
              <p>Document Checklist</p>
              <p>AND</p>
              <p>Decision Explainer Service Access</p>
              <p>AND</p>
              <p>Group Membership</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Case Referral</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71357e63 ">To access benefit disbursements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71357e63 ">Benefit Disbursement Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71357e63 ">To create interaction summaries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71357e63 ">Interaction Summary</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Individual Applications**, and then select an application whose Application Status is In Review.
    
    The benefit application guided flow appears in the Review Application section of the page.
2. Under Application Summary, see the number of participants in the application, their total monthly income, their total expenditure, and estimated eligible benefit amount.
3. (Optional) For more information about the participants, click the number of participants.
4. To check the completeness and accuracy of the application, click **Review Application**.
    1. Review the head of household and household member details. Check whether the members have applied to any benefit programs, and whether anyone is disabled or elderly.
    2. Review the income details and proof of income. Confirm that the income details in the application match the details in the proof of income.
    3. Review the expense details and proof of expenses. Confirm that the expense details in the application match the details in the proof of expenses.
    4. If you find any discrepancies in the application details, contact the application participants. If possible, change the details based on evidence. Capture the details of consultations in an interaction summary.
    5. If you make changes, review the application again to ensure that your changes are saved. Then, to update the application, resubmit it.
        
        Resubmitting the application creates an assessment version that includes your changed responses. If the application participants aren’t eligible for the benefit based on the changed responses, the guided flow changes the application status to Denied.
    6. If you don’t make changes, close the tab and return to the individual application record page.
5. If you find missing or incorrect details in the application or require the additional supporting documentation, to return the application to the participants, click **Return Application**.
6. To see whether application participants are eligible to receive a benefit amount, click **Check Eligibility**.
    
    In the left pane, under Variables, you see the data points that the flow uses to determine benefit eligibility. If you changed a response to an application question, the updated data appears.
    
    1. To check how benefit eligibility changes if you change a particular detail, edit the value of a variable.
    2. To calculate the benefit amount that the application participants are eligible for, click **Simulate**.
7. To check whether the application participants already receive other benefits, click **Other Applied Benefits**.
8. To finish processing the application:
    1. Under Benefit Assignment, click **Assign Benefit**.
    2. Confirm that the application is complete and that you want to assign the eligible benefit amount.
        
        The guided flow stores the application data in these objects.
        
         
        | Application Data | Object |
        | --- | --- |
        | Household member’s role in the application, relationship to the primary applicant, and benefit eligibility | Public Application Participant |
        | Household member’s name, date of birth, and mobile phone number | Person Account |
        | Household member’s income | Party Income |
        | Household expenses | Party Expense |
        | Household member’s disability status and effective start and end dates of any disability | Person Disability |
        | Household address | Contact Point Address |
        | Household member’s citizenship, race, and ethnicity | Contact Profile |
        | Household details | Account, Party Relationship Group, and Account Contact Relationship |
        
        If the application participants are eligible for the benefit, the guided flow populates the entitlement amount under Benefit Assignment. Specify values for the other fields.
    3. Select the benefit.
    4. Select the start and end dates for the benefit amount payout.
    5. Enter the total amount approved and select the payout frequency.
    6. To assign the benefit, click **Save**.
        
        The guided flow creates the benefit assignment and changes the application status to Approved.
    7. To see the application participants who are eligible for the benefit, under Member Eligibility, click **View**.
    8. To view the benefit assignment record page, click the benefit assignment name. The name has the format BA-xxxxxxxxx.
    9. To view the benefit disbursement schedule, click **Disbursement**.