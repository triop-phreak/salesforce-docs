---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0065124344dc37b225f91f6838459e6c0225eca54250a91de74472a654d5264
title: Manage Requester-Approver Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_user_management_groups_requester_approver.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_groups_requester_approver.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74d542882fffdacd47b5a3b8fd86c306ee1e7f6ade53e8e4df26b060b63d3d36
description: Set up a relationship between a Requesters group and an Approvers group to control the model publication approval workflow in Apromore. Users in a Requesters group submit publication requests, and users in the associated Approvers group review and approve them.
products:
  - Data 360
release: "264"
---
# Manage Requester-Approver Relationships

Set up a relationship between a Requesters group and an Approvers group to control the model publication approval workflow in Apromore. Users in a Requesters group submit publication requests, and users in the associated Approvers group review and approve them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d1710e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1710e58 ">To manage relationship between groups in <span>Apromore</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1710e58 "><span>Apromore</span> Manage Users</td>

          </tr>
        </tbody>
      </table>

Group relations control the model publication approval workflow. When a Requesters group has an associated Approvers group, users in the Requesters group submit a publication request, and users in the Approvers group review and approve the request before the model is published. If a user doesn't belong to a Requesters group, or if their Requesters group has no associated Approvers group, they publish process model versions without approval.

You designate a group as a Requesters or Approvers group and create the relationship between them from the Groups page. On the Groups page, the Approver groups column shows the Approvers group associated with each group.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note This task covers how to set up the requester-approver relationship between groups. For how users submit, review, and approve publication requests for a process model, see [Create a BPMN Model](https://help.salesforce.com/s/articleView?id=data.pi_visualize_create_bpmn.htm&release=264.0.0&type=5 "Build a structured Business Process Model and Notation (BPMN) model from your event log.").

1. From the Apromore Portal, go to Settings, and then select **Manage users**.
2. On the User Manager page, click **Groups**.
3. Create the groups that participate in the relationship, and add users to them.
    
    Create one group for the requesters and another group for the approvers. For the steps to create a group, see [Add a Group](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_groups_add.htm&release=264.0.0&type=5 "Simplify access management by organizing users into groups that share access to folders and files. Create internal groups directly in Apromore, or import Salesforce groups to automatically apply inherited access rights.").
4. Assign an Approvers group to a Requesters group to create the relationship.
    
    The associated Approvers group then appears in the Approver groups column for the Requesters group on the Groups page.
    
    ![The Add approvers window over the Groups page, showing a list of groups with checkboxes. Two approver groups are selected. The Cancel and Add buttons are at the bottom.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/user_manager_add_approvers.png)