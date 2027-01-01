---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0880b1aa426b10782d19cc4f5d285409e29f75749ef5b90a37bfa4ebefa9533
title: Approve or Reject a Loan Automatically
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_applicant_eligibility_auto_approve_reject.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_applicant_eligibility_auto_approve_reject.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58b2655b1c8795bebf1a5e2d2a0097ba2d32f6961b932616eb25d24f447b4e4c
description: Create a decision matrix that automatically approves or rejects a loan application based on the applicant’s credit score.
products:
  - Financial Services
release: "264"
---
# Approve or Reject a Loan Automatically

Create a decision matrix that automatically approves or rejects a loan application based on the applicant’s credit score.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d179122e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179122e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179122e69 ">
              <p style="margin-bottom:0;" dir="ltr">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179122e69 ">To configure business rules engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179122e69 ">
              <p>Rule Engine Designer permission
                set</p>
              <p>AND</p>
              <p>Product Catalog Management Designer permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179122e69 ">To run business rules engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179122e69 ">
              <p>Product Catalog Management Viewer
                permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Return the value of true when the applicant’s credit score is above a specified number, for example, 740 and above. Or, return the value of false when the applicant’s credit score is below a specified number, for example, 0–739. Customize the credit score value to meet your business needs.

1. From the App Launcher, find and select **Business Rules Engine**, and then select **Lookup Tables**.
2. Click **New**.
3. Select **Decision Matrix**, and then click **Next**.
4. Enter IsSTPApplication as the name.
    
    To show applicants a confirm offer or submitted offer page, the decision matrix must have the same name as the decision matrix action element in DigitalLendingIsSTPApplication OmniScript.
5. Select **Standard** as the type.
6. Save your changes.
7. Click **Add Column**. Add four columns with these details, and then click **Done**.
    
      
    | Column Header | Header Type | Data Type |
    | --- | --- | --- |
    | CreditScore | Input | Number Range |
    | IsSTP | Output | Boolean |
8. Click **Add Row**. Add one row with these details, and then click **Done**.
    
     
    | CreditScore | IsSTP |
    | --- | --- |
    | 0–739 | False |
    | 740 | True |
9. Save and activate the decision matrix.

#### See Also

- [_Salesforce Help_: Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.decision_matrices.htm&type=5&language=en_US)