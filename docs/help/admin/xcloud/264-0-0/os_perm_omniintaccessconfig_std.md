---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a2052a7c67bf67b14c9f2d5d1196d4250b9a9cd091d762bbaa1b5bb0c062ce0
title: Create a Permission Set for the Enhanced Runtime Performance Omnistudio Setting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_perm_omniintaccessconfig_std.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_perm_omniintaccessconfig_std.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d99a2e5b0f3c28d36b11a752a3cf30618a476f15dd1ffea2ea54d57379b1438
description: If you've enabled Enhanced Runtime Performance in Omnistudio settings, create a permission set to let standard users access Omnistudio components based on their permissions.
products:
  - Omnistudio
release: "264"
---
# Create a Permission Set for the Enhanced Runtime Performance Omnistudio Setting

If you've enabled Enhanced Runtime Performance in Omnistudio settings, create a permission set to let standard users access Omnistudio components based on their permissions.

Before You Begin

- Make sure that you've enabled the Enhanced Runtime Performance Omnistudio Setting.
- Confirm you have the Omnistudio permission set license. Go to Setup > Permission Sets and look for **Omnistudio Admin** in the list of permission sets.

In addition to the other permission sets you create to assign users with the required permissions, you must create a separate permission set to provide standard users with the Omni Interaction Access Configurations object required to access Omnistudio components correctly. Admin users don't require this.

1. From Setup, enter Perm in the Quick Find box, then select **Permission Sets**.
2. Click **New**.
3. Enter any **Label**, such as Omnistudio Additional Permissions. By default, the **API Name** is the same.
4. Leave the **License** dropdown as is and don't make a selection.
5. Click **Save**.
6. Click **Object Settings**, then click **Omni Interaction Access Configurations**.
7. Click **Edit** and in the **Enabled** checkbox, select the required fields as per your users' access requirements. If you're creating this permission set for a read-only user, select **Read**, **View All Records**, and **View All Fields**.
8. Save your permission set.

Assign this permission set to required users.