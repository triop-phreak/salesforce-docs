---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efd6e82f1b82556f06423eb602f1f73091b3bbc23e80a27542200f90eaa31fb0
title: Map Applicant and Partner Visible Stages for Vehicle and Asset Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_stage_applicant_partner.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_stage_applicant_partner.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2e9a1009770227214d4591f015ef3588bd6ac5c8dc933fa70e17923371d5455
description: Create a decision matrix to map the Partner Visible status and Applicant Visible status fields to the Stage field on Application Form Product. The status of an application as visible to the applicants and the dealers can be different from the overall stage of the application. For example, when an application is in the underwriter approved stage, you may want the dealer to view the status as lender approved, and the applicant to see the status as approved.
products:
  - Automotive
release: "264"
---
# Map Applicant and Partner Visible Stages for Vehicle and Asset Lending

Create a decision matrix to map the Partner Visible status and Applicant Visible status fields to the Stage field on Application Form Product. The status of an application as visible to the applicants and the dealers can be different from the overall stage of the application. For example, when an application is in the underwriter approved stage, you may want the dealer to view the status as lender approved, and the applicant to see the status as approved.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74898e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74898e63 ">To create a decision matrix:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74898e63 ">Rule Designer Admin permission set</td>

          </tr>
        </tbody>
      </table>

Enable Business Rules Engine in your org.

1. From the App Launcher, find and select **Lookup Tables**.
2. Click **New**.
3. Select **Decision Matrix**, and then click **Next**.
4. Enter a name.
    
    For example, enter AFPStage\_To\_AVS\_PVS as the name.
5. Select **Standard** as the type.
6. Save your changes.
7. Go to the Related tab.
8. On the Decision Matrix Versions tab, select the **AFPStage\_To\_AVS\_PVS V1** version.
9. Click **Add Column** and provide these values.
    1. For Column Header, enter ApplicationFormProductStage.
    2. For Type, select **Input**.
    3. For Data Type, select **Text**.
10. Click **Add Column** and provide these values.
    1. For Column Header, enter ApplicantVisibleStatus.
    2. For Type, select **Output**.
    3. For Data Type, select **Text**.
11. Click **Add Column** and provide these values.
    1. For Column Header, enter PartnerVisibleStatus.
    2. For Type, select **Output**.
    3. For Data Type, select **Text**.
12. Click **Done**.
13. Save your changes.
14. Click **Add Row**.
15. Enter the details as provided in the table.
    
      
    | ApplicationFormProductStage | ApplicantVisibleStatus | PartnerVisibleStatus |
    | --- | --- | --- |
    | Auto Approved | Approved | Lender Approved |
    | Auto Rejected | Rejected | Lender Rejected |
    | Awaiting Signature | Awaiting Signature | Awaiting Signature |
    | Book to Core | Loan Booked | Loan Booked |
    | Contract Generation | Contract Generation | Contract Generation |
    | Contract in review | Contract in review | Contract in review |
    | Customer Approved | Approved | Approved |
    | Customer Rejected | Rejected | Rejected |
    | In Review | In Review | Submitted for review |
    | Need More Info | Need More Info | Need More Info |
    | Signature Complete | Signature Complete | Signature Complete |
    | Submitted | Submitted | Submitted for review |
    | Underwriter Approved | Approved | Lender Approved |
    | Underwriter Rejected | Rejected | Lender Rejected |
16. Save your changes.
17. Click **Activate**.