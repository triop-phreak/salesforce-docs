---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a0cc6be32c7eabf97a70e8d6d817b66e213abf567795882a5078a8626308fc9
title: Unlisted Group Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_group_unlisted_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_group_unlisted_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 514067f90b5274782359886e71f607db6e3db68ae8a0e0d618670a6db70f87f8
description: Before you decide to enable unlisted groups in your organization, consider these limitations.
products:
  - Experiences
release: "264"
---
# Unlisted Group Limitations

Before you decide to enable unlisted groups in your organization, consider these limitations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

## For Administrators

- Without membership in an unlisted group, only users with the Manage Unlisted Groups permission can access or modify an unlisted group and its files and feed content.
- Users with the Modify All Data permission can’t delete feed content from unlisted groups, unless they are also group members.
- Users with the Data Export permission can export all Chatter data and view the exported posts and comments from any group. They can perform these actions regardless of whether they have the Manage Unlisted Groups permission.
- You can’t grant the Manage Unlisted Groups permission to users with these profiles: Chatter External, High Volume Portal, or High Volume Customer Portal.
- Unlisted groups count toward a user’s group limit. Even so, unlisted groups don’t appear in the Groups list on a user’s profile unless the person who’s viewing the list is a member or has permission to manage unlisted groups. When unlisted groups are hidden, the count that appears next to the Groups list can be inaccurate, depending on the permissions of the person viewing the list.

## For Developers

Apex code runs in system mode, which means that the permissions of the current user aren’t taken into account. This limitation has implications for pages that are written in Apex.

- Visualforce pages that display groups can expose unlisted groups to users who aren’t members.
- Because system mode disregards the user’s permissions, all users who are accessing a Visualforce page that’s showing an unlisted group can act as an owner of that group.
- AppExchange apps that are written in Apex and that access all groups expose unlisted groups to users who aren’t members.

To limit and manage access to the unlisted groups in your organization:

- In all Apex code, explicitly filter out unlisted groups from SOQL queries.
- Use permission sets, profile-level permissions, and sharing checks in your code to further limit unlisted group access.
- To monitor and manage the creation of unlisted groups, use Apex triggers on the CollaborationGroup object. In Setup, enter Group Triggers in the Quick Find box, then select **Group Triggers** to add triggers.

#### See Also

- [Enable Unlisted Chatter Groups](https://help.salesforce.com/s/articleView?id=experience.collab_unlisted_groups_enabling_for_org.htm&release=264.0.0&type=5 "Enable unlisted groups for your organization to help users collaborate more privately in Chatter.")