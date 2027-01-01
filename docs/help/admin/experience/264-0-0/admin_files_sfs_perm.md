---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c8b050d865e7d6b146b8f8b5ff04e1c87b5da76dccba2957e75480f2be7501a
title: Prevent Users from Attaching Salesforce Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/admin_files_sfs_perm.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.admin_files_sfs_perm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb4fbe307a59341e6680cc5652baa0547893f69172fd2ea225c29ee983b1b14b
description: Use permission sets to prevent users from attaching Salesforce Files to posts, records, and other objects.
products:
  - Experiences
release: "264"
---
# Prevent Users from Attaching Salesforce Files

Use permission sets to prevent users from attaching Salesforce Files to posts, records, and other objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Permission sets available in: <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

1. From Setup, enter User Profiles in the Quick Find box, and select **Profiles**.
2. Click **Edit** next to the user profile you want to change.
3. In the Administrative Permissions section, enable or disable the **Select Files from Salesforce** checkbox, and click **Save**.

Another option is to apply the permission in a permission set. Users who have this permission disabled are still able to upload files from their local drive. To apply the permission in a permission set, from Setup enter Permission Sets in the QuickFind box, then select **Permission Sets**. Edit the permission set and apply the Select Files from Salesforce permission.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note The Enable Chatter permission on a user's profile can affect how files are uploaded. If your custom component doesn't use lightning-file-upload or lightning:fileUpload, users can still upload files even if Enable Chatter is turned off. You need to add your own rules to block file uploads if you don't want users to upload files.

If your custom component uses lightning-file-upload or lightning:fileUpload, users cannot upload files if Enable Chatter is turned off. You should make sure the Enable Chatter permission is set correctly to control who can upload files.