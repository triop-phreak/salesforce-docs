---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd4a712c5af3624d5ecb996c06551e17b6b59e914420c779c61316713a4e2f47
title: Enable Visual Merchandising for a User Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_enable_visual_merchandising_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_enable_visual_merchandising_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ce4f906e95c6d79f5b00a3febd86a23f24fa3ff6f6dfa822e12e32a8eac1c2a
description: To enable B2C Commerce Visual Merchandising for users in your company, add Visual Merchandising and Global Custom Preferences to the appropriate roles. After you enable it, select Merchant Tools to see Visual Merchandising in the left navigation panel under Products and Categories.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Enable Visual Merchandising for a User Profile

To enable B2C Commerce Visual Merchandising for users in your company, add Visual Merchandising and Global Custom Preferences to the appropriate roles. After you enable it, select Merchant Tools to see Visual Merchandising in the left navigation panel under Products and Categories.

This procedure assumes that your administrator created one or more merchandiser roles for your company.

1. In Business Manager, click **App Launcher** and select **Administration**.
2. Expand Organization, and select **Roles & Permissions**.
3. Select the applicable role to view the permissions tabs, and then go to **Business Manager Modules**.
    
    The Select Context window opens.
4. Select which sites get access to Visual Merchandising, and then click **Apply**.
5. Find **Visual Merchandising**, and select **Write** permissions.
6. Click **Save** or **Update** to save your changes.
7. At the top of the modules list, click **Select Context**.
8. Select **Organization** and click **Apply**.
9. Find **Global Custom Preferences**, and select **Read** and **Write** permissions.
    
    Global Custom Preferences allow merchandisers to configure boostable attributes, which are added to the Rule Attributes list in Visual Merchandising Preferences. Use these attributes to create boost and bury rules.
10. Repeat these steps for each role.