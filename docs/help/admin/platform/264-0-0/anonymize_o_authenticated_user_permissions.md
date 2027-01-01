---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f3e4483e638321682010a912abc21d7e4242cdc0e87ca811a794a733632bdf6
title: Salesforce Authenticated User Permission Requirements for Anonymize
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/anonymize_o_authenticated_user_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.anonymize_o_authenticated_user_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cfedf1e834aee2d38e6cc88d4cba8042ae158c8e0e70493263d8faa54b72112
description: In a Salesforce data environment, the Anonymize application uses an authenticated user to access a particular sandbox and execute its various processing tasks. In order for an authenticated user to successfully execute these tasks, assign the required Salesforce processing permissions to the authenticated user used by the Anonymize application.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Salesforce Authenticated User Permission Requirements for Anonymize

In a Salesforce data environment, the Anonymize application uses an authenticated user to access a particular sandbox and execute its various processing tasks. In order for an authenticated user to successfully execute these tasks, assign the required Salesforce processing permissions to the authenticated user used by the Anonymize application.

## Salesforce Permissions to Assign

   
| Permission / Setting Name | Permission Type | Reason / Use Case | Documentation |
| --- | --- | --- | --- |
| API Enabled | System Permissions | Allows the Anonymize application to authenticate/access Salesforce data. | Go to Salesforce Product Help and open a chat with Agentforce |
| Author Apex permission | System Permissions | Allows the Anonymize application to disable/enable automations (normally part of the System Administrator profile). | [Author Apex](https://help.salesforce.com/s/articleView?id=000386957&type=1&language=en_US) |
| Bulk API Hard Delete | Administrative Permission/System Permissions | Allows the Anonymize application to permanently delete records from their Salesforce organization/sandbox without needing to manually clear the records from the Recycle Bin. | [Activation of Bulk API Hard Delete on System Administrator Profile](https://help.salesforce.com/s/articleView?id=000385694&type=1&language=en_US) |
| Delete from Field History | System Permissions | Allows the Anonymize application to update field history data (tracked data changes of specified fields of an object that are kept for a default period). | [Enable delete of Field History and Field History Archive](https://help.salesforce.com/s/articleView?id=000384498&type=1&language=en_US) |
| Delete from Field History Archive | System Permissions | Allows the Anonymize application to update archived field history data (tracked data changes of specified fields of an object that are kept for longer than the default period). | [Enable delete of Field History and Field History Archive](https://help.salesforce.com/s/articleView?id=000384498&type=1&language=en_US) |
| Enable Email Drafts | A setting, not a permission | Supports Anonymize. You must enable this setting if your service/sales reps use cases (case = a customer question, feedback, or issue). | [Enable Email Drafts](https://help.salesforce.com/s/articleView?id%20=sf.admin_userperms.htm&type%20=5&language=en_US) |
| Modify All Data | System Permissions | Enabling Modify All Data automatically enables a number of other permissions. | [Modify All Data permission](https://help.salesforce.com/s/articleView?id=000384401&type=1&language=en_US) |
| Set Audit Fields upon Record Creation | System Permissions | Allows the Anonymize application to manage audit fields during record creation and populate the original created date of record. | [Enable the Create Audit Fields Permission in Salesforce](https://help.salesforce.com/s/articleView?id=000386699&type=1&language=en_US) |
| Update Email Messages | A set of User Permissions | Allows the Anonymize application to update email information | [Assign Permissions for the Update Email or Phone Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_assign_permissions_to_update_email_or_phone.htm&type=5&language=en_US) |
| Update Records with Inactive Owners | System Permissions | Allows the Anonymize application to restore records with inactive owners. | [Enable the Create Audit Fields Permission in Salesforce](https://help.salesforce.com/s/articleView?id=000386699&type=1&language=en_US) |
| View and Edit Converted Leads | App Permissions | Allows the Anonymize application to update converted leads. | [View and Edit Converted Leads](https://help.salesforce.com/s/articleView?id=sales.leads_view_edit_converted.htm&type=5&language=en_US) |
| View Setup and Configuration | System Permissions | Allows the Anonymize application to identify Salesforce sandbox types (Full, Partial, Dev Pro, Dev). | [View Setup and Configuration](https://help.salesforce.com/s/articleView?id=platform.admin_userperms.htm&type=5&language=en_US) |

## Additional Requirements

- The user who has been authenticated is given all the Permission Set Licenses (PSLs) and Installed Managed Package Licenses (IMPLs) of the Salesforce org. This allows the Anonymize application to access the special objects that are provided by specific added features and managed packages for processing purposes.
- The option Session Activation Required is disabled in the Salesforce Permission Set that is assigned to the authenticated user.
- The authenticated user's assigned Salesforce Profile permits the user to make changes (create, edit, delete) to all relevant and necessary objects.
- All Anonymize application IP addresses are permitted access to the customer's Salesforce orgs.

## Additional Information about User Profile Permissions

For information about using the Salesforce Integration User License (API Only) as your authenticated user, see the _Salesforce Integration User License (API Only)_ documentation.

For information about user profile permissions in Salesforce, see the _[User Permissions](https://help.salesforce.com/s/articleView?id=platform.admin_userperms.htm&type=5&language=en_US)_ documentation.