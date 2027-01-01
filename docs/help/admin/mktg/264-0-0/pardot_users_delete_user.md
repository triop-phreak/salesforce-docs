---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5631d2ff978224cfb25c6f3180719d7fed443cf4107ab2e41d739027038a135b
title: Delete a User in Account Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_users_delete_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_users_delete_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f37fdb257b6e5e2b7712f9b1dc667f4a24f831cb1cf9bc94d835e66e8ca411ff
description: If you don’t use Salesforce User Sync to manage users, you can disable Salesforce single sign-on and delete a user in Account Engagement. Deleting a user archives them in the recycle bin.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Delete a User in Account Engagement

If you don’t use Salesforce User Sync to manage users, you can disable Salesforce single sign-on and delete a user in Account Engagement. Deleting a user archives them in the recycle bin.

Before you delete a user, review their user record to see their prospect assignment and where they’re used in automations. Here are a few things to do before you delete a user.

- In Account Engagement Settings, reassign product and service notifications that go to the user.
- Edit automation rules and completion actions that include the user.
- Reassign prospects assigned to the user.

1. Open the Users page. Select **Admin** (**Account Engagement Settings** in the Lightning app), and then **User Management** | **Users**.
2. Open the user record that you want to work with.
3. Click the actions dropdown list and select **Delete**.

#### See Also

- [Reassign Prospects in Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_users_delete_reassign_prospects.htm&release=264.0.0&type=5 "You can change lead assignments in Salesforce. If needed, you can also reassign prospects from a user’s record in Account Engagement.")
- [Edit Product and Service Notifications](https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_product_and_service_notifications.htm&release=264.0.0&type=5 "You can choose who to send different product and service notifications from the Product and Service Notifications table in your business unit settings.")