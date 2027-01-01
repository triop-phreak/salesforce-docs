---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 539afdeb3dc96ad94e5361ade52dae197932203e3e3e6b4099120b9c073395d0
title: Configure User Permissions for an External Salesforce Org Connection in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_setting_user_permissions_to_connect_external_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_setting_user_permissions_to_connect_external_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b3e156937d0dc0fb562b6c6f6e6f648cfb419702dc6269a3a4bd8c6ec63e272
description: For non-admin users to connect an external Salesforce org to Data 360, they must have the required user permissions assigned by the main Data 360 account.
products:
  - Data 360
release: "264"
---
# Configure User Permissions for an External Salesforce Org Connection in Data 360

For non-admin users to connect an external Salesforce org to Data 360, they must have the required user permissions assigned by the main Data 360 account.

1. To connect to Data 360, log in as an admin to the external Salesforce org that you want to connect to Data 360.
2. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permissions Sets**.
3. To create a permission set, click **New**.
4. For Label, enter a name for the permission set.
    
    For example, ManageDataCloudConnections.
5. Make sure Session Activation Required is unchecked for the permission and click **Save**.
    
    To disable session activation on an existing permission set, select the permission set and click edit properties.
6. Assign the following System and User Permissions.
    
    A user must have these system permissions:
    
    - API Enabled
    - Connect Org to Data 360
    - Customize Application
    - Manage Custom Permissions
    - View Roles and Role Hierarchy
    - View Setup and Configuration
    
    A user must have these user permissions:
    
    - Assign Permission Sets
    - Manage Profiles and Permission Sets
7. For each permission, click **Edit**, and then click **Enable**.
8. Click **Save**.
9. In the Permission Changes Confirmation dialog, click **Save**.
10. Click **Manage Assignments**.
11. Click **Add Assignments** and assign this permission set to the user who’s connecting your external CRM org to Data 360.
12. To finish, click **Assign**.

The user now has the appropriate access to connect the external Salesforce org to Data 360.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note The permissions in this topic apply to standard external Salesforce org connections. For Data Cloud One companion connections, see [Set Up a Data Cloud One Companion Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connection_setup.htm&type=5&language=en_US).