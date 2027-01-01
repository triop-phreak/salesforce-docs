---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37de4d9e4c65e37f3fb645fd7d282d7781c3231a96bffbfb53bf82cd27c0073f
title: Delete a Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_user_management_groups_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_groups_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c5bcdda4d2d6e93f27d5f7d2e8ab2fc136546bc819edadb77936c5c8c5a0e70
description: Delete an internal or imported Salesforce group that you no longer need. Deleting a group removes the group itself, but it doesn't automatically revoke a member's inherited access to shared assets. Members lose access only if they don't belong to another group that has the same access rights.
products:
  - Data 360
release: "264"
---
# Delete a Group

Delete an internal or imported Salesforce group that you no longer need. Deleting a group removes the group itself, but it doesn't automatically revoke a member's inherited access to shared assets. Members lose access only if they don't belong to another group that has the same access rights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d14863e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14863e55 ">To delete groups in <span>Apromore</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14863e55 "><span>Apromore</span> Manage Users</td>

          </tr>
        </tbody>
      </table>

When you delete a group, the group ceases to exist. However, because access to an asset—such as a folder or dashboard—depends on the asset's access control list (ACL), deleting a group doesn't instantly remove a user's access rights. A user loses access to an asset only if they don't belong to another group that is also in the asset's ACL and if the asset wasn't shared with them individually. Creating a group grants no permissions on its own, so members only gain or lose access based on the specific assets shared with their assigned groups.

If the group is the sole owner of an asset, such as a folder or dashboard, deleting the group also deletes that asset.

Deleting a group also removes any requester-approver relationships that include the group, so the group no longer participates in model publication approval workflows.

If you delete an imported Salesforce group in Apromore, you remove only the synchronization, and the group continues to exist in Salesforce. To delete a Salesforce group permanently, delete it within Salesforce. If you delete a Salesforce group directly in Salesforce, Apromore automatically deletes the group.

1. From the Apromore Portal, go to Settings, and then select **Manage users**.
2. On the User Manager page, click **Groups**.
3. Select one or more groups that you want to delete, and click the **Delete** icon.
4. In the Confirm permanent deletion window, enter the number of groups to delete, and click **Confirm**.
    
    This action can't be undone. Groups imported from Salesforce are removed from Apromore and their synchronization is disabled. To delete those groups permanently, delete them within Salesforce.