---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6123d70f31516babda997af9c5f3cfac0a9a5c6016604579c5072e20ce0fdc94
title: Add Vlocity Package Licenses to a Group of Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_add_vlocity_package_licenses_to_a_group_of_users_25203.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_add_vlocity_package_licenses_to_a_group_of_users_25203.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d72fb7d8c01c0f628cfabc0f126de3e85d413ff826b0319405c01792e0082bfd
description: To add licenses to users, you create a record in the Salesforce UserPackageLicense object. To remove a license from a user, you must delete the UserPackageLicense record for that user.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Add Vlocity Package Licenses to a Group of Users

To add licenses to users, you create a record in the Salesforce UserPackageLicense object. To remove a license from a user, you must delete the UserPackageLicense record for that user.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

If you are installing licenses in a production org, be sure to coordinate with Vlocity Support to ensure there is no delay in the process. Sandbox, developer, and training or trial force org installs do not need to be coordinated with Vlocity Support, because these installations come with an unlimited site license.

The following example uses Salesforce Workbench to create the records, but any data insert tool can be used.

To add licenses:

1. To locate the Vlocity Package ID: From Setup, click **Build**, then click **Installed Packages**. Click the **Manage Licenses** link next to the Vlocity Package. Copy the packageLicenseId from the URL. In the following screenshot, the package ID is `050o00000000OoK`.
    
    ![The URL includes a &packageLicenseId=050o00000000OoK parameter.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_packagedetails.png)
2. Create a .csv file containing two columns, PackageLicenseId and UserId. For each user to whom you want to assign a license, create a row and set PackageLicenseId to the Package ID of your installed package, and set UserID to the ID of the user.
3. Log into [Workbench](https://workbench.developerforce.com/login.php).
4. Choose **Data** > **Insert**.
5. From the **Object Type** field, select **UserPackageLicense** and check **From File**
6. Click **Choose File** and browse to the .csv file that you created in step 2.
7. Make sure the fields in your file match the corresponding object fields, then click the **Map Fields** button.
    
    ![In both the Field and CSV Field columns, PackageLicenseId is in the first row and UserId is in the second row.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/workbench_insert_builkqueryresult.png)
8. To insert the records, click the **Confirm Insert** button.