---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b77d600307e118aa74f4ada2b19849e7048fd1a72d9718b0620fd9f0fbec3416
title: Clone and Assign Permission Set Licenses for Participant Management Guest User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_clone_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_clone_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0ac117488f2d6101366fe14c461dd0a7ccbbf958f25cc18a943f732b574eee0
description: Participant Management provides built-in permission set licenses that you can clone and customize to give access to your guest users. You must also clone and modify Omnistudio user permission set license to assign them to the guest users.
products:
  - Life Sciences
release: "264"
---
# Clone and Assign Permission Set Licenses for Participant Management Guest User

Participant Management provides built-in permission set licenses that you can clone and customize to give access to your guest users. You must also clone and modify Omnistudio user permission set license to assign them to the guest users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112418e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112418e66 ">To assign permission set and permission set license:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112418e66 ">Modify All Data and Privacy Center</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and select it.
2. Find the permission set license that you want to clone and customize and then click clone.
3. Enter a label and description, and then save your changes.
    
    The API name is automatically populated.
4. Click the permission set label that you cloned, and then click **Object Settings**.
5. Under Object Settings, click **OmniScript Saved Sessions**, and then click **Edit**.
6. Under Object Permissions, disable the Create, Edit, and Delete option.
    
    We can’t assign these permissions to guest user.
7. Save your changes.
8. Similarly, repeat the steps to clone Omnistudio User. There are two permission set licenses with the same name.
9. Also, clone Clinical Trial Guest permission set license.
    
    When you clone Clinical Trial Guest, make sure to provide Read access to status and location within the Care Program Site object.