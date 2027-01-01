---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a0e961cb591cbb889eaf5b461eb233d9a7c4b0d661fb20814a4df6d3b6cf53c
title: Salesforce Authenticated User Permission Requirements for Backup & Recover
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_auth_user_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_auth_user_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd04e9cde636a7ce570598907c12756d8039180c0db1e1bf5f9f8118f510cbba
description: The Authenticated User connects your Backup & Recover application to a client's Salesforce org. Having a dedicated integration user enhances security, improves audit trails, and avoids API concurrency collisions.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Salesforce Authenticated User Permission Requirements for Backup & Recover

The Authenticated User connects your Backup & Recover application to a client's Salesforce org. Having a dedicated integration user enhances security, improves audit trails, and avoids API concurrency collisions.

We leverage the Salesforce API. As a best practice, we recommend having a dedicated user as the Authenticated User. Define user permissions via profiles or permission sets. For large data volumes, assign dedicated Authenticated Users for Backup and Archive products.

## Basic Permissions

The Authenticated User must have the following permissions:

- Read and Update access to all record types in your org. (Currently the Permission Report verifies field level permissions, but does not check for the record types you may need). For successful Restore operations and also for un-archiving records if you use the Archive tool.
- Read and Edit access to all Standard and Custom objects, fields, and record types. This can be configured from the Field Level Security page. As part of the implementation of Recover, you will be guided to create an additional permission set for setting Field Level Security. See [Field Permissions](https://help.salesforce.com/articleView?id=users_profiles_field_perms.htm&language=en_US).

## Additional Permissions

The Authenticated User must also have the required permissions as follows:

- A license for all of the managed packages (for example: nCino) and feature licenses you use in your org. You must ensure that all the necessary Permission Set Licenses (PSL) and Installed Managed Package Licenses (IMPLs) are attributed to the Authenticated User. As a guide, use the Company Information screen to find which features licenses are available and have an assignment number > 1 (indicating that it is actually in use). See [Available Feature Licenses](https://help.salesforce.com/articleView?id=users_feature_licenses_available.htm&language=en_US)
- The Modify All Data permission check box is enabled in the user profile, and all of its dependent default permissions are enabled. See [Modify All Data Permission in Salesforce](https://help.salesforce.com/articleView?id=000384401&type=1&language=en_US).
- Ensure that the IP addresses for our application are permitted to access the Salesforce Org.
- Customers may need to add the IP addresses, as login IP addresses, at the user profile level.
- We recommend using the “System Administrator” profile, or cloning the "System Administrator" profile to a new profile for this Authenticated User, and then ensuring that the user has all of the required permissions, as listed in this article.
    - The Authenticated User requires Read and Update access to all Record Types in the org. The Permission Report verifies field-level permissions, but does not check for the Record Types that might be required.
    - Some organizations require that integration users must use a specific profile. In such a case, ensure that the user is granted all the permissions that an Admin would have. Enable the permission "API Only User", which is enabled via the authenticated user's custom profile, or permission set.
    - When setting up Permission Sets for this user, make sure that “Session Activation Required” is not set to True, as this is not supported.
    - As part of the implementation of Recover, creating an additional permission set for setting Field-Level Security is required.

## Further Permissions to Consider for Backup & Recover

- If security policies permit it, enable the permission “Password Never Expires” for this user.
- Enable the “Manage Encryption Key” check box in their profile to back up the TenantSecret object.
- Enable "Edit Read Only Fields" (e.g. to insert a value into Case.ClosedDate during a Restore operation)
- Enable "Manage All Private Reports and Dashboards"
- Enable "Manage Experiences"
- Enable "View All Custom Settings"
- Enable "View All Lookup Record Names"
- Enable "View Encrypted Data"
- Possibly an additional permission might be required, to avoid a problem caused by the Salesforce Summer ’21 update. In order to avoid problems due to this known Salesforce issue, also add the "Access Conversation Entries" under Administrative Permission in the profile/permission set. This issue could apparently cause an error message even for customers who don't use the functionality. This bug was apparently fixed in Summer ’21 Patch 13, so you could choose to skip this permission if you are not using that functionality.
- To backup Einstein, an Einstein Analytics Plus Admin is necessary to be assigned to the Authenticated user.
- Enable the “Manage Prompts” permission to prevent issues backing up Prompt Versions, if they are in use in your org.
- The user will also need access to the target object where the prompt is pointing to or the backup of that prompt record will potentially fail. For example the object referenced in the ‘TargetPageKey1’ field on any prompt version record.
- Enable the “Manage Flows” permission to prevent issues with backup which were introduced with the Salesforce Winter ’23 release.
- We recommend enabling the permission "API Only User" for the Authenticated User. This can be enabled via the authenticated user's custom profile or permission set.
- You can use MFA to login for this user, if needed.
- When connecting a backup service from to Salesforce (to start the backups), you will need to login to Salesforce for this user. Therefore the Master Administrator and other Admins will need to know the login credentials for that Backup & Recover Authenticated User. This login will generate the OAuth access token that Backup & Recover will store and use for access to that Salesforce Org.
    
    This initial login will require the credentials to be entered from the user's desktop, so if IP address restrictions are in place, make sure that the desktop used for the initial login is recognized as the Backup & Recover Authenticated User. This will also be the case whenever you need to re-authenticate with Salesforce.
- If you are using Backup & Recover with a Veeva org, the Authenticated User must have Veeva administrator permissions (no separate license as such).
- To enable backing up and restoring Knowledge Articles, the following permission must be enabled:
    - Lightning Knowledge must be enabled in your org to enable backup of Knowledge Articles.
    - A user must have the View Articles permission enabled.
    - Salesforce Knowledge users, unlike customer and partner users, must also be granted the Knowledge User feature license.
- The new Salesforce Integration User license is currently not supported. Our current testing indicates the scope of this license type is not enough to provide comprehensive access for backup and restore operations.

## Required Permissions Table (Backup and Restore)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69790e198">Permission / Settings Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69790e201">Permission Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69790e204">Reason / Use Case</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69790e207">Documentation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission / Settings Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e198 ">Access Conversation Entries</td>

            <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e201 ">Administrative Permission in the profile/permission set</td>

            <td data-label="Reason / Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e204 ">Avoid problems with the issue described here</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e207 "><a href="https://help.salesforce.com/s/articleView?id=release-notes.rn_messaginng_conversation_entries.htm&amp;release=232&amp;type=5&amp;language=en_US" target="_blank">Access Conversation Entries</a></td>

          </tr>
          <tr class="">
            <td data-label="Permission / Settings Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e198 ">CRM Analytics Plus Admin</td>

            <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e201 ">Permission Set License</td>

            <td data-label="Reason / Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e204 ">Backup Einstein Analytics / Tableau CRM Note: Only supports the elements using
              the <a href="https://www.salesforce.com/platform/" target="_blank">force.com</a> API.</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e207 "><a href="https://help.salesforce.com/articleView?id=bi_help_setup_general.htm&amp;language=en_US" target="_blank">CRM Analytics Plus Admin</a></td>

          </tr>
          <tr class="">
            <td data-label="Permission / Settings Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e198 ">Customize Application</td>

            <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e201 ">Administrative Permission</td>

            <td data-label="Reason / Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e204 ">Avoids Cross Reference errors.</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e207 "><a href="https://help.salesforce.com/s/articleView?id=platform.fields_defining_field_validation_rules.htm&amp;language=en_US" target="_blank">Define Validation Rules</a></td>

          </tr>
          <tr class="">
            <td data-label="Permission / Settings Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e198 ">Edit Read Only Fields</td>

            <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e201 ">System Permissions</td>

            <td data-label="Reason / Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e204 ">Used to populate data on restore to fields that may normally be read
              only</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e207 "><a href="https://help.salesforce.com/articleView?id=customize_fieldaccess.htm&amp;language=en_US" target="_blank">Field Access</a></td>

          </tr>
          <tr class="">
            <td data-label="Permission / Settings Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e198 ">Manage all Private Reports and Dashboards</td>

            <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e201 ">System Permissions</td>

            <td data-label="Reason / Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e204 ">Query / restore private reports/dashboards.</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e207 "><a href="https://help.salesforce.com/articleView?id=analytics_sharing_permissions.htm&amp;language=en_US" target="_blank">User Permissions for Sharing Reports and
                Dashboards</a></td>

          </tr>
          <tr class="">
            <td data-label="Permission / Settings Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e198 ">Manage Experiences</td>

            <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e201 ">System Permissions</td>

            <td data-label="Reason / Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e204 ">Needed if using Experience Cloud (formerly Community Cloud).</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e207 "><a href="https://help.salesforce.com/articleView?id=networks_community_manager_assign.htm&amp;language=en_US" target="_blank">Assign an Experience Cloud Site
                Manager</a></td>

          </tr>
          <tr class="">
            <td data-label="Permission / Settings Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e198 ">Manage Flow</td>

            <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e201 ">System Permissions</td>

            <td data-label="Reason / Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e204 ">System Permissions</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e207 ">Not Available</td>

          </tr>
          <tr class="">
            <td data-label="Permission / Settings Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e198 ">Manage Orchestration Runs and Work Items</td>

            <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e201 ">System Permissions</td>

            <td data-label="Reason / Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e204 ">Access to Flow orchestrations since Winter '23</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e207 "><a href="https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_orchestrator_enable_object_sharing.htm&amp;release=240&amp;type=5&amp;language=en_US" target="_blank">Enable Sharing for Flow Orchestration Objects</a></td>

          </tr>
          <tr class="">
            <td data-label="Permission / Settings Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e198 ">Manage Prompts</td>

            <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e201 ">System Permissions</td>

            <td data-label="Reason / Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e204 ">
              <ul>
                <li>If using Salesforce Prompts (In App Guidance). If they are in use in your org,
                  prevent issues backup prompt versions.</li>

                <li>The user needs access to the target object where the prompt is pointing to or
                  the backup of that prompt record will potentially fail. For example the object
                  referenced in the ‘TargetPageKey1’ field on any prompt version record.</li>

              </ul>
            </td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e207 "><a href="https://help.salesforce.com/articleView?id=customhelp_lex_prompt_add.htm&amp;language=en_US" target="_blank">Create Prompts in Lightning
                Experience</a></td>

          </tr>
          <tr class="">
            <td data-label="Permission / Settings Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e198 ">Manage Users</td>

            <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e201 ">Not Available</td>

            <td data-label="Reason / Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e204 ">Must be enabled to retrieve the Profile metadata object and run Analyze Profile
              Permissions</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e207 ">Not Available</td>

          </tr>
          <tr class="">
            <td data-label="Permission / Settings Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e198 ">Modify All Data</td>

            <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e201 ">System Permissions</td>

            <td data-label="Reason / Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e204 ">Not Available</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e207 "><a href="https://help.salesforce.com/articleView?id=000384401&amp;type=1&amp;language=en_US" target="_blank">Modify All Data Permission in
                Salesforce</a></td>

          </tr>
          <tr class="">
            <td data-label="Permission / Settings Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e198 ">Query All Files</td>

            <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e201 ">App Permission</td>

            <td data-label="Reason / Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e204 ">More efficient queries and access to private files.</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e207 "><a href="https://help.salesforce.com/articleView?id=collab_files_query.htm&amp;language=en_US" target="_blank">Query All Files</a></td>

          </tr>
          <tr class="">
            <td data-label="Permission / Settings Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e198 ">Set Audit Fields upon Record Creation</td>

            <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e201 ">Enable in the user interface when setting up, and assign via System
              Permissions</td>

            <td data-label="Reason / Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e204 ">Populates original created date of record</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e207 "><a href="https://help.salesforce.com/articleView?id=000386699&amp;type=1&amp;language=en_US" target="_blank">Enable the 'Create Audit Fields'
                permission</a></td>

          </tr>
          <tr class="">
            <td data-label="Permission / Settings Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e198 ">Update Records with Inactive Owners</td>

            <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e201 ">Enable in the user interface when setting up, and assign via System
              Permissions</td>

            <td data-label="Reason / Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e204 ">Restores records with inactive owners</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e207 "><a href="https://help.salesforce.com/articleView?id=000386875&amp;type=1&amp;language=en_US" target="_blank">Update Records with Inactive Owners</a></td>

          </tr>
          <tr class="">
            <td data-label="Permission / Settings Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e198 ">View All Custom Settings</td>

            <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e201 ">System Permissions</td>

            <td data-label="Reason / Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e204 ">Needed to backup custom relationships</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e207 "><a href="https://help.salesforce.com/articleView?id=cs_grant_all_permissions.htm&amp;language=en_US" target="_blank">Grant Read Access to All Custom
                Settings</a></td>

          </tr>
          <tr class="">
            <td data-label="Permission / Settings Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e198 ">View All Lookup Record Names</td>

            <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e201 ">System Permissions</td>

            <td data-label="Reason / Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e204 ">Needed to backup lookup relationships</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e207 "><a href="https://help.salesforce.com/s/articleView?id=release-notes.rn_forcecom_general_lookup_setting.htm&amp;release=230&amp;type=5&amp;language=en_US" target="_blank">View All Lookup Record Names</a></td>

          </tr>
          <tr class="">
            <td data-label="Permission / Settings Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e198 ">View and Edit Converted Leads</td>

            <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e201 ">App Permission</td>

            <td data-label="Reason / Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e204 ">Ability to see all leads</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e207 "><a href="https://help.salesforce.com/articleView?id=leads_view_edit_converted.htm&amp;language=en_US" target="_blank">View and Edit Converted Leads</a></td>

          </tr>
          <tr class="">
            <td data-label="Permission / Settings Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e198 ">View Encrypted Data</td>

            <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e201 ">System Permissions</td>

            <td data-label="Reason / Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e204 ">Needed to backup encrypted data using classic encryption</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d69790e207 "><a href="https://help.salesforce.com/articleView?id=fields_about_encrypted_fields.htm&amp;language=en_US" target="_blank">View Encrypted Data</a></td>

          </tr>
        </tbody>
      </table>

With the release of Summer ’24, Salesforce has made it easier to review the user permissions of an org. More information can be found in the following articles:

- [Get a Summary of a User's Permissions and Access](https://help.salesforce.com/s/articleView?id=release-notes.rn_permisions_user_access.htm&release=250&type=5&language=en_US)
- [View a User's Access Summary](https://help.salesforce.com/articleView?id=users_access_summary.htm&language=en_US)