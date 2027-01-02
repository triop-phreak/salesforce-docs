---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d2ab84193f56d325896a6ef32487b54ac47b113236ab4f4ad226f4d7add62c2
title: Grant Instance Permissions to Control Center Users
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/control_center/b2c_cc_specify_instance_permissions.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c_cc_specify_instance_permissions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 149bd7d83fb2254d13eec8f3e7ee504a74eaf370dfdb1f93e4b9683af314a072
products:
  - B2C Commerce
---
# Grant Instance Permissions to Control Center Users

If you have the Control Center Administrator role, or if you have Grant Permissions, give other individual users permissions to your instances. If your organization has a few users, specify permissions individually. If your organization has many users, use roles. Optionally, combine both configuration techniques. This topic applies to B2C Commerce.

**note:** You can't change your own permissions in Control Center. A user with the correct permissions can update your Control Center permissions for you.

1. Log in to Control Center.
2. (Control Center Administrators) Click **Users**. If you're not a Control Center Administrator, go to an instance and click the **Users** tab. Search for and select a user or add a user.
3. On the **Instances** tab, click **Add Instances**. Optionally, assign the user to a role by clicking the **Roles** tab. The Select Instances slider opens, and shows a list of all realms in your organization. Expand a realm to see the instances.
4. Select one or more instances in one or more realms, and click **Add** to add each to the list.
5. Specify permissions for the instances. The permissions available for assignment depend on the instance type (PIG, SIG, or ODS). If you are a Control Center Administrator, you don't need to grant the instance permissions to yourself.
   - Reset (available only for SIG instances) — Users can initialize an instance with this permission.
   - Start/Stop — User can stop, start, and restart an instance.
   - View Statistics (available only for ODS instances) — Users can view usage statistics for an instance.
   - Grant Permissions — Users can administratively assign other users permissions for the instance. Users can only grant permissions that they already have.
