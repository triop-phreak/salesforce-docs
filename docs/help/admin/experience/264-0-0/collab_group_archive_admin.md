---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 222483c82c6554d5d879e1e7de0c98e9e4f556a2de794311bb53bbf024935898
title: Chatter Group Archiving
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_group_archive_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_group_archive_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 730bd2d0cae7fbbaf794338334d7eae27749600223b9e0516bd74ee104dc8815
description: If a group has no new feed posts or comments for 90 consecutive days, the group is archived automatically. When group archiving is enabled, feed activity in groups is automatically reviewed weekly.
products:
  - Experiences
release: "264"
---
# Chatter Group Archiving

If a group has no new feed posts or comments for 90 consecutive days, the group is archived automatically. When group archiving is enabled, feed activity in groups is automatically reviewed weekly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Mentioning a group doesn’t count as feed activity and doesn’t delay group archiving. Archived groups count toward your org’s group limits (30,000) but not toward a user’s group membership limits (300).

There are more group archiving settings on the group settings page, where group owners and managers can archive or activate the group and edit automatic archiving settings. To change archiving settings for multiple groups at the same time, use the Salesforce API.

If your organization doesn’t want to use group archiving, turn off this feature in Setup. Enter Chatter in the Quick Find box, select **Chatter Settings**, and deselect **Allow Group Archiving** in the Groups section.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note You can take steps to allow group owners and managers to archive, activate, or turn off automatic archiving in the Salesforce mobile app and Lightning Experience. Customize the group layout and add the necessary fields.

#### See Also

- [Group Layouts](https://help.salesforce.com/s/articleView?id=experience.collab_admin_group_layouts.htm&release=264.0.0&type=5 "The group layout lets you customize which fields, buttons, actions, and lists appear in Chatter groups. Changes to the group layout affect all groups in your organization, but they appear only on the group pages in the Salesforce mobile app. Changes to the group publisher appear in both the full Salesforce site and the Salesforce mobile app.")