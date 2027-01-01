---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc6c511a19378738d03f403a0f6e72c76eb50e5534975b5ed2fb7798cc1bb927
title: Create Decision Matrix for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_stage_management_decision_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_decision_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1410ed79e6460dd2eaf488e9f9b04eba62eef459327c5da3869dc1b2cd1f6ad4
description: A decision matrix matches input values to a table row and returns the row's output values. Expression sets and various digital procedures can call decision matrices. Decision matrices accept JSON input from, and return JSON output to the digital processes that call the matrices. Decision matrices are useful for implementing complex rules in a systematic, readable manner.
products:
  - Financial Services
release: "264"
---
# Create Decision Matrix for Digital Origination for Lending

A decision matrix matches input values to a table row and returns the row's output values. Expression sets and various digital procedures can call decision matrices. Decision matrices accept JSON input from, and return JSON output to the digital processes that call the matrices. Decision matrices are useful for implementing complex rules in a systematic, readable manner.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d246672e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d246672e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d246672e69 ">
              <p style="margin-bottom:0;">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d246672e69 ">To configure Stage Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d246672e69 ">Stage Management Design User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d246672e69 ">To run Stage Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d246672e69 ">Stage Management Design User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d246672e69 ">To configure Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d246672e69 ">Configure Compliant Data Sharing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d246672e69 ">To run Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d246672e69 ">Use Compliant Data Sharing</td>

          </tr>
        </tbody>
      </table>

Make sure that you [set up business rules engine](https://help.salesforce.com/s/articleView?id=ind.set_up_business_rules_engine.htm&type=5&language=en_US).

In this example, create three decision matrices that determine access levels, visibility status, and application form stage when the personal loan application is in a defined stage such as Intake or Contract Generation.

1. From the App Launcher, find and select **Business Rules Engine**.
2. From the navigation bar, select **Lookup Tables**.
3. Create the AutoLoan\_CDS\_Config decision matrix.
    
    Configure the decision matrix to determine the access levels for underwriter and applicant/agent users when the application form product is in a defined stage.
    
    1. Click **New**.
    2. Click **Decision Matrix**, and then click **Next**.
    3. Enter AutoLoan\_CDS\_Config as the name. Select **Standard** as the type, and then save your changes.
    4. Click the **Related** tab.
    5. In Decision Matrix Versions, click **AutoLoan\_CDS\_Config V1**.
    6. Click **Add Column**, add these columns, and then click **Done**.
        
          
        | Column Header | Header Type | Data Type |
        | --- | --- | --- |
        | ApplicationFormProductStage | Input | Text |
        | Underwriter\_Access | Output | Text |
        | Applicant\_Agent\_Access | Output | Text |
    7. Click **Add Row**, add rows with this data, and then click **Done**.
        
          
        | ApplicationFormProductStage | Underwriter\_Access | Applicant\_Agent\_Access |
        | --- | --- | --- |
        | Book to Core | ApplicationFormRW, ApplicationFormProductRW, PartyProfileRW | ApplicationFormRead, ApplicationFormProductRead, PartyProfileRead |
        | Signature Complete | ApplicationFormRW, ApplicationFormProductRW, PartyProfileRW | ApplicationFormRead, ApplicationFormProductRead, PartyProfileRead |
        | Awaiting Signature | ApplicationFormRW, ApplicationFormProductRW, PartyProfileRW | ApplicationFormRead, ApplicationFormProductRead, PartyProfileRead |
        | Contract Generation | ApplicationFormRW, ApplicationFormProductRW, PartyProfileRW | ApplicationFormRead, ApplicationFormProductRead, PartyProfileRead |
        | Auto Rejected | ApplicationFormNoAccess, ApplicationFormProductNoAccess, PartyProfileNoAccess | ApplicationFormRead, ApplicationFormProductRead, PartyProfileRead |
        | Underwriter Rejected | ApplicationFormRW, ApplicationFormProductRW, PartyProfileRW | ApplicationFormRead, ApplicationFormProductRead, PartyProfileRead |
        | Customer Rejected | ApplicationFormRW, ApplicationFormProductRW, PartyProfileRW | ApplicationFormRead, ApplicationFormProductRead, PartyProfileRead |
        | Auto Approved | ApplicationFormNoAccess, ApplicationFormProductNoAccess, PartyProfileNoAccess | ApplicationFormRead, ApplicationFormProductRead, PartyProfileRead |
        | Customer Approved | ApplicationFormRW, ApplicationFormProductRW, PartyProfileRW | ApplicationFormRead, ApplicationFormProductRead, PartyProfileRead |
        | Underwriter Approved | ApplicationFormRW, ApplicationFormProductRW, PartyProfileRW | ApplicationFormRead, ApplicationFormProductRead, PartyProfileRead |
        | Need More Info | ApplicationFormRW, ApplicationFormProductRW, PartyProfileRW | ApplicationFormRead, ApplicationFormProductRead, PartyProfileRead |
        | In Review | ApplicationFormRW, ApplicationFormProductRW, PartyProfileRW | ApplicationFormRead, ApplicationFormProductRead, PartyProfileRead |
        | Submitted | ApplicationFormRW, ApplicationFormProductRW, PartyProfileRW | ApplicationFormRead, ApplicationFormProductRead, PartyProfileRead |
        | Intake | ApplicationFormNoAccess, ApplicationFormProductNoAccess, PartyProfileNoAccess | ApplicationFormRW, ApplicationFormProductRW, PartyProfileRW |
    8. Save and activate the decision matrix.
4. Create the AFPStage\_To\_ApplicantVisibleStatus decision matrix.
    
    Configure the decision matrix to determine the applicant visible status when the application form product is in a defined stage.
    
    1. Click **New**.
    2. Click **Decision Matrix**, and then click **Next**.
    3. Enter AFPStage\_To\_ApplicantVisibleStatus as the name. Select **Standard** as the type, and then save your changes.
    4. Click the **Related** tab.
    5. In Decision Matrix Versions, click **AFPStage\_To\_ApplicantVisibleStatus V1**.
    6. Click **Add Column**, add these columns, and then click **Done**.
        
          
        | Column Header | Header Type | Data Type |
        | --- | --- | --- |
        | ApplicationFormProductStage | Input | Text |
        | ApplicantVisibleStatus | Output | Text |
    7. Click **Add Row**, add rows with this data, and then click **Done**.
        
         
        | ApplicationFormProductStage | ApplicantVisibleStatus |
        | --- | --- |
        | Book to Core | Loan Booked |
        | Signature Complete | Signature Complete |
        | Awaiting Signature | Awaiting Signature |
        | Contract Generation | Contract Generation |
        | Auto Rejected | Rejected |
        | Underwriter Rejected | Rejected |
        | Customer Rejected | Rejected |
        | Auto Approved | Approved |
        | Customer Approved | Approved |
        | Underwriter Approved | Approved |
        | Need More Info | Need More Info |
        | In Review | In Review |
        | Submitted | Submitted |
    8. Save and activate the decision matrix.
5. Create the AFPStage\_To\_AFStage decision matrix.
    
    Configure the decision matrix to determine the application form stage when the application form product is in a defined stage.
    
    1. Click **New**.
    2. Click **Decision Matrix**, and then click **Next**.
    3. Enter AFPStage\_To\_AFStage as the name. Select **Standard** as the type, and then save your changes.
    4. Click the **Related** tab.
    5. In the Decision Matrix Versions, click **AFPStage\_To\_AFStage V1**.
    6. Click **Add Column**, add these columns, and then click **Done**.
        
          
        | Column Header | Header Type | Data Type |
        | --- | --- | --- |
        | ApplicationFormProductStage | Input | Text |
        | ApplicationFormStage | Output | Text |
    7. Click **Add Row**, add rows with this data, and then click **Done**.
        
         
        | ApplicationFormProductStage | ApplicationFormStage |
        | --- | --- |
        | Book to Core | Book to Core |
        | Signature Complete | Closing |
        | Awaiting Signature | Closing |
        | Contract Generation | Closing |
        | Auto Rejected | Decision |
        | Underwriter Rejected | Decision |
        | Customer Rejected | Decision |
        | Auto Approved | Decision |
        | Customer Approved | Decision |
        | Underwriter Approved | Decision |
        | Need More Info | Submitted |
        | In Review | Submitted |
        | Submitted | Submitted |
        | Intake | Intake |
    8. Save and activate the decision matrix.