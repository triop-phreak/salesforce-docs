---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71253b5e88269f885c54a8f51c304f4c1dc1989f87da75f18ff9015c5d2b18e5
title: Considerations for Deactivating Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_deactivate_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_deactivate_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8d425f4e8388d327a31d294615e3e90024980ae41104cf3fe4db0170c6a1209
description: Note these considerations when deactivating users.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Considerations for Deactivating Users

Note these considerations when deactivating users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

## Situations preventing deactivation

Some situations can prevent you from deactivating a user. In these cases, you must freeze the user’s account first to prevent logins while you reassign ownership, memberships, and so on, as needed. Then you can deactivate later.

You can’t deactivate certain user types, such as the Automated Process user or integration users.

## User licenses and billing

A deactivated user doesn’t count against your organization’s available user licenses. However, deactivating a user doesn’t reduce the number of licenses for which your organization is billed. To change your billing, you must change your organization’s license count.

## Users in custom hierarchy fields

You can’t deactivate a user that’s selected in a custom hierarchy field even if you delete the field. To deactivate a user in a custom hierarchy field, delete and permanently erase the field first.

## Process Builder

Processes can't update records that are owned by inactive users. When you deactivate a user, also transfer that user's records to an active user to avoid failed processes.

## Workflow email alert recipients

You can’t deactivate a user that’s assigned as the sole recipient of a workflow email alert.

## Customer Portal Administrator users

You can't deactivate a user that’s selected as a Customer Portal Administrator.

## Permission set and permission set group assignments

Inactive users can still be assigned to permission sets and permission set groups. We recommend that you remove these assignments after you deactivate users.

In general, standard permission sets related to permission set licenses can’t be added to permission set groups that are assigned to inactive users. The behavior occurs because you can’t assign the related license to inactive users. However, if the inactive users were separately assigned the permission set license before they were deactivated, you’re able to add the standard permission set to the permission set group. Standard permission sets related to user licenses can also be added to permission set groups if all assigned users, both active and inactive, have the required license. To avoid this behavior, we recommend that you remove users from permission sets and permission set groups after you deactivate them.

## Record access

Deactivated users lose access to any records that were manually shared directly with them, or implicitly shared with them as team members. Users higher in the role hierarchy relative to the deactivated users also lose access to those records. However, you can still transfer their data to other users and view their names on the Users page.

If a user was manually shared more than 10,000 account records, you can experience performance issues when you deactivate the user. We recommend that you first delete these manual account shares using the Bulk API before deactivating the user.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note If your organization has asynchronous deletion of obsolete shares enabled, removal of manual and team shares is run during off-peak hours between 6 PM and 4 AM based on your organization’s default time zone.

Deactivated users lose access to shared records immediately. Users higher in the role hierarchy continue to have access until that access is deleted asynchronously. If that visibility is a concern, remove the record access that’s granted to the deactivated users before deactivation.

## Chatter

If you deactivate users in an organization where Chatter is enabled, they’re removed from the Following and Followers lists. If you reactivate the users, the subscription information in the Following and Followers lists is restored.

If you deactivate multiple users, subscription information isn’t restored for users that follow each other. For example, user A follows user B and user B follows user A. If you deactivate users A and B, their subscriptions to each other are deleted from Following and Followers lists. If user A and user B are then reactivated, their subscriptions to each other aren’t restored.

## Salesforce Files

Files owned by a deactivated user aren’t deleted. The deactivated user is the file owner until an admin reassigns the files to an active user. Files shared in a content library can be edited by other library members with author or delete permissions. Sharing rules remain active until an admin modifies them.

## Created By fields

Inactive users can be listed in Created By fields even when they’re no longer active in an organization. Some system operations create records and toggle preferences, acting as an arbitrary administrator user to complete the task. This user can be active or inactive.

## Records owned by deactivated users

You can create and edit accounts, opportunities, and custom object records that are owned by inactive users. For example, you can edit the Account Name field on an opportunity record that’s owned by an inactive user. This feature requires administrator setup.

It's possible to deactivate a user before reassigning the records that the user owns. However, if the user owns more than 10,000 records for a given object, we recommend that you transfer ownership of these records before deactivating the user to avoid performance issues when the system updates access.

## Enterprise Territory Management

Deactivated users are no longer assigned to territories and are removed from the territories they were assigned to.

## Account and Opportunity Teams

Deactivated users are removed from the default opportunity and account teams of other users. The deactivated users’ default opportunity and account teams aren’t removed.

When a user on an account team or opportunity team who has Read/Write access (Account Access, Contact Access, Opportunity Access, and Case Access) is deactivated and then reactivated, access defaults to Read Only.

## Opportunity Teams

If you deactivate users in an org where opportunity splits are enabled, they aren’t removed from any opportunity teams where they’re assigned a split percentage. To remove a user from an opportunity team, first reassign the split percentage.

When an opportunity owner who has opportunity team Read/Write access is deactivated and then reactivated, and the organization wide default (OWD) access on the opportunity object is Private (None), the team member access level remains Private (None) for closed opportunities. For open opportunities, the team member access level of Read/Write is restored asynchronously. In each case, the reactivated user has full access to the opportunity as the record owner

## Delegated external user administrators

When a delegated external user admin deactivates a portal user, the admin can’t remove the portal user from teams that user is a member of.

## Lightning dashboards

When you deactivate a user who owns a dashboard or is the running user of a dashboard, the dashboard doesn’t return expected results. To prevent the issue [change the dashboard owner](https://help.salesforce.com/s/articleView?id=analytics.dashboards_change_owner.htm&type=5&language=en_US).

## CRM Analytics

When you deactivate a user who scheduled a dataflow, the dataflow schedule is deleted and the dataflow is unscheduled.

#### See Also

- [Delete Users](https://help.salesforce.com/s/articleView?id=platform.deactivating_users.htm&release=264.0.0&type=5 "While you can’t completely delete a user, you can deactivate a user’s account so they can’t log in to Salesforce.")
- [Deactivate Users](https://help.salesforce.com/s/articleView?id=platform.how_to_deactivate_users.htm&release=264.0.0&type=5 "To deactivate a user’s account so they can no longer log into Salesforce, complete these steps.")
- [Considerations for Deactivating Users](https://help.salesforce.com/s/articleView?id=platform.users_deactivate_considerations.htm&release=264.0.0&type=5 "Note these considerations when deactivating users.")