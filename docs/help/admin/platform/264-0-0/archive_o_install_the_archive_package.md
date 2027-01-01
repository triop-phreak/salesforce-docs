---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36c63a2db0fb1de33b0857f130b8c1ecb4e35ab40787607a551b2533d897a9a0
title: Install the Archive Managed Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_o_install_the_archive_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_o_install_the_archive_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7d08506c641edfa1c679cc194786d3a6a7ab550c64ed98aa747f6e6cdf5f6f3
description: Install and, if necessary, uninstall the Archive managed package.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Install the Archive Managed Package

Install and, if necessary, uninstall the Archive managed package.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note This content relates to Archive. For Salesforce Archive, see [Store Data Externally with Salesforce Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_overview.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Libraries in Salesforce must be enabled.

The user must have the Salesforce admin profile assigned.

Archive User Types

- Admin Users—Primary users of Archive. An Admin can access all records and objects in Salesforce. If the Admin selects an object that the Authenticated User doesn't have permission to view, the policies don't execute.
- Authenticated User—User who logs into your Salesforce environment. This user is separate from the users who interact with Archive.
- End Users—Salesforce users who aren't admins. Admins grant end users access to records. When granted access to specific records, end users can archive them.

To install the Archive package:

1. Select one of these installation options.
    
    - **Install for Admins Only**
    - **Install for All Users**
    - **Install for Specific Profiles**
    
    This configuration decides who manages and creates Archive policies.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_tip.png)
    
    Tip We recommend **Install for Admins Only**. Selecting **Install for All Users** or **Install for Specific Profiles** immediately assigns all Archive package custom permissions to the selected profiles.
    
    Permission sets don't override these profile-based permissions.
2. Click **Install**.
    
    The Welcome to Archive! page opens.
3. In the Region dropdown list, select your region.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_warning.png)
    
    Warning After you select a region, you can't change it.
    
    You can configure a region later, but you can't use Archive until the region has been set.
4. The installation can take several minutes.
5. Click **Get Started** and follow the onscreen steps.
    
    When you complete the process successfully, the confirmation screen is displayed.

To verify that the package has been installed correctly, see [Verify Archive Package Installation and Functionality](https://help.salesforce.com/s/articleView?id=platform.archive_o_verify_archive_install_and_functionality.htm&release=264.0.0&type=5 "Designate an active admin with the permission sets to run policies in the Archive managed package.").

For more information, see [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1&language=en_US).

## Uninstall the Archive Package

Remove the Archive package and revoke associated permissions completely.

1. Go to Setup.
2. Enter Installed Packages in the Quick Find box to locate the list of packages.
3. From the Installed Packages page, locate Own Archive in the list.
4. Click **Uninstall** next to the package name.
5. Follow the prompts to confirm and complete the uninstallation process.
6. Revoke the OAuth Token.
    
    For more information, see [Revoking OAuth Tokens](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-revoking-tokens.html).