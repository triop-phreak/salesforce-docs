---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fee19fc2307e6f0199af8bac971b26ca784cc8bdd7f1b03b65546370c75f8aa0
title: Managing User Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_user_management_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07cba34b6150ce717d94e4cd650cd9c171deb558ffd093d8dca5768493ea906a
description: Simplify access management by organizing users into groups that share access to folders and files. Add, view, edit, and delete groups and manage Requester-Approver relationships.
products:
  - Data 360
release: "264"
---
# Managing User Groups

Simplify access management by organizing users into groups that share access to folders and files. Add, view, edit, and delete groups and manage Requester-Approver relationships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

Users can belong to multiple groups. You can work with two types of groups: Internal and Salesforce (SSO). Create and manage internal groups directly in Apromore, or synchronize SSO groups from your Salesforce identity provider to automatically apply inherited access rights.

- **[Add a Group](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_groups_add.htm&release=264.0.0&type=5)**  
    Simplify access management by organizing users into groups that share access to folders and files. Create internal groups directly in Apromore, or import Salesforce groups to automatically apply inherited access rights.
- **[View Group Information](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_groups_view.htm&release=264.0.0&type=5)**  
    Review your internal and Salesforce groups to check the number of assigned users and manage internal group membership.
- **[Edit a Group](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_groups_edit.htm&release=264.0.0&type=5)**  
    Rename an internal group or add and remove its members to keep group-based access to folders and files up to date as your team changes. You can edit internal groups, but Salesforce SSO groups are read-only.
- **[Manage Requester-Approver Relationships](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_groups_requester_approver.htm&release=264.0.0&type=5)**  
    Set up a relationship between a Requesters group and an Approvers group to control the model publication approval workflow in Apromore. Users in a Requesters group submit publication requests, and users in the associated Approvers group review and approve them.
- **[Delete a Group](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_groups_delete.htm&release=264.0.0&type=5)**  
    Delete an internal or imported Salesforce group that you no longer need. Deleting a group removes the group itself, but it doesn't automatically revoke a member's inherited access to shared assets. Members lose access only if they don't belong to another group that has the same access rights.