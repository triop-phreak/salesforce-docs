---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1932b7b94209dc7e65ef6c2aca2e39a58100e52cf68ba387ca68821a4258f677
title: Approve or Reject a Data Change Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_data_change_request_approve_reject_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_data_change_request_approve_reject_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66b62ad302809b3c3c9d942ef1a65adeae990ea5360b077b645ab60b2da10586
description: Review and act on data change requests submitted directly by users in the Life Sciences Cloud for Customer Engagement app. Create a Lightning Component tab to approve or reject a change request.
products:
  - Life Sciences
release: "264"
---
# Approve or Reject a Data Change Request

Review and act on data change requests submitted directly by users in the Life Sciences Cloud for Customer Engagement app. Create a Lightning Component tab to approve or reject a change request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d131211e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131211e66 ">To approve or reject a Data Change Request:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131211e66 ">
              <p>Life Sciences Commercial Admin permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Life Sciences Key
                Account Management permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important To grant edit access to non-system admin users, explicitly assign the Customize Application and Modify All Data user permissions. Also, Data Change Request triggers don't fire for users assigned the Salesforce Integration license.

When a user submits a data change request to create a record, the request goes through an approval process before the record becomes active. If you approve a request, the record is created as submitted. If you reject a request, Salesforce automatically updates specific fields on the affected object to mark it as inactive or expired. The fields that get updated depend on the object type. For most objects, the IsActive field is set to false. For objects that track time-bound data, such as ProviderAffiliation, HealthcareProvider, ContactPointEmail, and ContactPointPhone, end date fields are also set to today's date.

However, ContactPointSocial is a special case because it has no native IsActive flag or effective date fields. The rejection is handled by setting the SocialPlatformProvider field to InActive. For this reason, add InActive as a picklist value for the SocialPlatformProvider field before the rejection workflow can function correctly for this object.

This table shows each supported object and the exact field changes applied when a new record creation request is rejected.

 
| Object | Field Modifications upon Rejection |
| --- | --- |
| Account | IsActive = false |
| ContactPointAddress | IsActive = false |
| ProviderAffiliation | EffectiveEndDate = Date.today(), IsActive = false |
| ContactPointEmail | ActiveToDate = Date.today() |
| BusinessLicense | IsActive = false |
| ContactPointPhone | ActiveToDate = Date.today() |
| ContactPointSocial | SocialPlatformProvider = 'InActive' |
| HealthcareProvider | EffectiveTo = Date.today(), IsActive = false |
| HealthcareProviderNpi | IsActive = false |
| HealthcareProviderSpecialty | IsActive = false |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The ContactPointSocial entity requires a unique configuration because it lacks a native IsActive flag or effective date fields. To ensure the rejection workflow functions correctly, users should add 'InActive' as a picklist value for the SocialPlatformProvider field.

1. From Setup, in the Quick Find box, find and select **Tabs**.
2. In the Custom Tabs page, under the Lightning Component Tabs, click **New**.
3. In Lightning Component, select **lsc4ce:dataChangeListWithApproveReject**.
4. Enter a label for the tab.
    
    The Tab Name is automatically populated.
5. For Tab Style, click the **Search** icon and select the tab style.
6. Click **Next**.
7. Choose the user profiles that can access to the new Lightning Component tab. You can also examine or alter the visibility of tabs from the detail and edit pages of each profile.
8. Save your changes.