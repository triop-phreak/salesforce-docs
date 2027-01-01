---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5ed60fecceddb713e427a8f3fa767e1a32ed2e68310638721bf7589ab8c31c4
title: Grant Portal Users Required User and Object Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_grant_portal_users_required_user_and_object_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_grant_portal_users_required_user_and_object_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44dbe0b10afc02049aeaaaf00c7f476be032cfe842a72c5441dca15f6f2f6f5d
description: Grant your portal users the needed user and object permissions to create service requests, schedule appointments, submit surveys, browse knowledge articles, and submit loan applications in the Financial Services Client Portal.
products:
  - Financial Services
release: "264"
---
# Grant Portal Users Required User and Object Permissions

Grant your portal users the needed user and object permissions to create service requests, schedule appointments, submit surveys, browse knowledge articles, and submit loan applications in the Financial Services Client Portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Professional, Enterprise, and Unlimited editions where Financial Services Cloud license is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100388e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100388e54 ">To edit object permissions and to set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100388e54 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Edit the cloned community user profile.
3. Under General User Permissions, enable **Run Flows**.
    
    This permission enables your portal users to run Salesforce Scheduler flow for scheduling appointments in the Financial Services Client Portal.
4. Configure these object permissions.
    
     
    | OBJECT LEVEL | ACCESS LEVEL |
    | --- | --- |
    | Accounts | Read |
    | Appointment Categories | Read |
    | Appointment Topic Time Slots | Read |
    | Cases | Read, Edit, and Create |
    | Contacts | Read |
    | Decision Matrices | Read |
    | Document Checklist Items | Read, Edit, and Create |
    | Engagement Channel Type | Read |
    | Expression Sets | Read |
    | Financial Accounts | Read |
    | Loan Application Properties | Read |
    | Omni Data Transformations | Read |
    | Omni Data Transformation Items | Read |
    | Omni Processes | Read |
    | Omni Process Compilations | Read |
    | Omni Process Elements | Read |
    | Omni UI Cards | Read |
    | Operating Hours | Read |
    | Residential Loan Applications | Read, Edit, and Create |
    | Service Appointments | Read, Edit, and Create |
    | Service Catalog Requests | Read, Edit, and Create |
    | Service Resources | Read |
    | Service Territories | Read |
    | Shifts | Read |
    | Survey Invitations | Read |
    | Survey Responses | Read, Edit, and Create |
    | Surveys | Read |
    | Work Types | Read |
    | Work Type Groups | Read |
5. Save your changes.
6. Update field-level security for the Case Source field on the Case object.
    1. In Setup, go to **Object Manager**.
    2. In the Quick Find box, enter Case, and select **Case**.
    3. Select **Fields & Relationships**.
    4. Select **Case Source**.
    5. Click **Set Field-Level Security**.
    6. For the cloned community user profile, select **Visible** and deselect **Read-Only**.
    7. Save your changes.