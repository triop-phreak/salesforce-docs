---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04aa0ab958690486b65105c9873cb0fe8b1a9372fc0e03033be19e892838afa9
title: Add a Limited Access User to Your Dev Hub Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-setup/sfdx-setup-add-free-license-users.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-setup-add-free-license-users.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7003e9ce5f98d50c5e2f9fc86f5bd3079fd13cbc812d30a885b882070904031d
products:
  - Salesforce Platform
---

# Add a Limited Access User to Your Dev Hub Org

If your users only require access to the Dev Hub, the Salesforce Limited Access - Free license is a good approach. The Salesforce Limited Access - Free license is available by request. After this license is provisioned add a user with this license and the Limited Access user profile, and then create and assign them a permission set to the required Dev Hub objects.

The Salesforce Limited Access - Free is designed for users whose role is to build customizations or applications. This license provides access to the Dev Hub, development tools, and environments. In the production org, this license restricts access to standard and custom objects.

1.  Create a user in your Dev Hub org.


    1.  In Setup, enter `Users` in the Quick Find box, then select **Users**.

    2.  Click **New User**.

    3.  Fill out the form.

    4.  Select **Salesforce Limited Access - Free** for User License, and then **Limited Access User** for Profile.

    5.  After filling out the remaining information, click **Save**.

2.  Create a permission set that provides your developer users with access to the required Dev Hub objects. For details, see [Create and Assign a Permission Set for Developer Users](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_setup_permission_set.htm) or [Assign Second-Generation Managed Packaging User Permissions](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_pkg_user_permission.htm).
