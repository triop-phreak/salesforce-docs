---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18b42ad70a7c58a76e3edb27147c686bd0b275a689e7a9f827d18e9bddfd9637
title: Grant Portal Users Required User and Object Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_grant_portal_users_required_user_and_object_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_grant_portal_users_required_user_and_object_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b753792fb810a2109fa7cba012728144257f40fb7d1b61fd1ba29eb0ae55627
description: Grant your portal users the needed user and object permissions to create service requests, schedule appointments, and browse knowledge articles in the Insurance Policyholder Portal.
products:
  - Insurance
release: "264"
---
# Grant Portal Users Required User and Object Permissions

Grant your portal users the needed user and object permissions to create service requests, schedule appointments, and browse knowledge articles in the Insurance Policyholder Portal.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>REQUIRED EDITIONS</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and <strong class="uicontrol">Unlimited</strong> editions where Financial Services Cloud license is enabled with FSC Insurance add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">
              <strong>USER PERMISSIONS NEEDED</strong>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To edit object permissions and to set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Manage Profiles and Permission Sets AND Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Edit the cloned community user profile.
3. Configure these object permissions.
    
     
    | OBJECT LEVEL | ACCESS LEVEL |
    | --- | --- |
    | Accounts | Read |
    | Cases | Read, Edit, and Create |
    | Claim | Read |
    | Claim Participant | Read |
    | Claim Item | Read |
    | Claim Coverage | Read |
    | Claim Coverage Payment Details | Read |
    | Claim Coverage Reserve Adjustments | Read |
    | Claim Coverage Reserve Adjustment Layout | Read |
    | Claim Coverage Reserve Details | Read |
    | Claim Payment Summaries | Read |
    | Contacts | Read |
    | Document Checklist Items | Read, Edit, and Create |
    | Engagement Channel Type | Read |
    | Insurance Policy | Read, Create |
    | Insurance Policy Coverages | Read, Create |
    | Insurance Policy Participant | Read, Create |
    | Insurance Policy Asset | Read, Create |
    | Insurance Policy Member Asset | Read, Create |
    | Omni Data Transformations | Read |
    | Omni Data Transformations Items | Read |
    | Omni Processes | Read |
    | Omni Process Compilations | Read |
    | Omni Process Elements | Read |
    | Omni UI Cards | Read |
    | Operating Hours | Read |
    | Service Catalog Requests | Read, Edit, and Create |
    | Service Resources | Read |
    | Service Territories | Read |
    | Shifts | Read |
    | Survey Invitations | Read |
    | Survey Responses | Read, Edit, and Create |
    | Surveys | Read |
4. Save your changes.
5. Update field-level security for the Case Source field on the Case object.
    1. In Setup, go to **Object Manager**.
    2. In the Quick Find box, enter Case, and select **Case**.
    3. Select **Fields & Relationships**.
    4. Select **Case Source**.
    5. Click **Set Field-Level Security**.
    6. For the cloned community user profile, select **Visible** and deselect **Read-Only**.
    7. Save your changes.