---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c703f6c7fbdc75d3729f012e779c04ecad615f45cd6c1df3c95dffb3c236201a
title: Specify Object-Level Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_specify_object_level_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_specify_object_level_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5f464c075701c8f6c96fec20eda3257e2232f60e647f917760962c93b3463cd
description: Grant your portal users the object permissions required to create service requests for insurance service processes in the Insurance Client Portal.
products:
  - Insurance
release: "264"
---
# Specify Object-Level Permissions

Grant your portal users the object permissions required to create service requests for insurance service processes in the Insurance Client Portal.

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
            <td class="slds-cell-wrap" style="vertical-align:top;">To edit object permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Edit the cloned community user profile.
3. Configure these object permissions.
    
     
    | Object | Access Level |
    | --- | --- |
    | Accounts | Read |
    | Cases | Read, Edit, and Create |
    | Service Catalog Requests | Read, Edit, and Create |
    | Insurance Policies | Read |
    | Omni Data Transformations | Read |
    | Omni UI Cards | Read |
    | Producers | Read |
    | Insurance Policy Assets | Read |
    | Insurance Policy | Read |
    | Insurance Policy Participants | Read |