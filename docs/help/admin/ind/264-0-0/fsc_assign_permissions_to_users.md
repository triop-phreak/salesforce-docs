---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 295a7b0c7204e73e09667c6f09a01e3e87daf825538cd7eb2f57b5d2e21aafcc
title: Assign Complaint Management Permissions to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_assign_permissions_to_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_assign_permissions_to_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5795bea4bf95d03c3b6fdff854582c8fbcb6fc3d7f40f1de5292461a79cc0ca
description: To use the complaint intake process, assign relevant permissions to your users.
products:
  - Financial Services
release: "264"
---
# Assign Complaint Management Permissions to Users

To use the complaint intake process, assign relevant permissions to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d122127e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122127e60 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122127e60 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122127e60 ">To set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122127e60 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Assign permission sets.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Click a user’s name.
    3. In Permission Set Assignments, click **Edit Assignments**.
    4. From Available Permission Sets, select and add OmniStudio User, Financial Services Cloud Basic, or Financial Services Cloud Standard, or Financial Services Cloud Extension permission sets.
    5. Save your changes.
2. Set field-level security for the Case object.
    1. In Setup, go to **Object Manager**.
    2. In the Quick Find box, enter Case, and select **Case**.
    3. Select **Fields & Relationships**.
    4. Select **Case Source**.
    5. Click **Set Field-Level Security**.
    6. For the profiles using the complaint intake process, select **Visible** and deselect **Read-Only**.
    7. Save your changes.
3. Similarly, set the field-level security for these fields on the Public Complaint object.
    
    | Field |
    | --- |
    | Account |
    | Cause Subtype |
    | Cause Type |
    | Compensation Amount |
    | Complainant Authorized |
    | Complaint Case |
    | Description |
    | Escalation Cause |
    | Financial Account |
    | Incident Date |
    | Include In Regulatory Report |
    | Priority |
    | Product Type |
    | Received Date |
    | Source Type |
    | Status |
    | Subject |
    | Subtype |
    | Type |
4. Similarly, set the field-level security for these fields on the Case Participant object.
    
    | Field |
    | --- |
    | Authorization Proof |
    | Case |
    | Created By |
    | Last Modified By |
    | Last Modified Date |
    | Name |
    | Participant |
    | Preferred Communication Mode |
    | Preferred Contact End Time |
    | Preferred Contact Start Time |
    | Role |
    | Status |
5. Assign object permissions.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Click the profile that you’re editing, and click **Edit**.
    3. Under Standard Object Permissions, locate the Public Complaint object and assign the Read, Create, Edit, and View All Records permissions.
    4. Repeat these steps for the Case Participant and Document Checklist Items objects.
    5. Under Custom Object Permissions, locate the Contact-Contact Relation object and assign the Create and Read permissions.
    6. Save your changes.
    7. Repeat these steps for other profiles that are relevant for complaint intake or fulfillment.