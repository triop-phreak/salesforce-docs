---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 336cae13fa53e63c1ce10994a12c9fc8066513890fd9ff7e009a349b5db8cd71
title: Add a System Administrator or Standard User to Your Dev Hub Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-setup/sfdx-setup-add-users-standard.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-setup-add-users-standard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 253d1be75049307b848627e64d65aaa6be06a56dfbefc1f8272c62cd6b883219
products:
  - Salesforce Platform
---

# Add a System Administrator or Standard User to Your Dev Hub Org

Add system administrator users only if their work requires that level of authority. Otherwise, add standard users and create a permission set with the required Salesforce DX permissions.

1.  Create a user in your Dev Hub org, if necessary.


    1.  In Setup, enter `Users` in the Quick Find box, then select **Users**.

    2.  Click **New User**.

    3.  Fill out the form, and assign the System Administrator or Standard User profile.

    4.  Click **Save**.

    If you’re adding a System Administrator user, you can stop here.

2.  If you’re adding a Standard User, create a permission set for Salesforce DX users if you don’t have one.


    1.  From Setup, enter `Permission Sets` in the Quick Find box, then select **Permission Sets**.

    2.  Click **New**.

    3.  Enter a label, API name, and description. The API name is a unique name used by the API and managed packages.

    4.  Select a user license option. If you plan to assign this permission set to multiple users with different licenses, select **None**.

    5.  Click **Save**. The permission set overview page appears. From here, you can navigate to the permissions you want to add or change for Salesforce DX. For the required permissions, see [Create and Assign a Permission Set to Developer Users](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-setup-permission-set.md).

3.  Apply the Salesforce DX permission set to the Standard User.


    1.  From Setup, enter `Permission Sets` in the Quick Find box, then select **Permission Sets**.

    2.  Select the Salesforce DX permission set.

    3.  In the permission set toolbar, click **Manage Assignments**.

    4.  Click **Add Assignments**.

    5.  Select the user to assign the permission set to.

    6.  Click **Assign**.

    7.  Click **Done**.

You can limit a user’s access by modifying the permissions.
