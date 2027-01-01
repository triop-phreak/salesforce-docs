---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17572738fa8c98c2839373003c50635cd9e804b62b86928f62ce246d3f0a1438
title: Map Participant Group Access to Stages for Vehicle and Asset Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_stage_group_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_stage_group_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b29640e7c9478e1b8908f8bb19c254127aaabc1517032017867dbd772275ac3
description: Create a decision matrix to map the read and write access levels of different participant groups to the Application Form, Application Form Product, and Party Profile records. The decision matrix is used to determine the level of access that must be granted to underwriters, dealers, agents, and applicants across various stages of the lifecycle for a vehicle loan or lease application.
products:
  - Automotive
release: "264"
---
# Map Participant Group Access to Stages for Vehicle and Asset Lending

Create a decision matrix to map the read and write access levels of different participant groups to the Application Form, Application Form Product, and Party Profile records. The decision matrix is used to determine the level of access that must be granted to underwriters, dealers, agents, and applicants across various stages of the lifecycle for a vehicle loan or lease application.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54263e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54263e63 ">To create a decision matrix:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54263e63 ">Rule Designer Admin permission set</td>

          </tr>
        </tbody>
      </table>

Enable Business Rules Engine in your org.

1. From the App Launcher, find and select **Lookup Tables**.
2. Click **New**.
3. Select **Decision Matrix**, and then click **Next**.
4. Enter a name.
    
    For example, enter Automotive\_Lending\_CDS\_Config as the name.
5. Select **Standard** as the type.
6. Save your changes.
7. Go to the Related tab.
8. On the Decision Matrix Versions tab, select the **Automotive\_Lending\_CDS\_Config\_V1** version.
9. Click **Add Column** and provide these values.
    1. For Column Header, enter ApplicationFormProductStage.
    2. For Type, select **Input**.
    3. For Data Type, select **Text**.
10. Click **Add Column** and provide these values.
    1. For Column Header, enter Underwriter\_Access.
    2. For Type, select **Output**.
    3. For Data Type, select **Text**.
11. Click **Add Column** and provide these values.
    1. For Column Header, enter Applicant\_Agent\_Access.
    2. For Type, select **Output**.
    3. For Data Type, select **Text**.
12. Click **Add Column** and provide these values.
    1. For Column Header, enter Dealer\_Access.
    2. For Type, select **Output**.
    3. For Data Type, select **Text**.
13. Click **Done**.
14. Save your changes.
15. Click **Add Row**.
16. Enter the details as provided in the table.
    
       
    | ApplicationFormProductStage | Underwriter\_Access | Applicant\_Agent\_Access | Dealer\_Access |
    | --- | --- | --- | --- |
    | Approved | ApplicationFormNoAccess,ApplicationFormProductNoAccess,PartyProfileNoAccess | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead | ApplicationFormRW,ApplicationFormProductRW,PartyProfileRW |
    | Auto Rejected | ApplicationFormNoAccess,ApplicationFormProductNoAccess,PartyProfileNoAccess | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead | ApplicationFormRW,ApplicationFormProductRW,PartyProfileRW |
    | Awaiting Signature | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead | ApplicationFormRW,ApplicationFormProductRW,PartyProfileRW |
    | Book to Core | ApplicationFormRW,ApplicationFormProductRW,PartyProfileRW | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead |
    | Contract Generation | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead | ApplicationFormRW,ApplicationFormProductRW,PartyProfileRW |
    | Contract in review | ApplicationFormRW,ApplicationFormProductRW,PartyProfileRW | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead |
    | Customer Approved | ApplicationFormRW,ApplicationFormProductRW,PartyProfileRW | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead |
    | Customer Rejected | ApplicationFormRW,ApplicationFormProductRW,PartyProfileRW | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead |
    | In Review | ApplicationFormRW,ApplicationFormProductRW,PartyProfileRW | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead |
    | Intake | ApplicationFormNoAccess,ApplicationFormProductNoAccess,PartyProfileNoAccess | ApplicationFormRW,ApplicationFormProductRW,PartyProfileRW | ApplicationFormRW,ApplicationFormProductRW,PartyProfileRW |
    | Need More Info | ApplicationFormRW,ApplicationFormProductRW,PartyProfileRW | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead |
    | Signature Complete | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead | ApplicationFormRW,ApplicationFormProductRW,PartyProfileRW |
    | Submitted | ApplicationFormRW,ApplicationFormProductRW,PartyProfileRW | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead |
    | Underwriter Approved | ApplicationFormRW,ApplicationFormProductRW,PartyProfileRW | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead | ApplicationFormRW,ApplicationFormProductRW,PartyProfileRW |
    | Underwriter Rejected | ApplicationFormRW,ApplicationFormProductRW,PartyProfileRW | ApplicationFormRead,ApplicationFormProductRead,PartyProfileRead | ApplicationFormRW,ApplicationFormProductRW,PartyProfileRW |
17. Save your changes.
18. Click **Activate**.