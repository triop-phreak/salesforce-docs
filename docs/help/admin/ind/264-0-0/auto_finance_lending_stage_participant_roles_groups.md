---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b22e39d06c4412dd4abb8d08ccf53311afcae24e35df60007f469afce10a1c7a
title: Create Participant Roles and Groups for Vehicle and Asset Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_stage_participant_roles_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_stage_participant_roles_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7f1400a8aaa7f16a7b6af09be3b3f6a44f2dcd611734379c46f50661a0d8b4a
description: Create participant roles for the Application Form, Application Form Product, and Party Profile objects. Add users with similar job roles to a participant group. When Compliant Data Sharing is enabled for objects, users in a specific participant group are provided equal level of access to the records. When you add users to Application Form, Application Form Product, and Party Profile records, you can map the required participant role to a participant group.
products:
  - Automotive
release: "264"
---
# Create Participant Roles and Groups for Vehicle and Asset Lending

Create participant roles for the Application Form, Application Form Product, and Party Profile objects. Add users with similar job roles to a participant group. When Compliant Data Sharing is enabled for objects, users in a specific participant group are provided equal level of access to the records. When you add users to Application Form, Application Form Product, and Party Profile records, you can map the required participant role to a participant group.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76434e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76434e63 ">To create participant groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76434e63 ">Configure Compliant Data Sharing user permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76434e63 ">To create participant roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76434e63 ">Configure Compliant Data Sharing user permission</td>

          </tr>
        </tbody>
      </table>

Enable Compliant Data Sharing in your org for the Application Form, Application Form Product, and Party Profile objects for CRM users and Experience Cloud users.

1. Create participant groups.
    1. From Setup, in the Quick Find box, enter Participant Groups, and then select **Participant Groups**.
    2. Click **New**.
    3. Enter Agent\_Group as the name.
    4. Enter Agent\_Group as the developer name.
    5. Save your changes.
    6. Similarly, create the Underwriter\_Group participant group.
2. Add members to the groups.
    1. From Setup, in the Quick Find box, enter Participant Groups, and then select **Participant Groups**.
    2. Click a group you created.
    3. Click **Add Member**.
    4. For User or Group, select **People**, and enter the name of the user that you want to add as an agent or an underwriter.
    5. Save your changes.
    6. Similarly, add other members to the participant group.
3. Create participant roles for Application Form.
    1. From Setup, in the Quick Find box, enter Participant Roles, and then select **Participant Roles**.
    2. Click **New** and create a record based on each of the rows in the table.
        
            
        | Name | API Name | Parent Object | Default Access Level | Active |
        | --- | --- | --- | --- | --- |
        | Application Form No Access | ApplicationFormNoAccess | Application Form | None | Selected |
        | Application Form Read | ApplicationFormRead | Application Form | Read Only | Selected |
        | Application Form RW | ApplicationFormRW | Application Form | Read/Write | Selected |
    3. Save your changes.
4. Create participant roles for Application Form Product.
    1. From Setup, in the Quick Find box, enter Participant Roles, and then select **Participant Roles**.
    2. Click **New** and create a record based on each of the rows in the table.
        
            
        | Name | API Name | Parent Object | Default Access Level | Active |
        | --- | --- | --- | --- | --- |
        | Application Form Product No Access | ApplicationFormProductNoAccess | Application Form Product | None | Selected |
        | Application Form Product Read | ApplicationFormProductRead | Application Form Product | Read Only | Selected |
        | Application Form Product RW | ApplicationFormProductRW | Application Form Product | Read/Write | Selected |
    3. Save your changes.
5. Create participant roles for Party Profile.
    1. From Setup, in the Quick Find box, enter Participant Roles, and then select **Participant Roles**.
    2. Click **New** and create a record based on each of the rows in the table.
        
            
        | Name | API Name | Parent Object | Default Access Level | Active |
        | --- | --- | --- | --- | --- |
        | Party Profile No Access | PartyProfileNoAccess | Party Profile | None | Selected |
        | Party Profile Read | PartyProfileRead | Party Profile | Read Only | Selected |
        | Party Profile RW | PartyProfileRW | Party Profile | Read/Write | Selected |
    3. Save your changes.