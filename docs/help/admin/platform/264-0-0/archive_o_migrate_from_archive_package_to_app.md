---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea86e963f79887d5b7c3a40d7009d0e94abfff232847473fd923f47390c48d0a
title: Migrate to the Archive App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_o_migrate_from_archive_package_to_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_o_migrate_from_archive_package_to_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cee82974085323a5290b7c58eae297778e9b78db0a7b0316e0c7040a1e6bfd53
description: Migrate your production org from the Archive managed package to the Archive App. The migration process copies your archiving policies, user permissions, and historical logs. The process takes up to 1 hour, and your Archive managed package remains fully operational during the data copy.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Migrate to the Archive App

Migrate your production org from the Archive managed package to the Archive App. The migration process copies your archiving policies, user permissions, and historical logs. The process takes up to 1 hour, and your Archive managed package remains fully operational during the data copy.

Before you begin, make sure that you meet these requirements:

- The Archive App license is active in your org.
- Your org runs Archive managed package version 24.0 or later. If you use Archive managed package 23.0 or earlier, then upgrade to the latest version.
- The Archive Admin permission set is assigned in both the Archive managed package and the Archive App to the user performing the migration and to the Integration User.
- Salesforce admins with the standard System Administrator profile can access the Archive App by default. If you use custom admin profiles, assign the Archive Admin permission set to those users.
- Document your current custom configurations (Lightning page widgets, Apex code, integrations) for reference when completing manual updates.

If you experience installation failures while upgrading the Archive managed package to version 24.0, follow the resolution steps for your current package version in [Troubleshoot Migration from the Archive Managed Package](https://help.salesforce.com/s/articleView?id=platform.archive_o_migrate_from_archive_package_to_app.htm&release=264.0.0&type=5 "Review common issues and prerequisites for migrating from the Archive managed package to the Archive App. If you encounter package upgrade errors, use the version-specific resolutions in this topic.").

Optional: Before migrating to production, test the migration workflow in a sandbox. See [Test Archive Migration in a Sandbox](https://help.salesforce.com/s/articleView?id=platform.archive_o_migrate_from_archive_package_to_app.htm&release=264.0.0&type=5 "Test the migration from the Archive managed package to the Archive App in a sandbox before you migrate your production org. Prepare the sandbox, run the migration, and verify that your policies and activities appear in the Archive App. Sandbox testing is optional.").

**User Permissions Needed**

 
| Permission | Purpose |
| --- | --- |
| Archive Admin | Assign in both the Archive managed package and the Archive App to the user performing the migration and to the Integration User. |

After your Archive App license is activated, the Archive managed package displays a persistent banner: The Archive App is available for your org. Migrate by opening Archive App from the App Launcher. To begin migration, open the Archive App from the App Launcher.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_warning.png)

Warning The 30-day grace period begins when you click **Start Migration** in production. Migration can't be reversed. To test the migration first, run it in a sandbox before you start it in production.

1. From the App Launcher in production, find and select **Archive** with the blue Archive App icon.
2. Review the information on the Migrate to the Archive App window:
    
    - Your Archive App license is active.
    - Your Archive managed package remains fully operational with no changes to your data.
    - Starting this process triggers the final data cutover to the Archive App.
    - Your managed package becomes read-only.
    
    Recommended: Review the migration requirements and the post-migration checklist before you continue.
3. Select **I understand that this action is permanent and cannot be reversed**.
4. Click **Start Migration**.
    
    The Migration in Progress window appears, and the Archive App starts copying your archiving policies, user permissions, and historical logs.
5. Wait for the data copy to complete (up to 1 hour).
    
    During the copy, your Archive managed package remains fully operational and your daily archiving tasks continue. The managed package becomes read-only only after the data copy completes.
6. When the data copy completes, review the Welcome to the Archive App window.
    
    If you closed the Archive App during the migration process, open it again to view the completion window. If the completion window doesn't appear, refresh the page.

Your migration is complete. Your Archive managed package interface is now read-only. The window shows a checklist of required manual configuration updates.

Complete the required manual configuration updates within 30 days. See [Post-Migration Configuration Checklist](https://help.salesforce.com/s/articleView?id=platform.archive_o_migrate_from_archive_package_to_app.htm&release=264.0.0&type=5 "After migrating to the Archive App, complete these required manual configuration updates within 30 days of clicking Start Migration to maintain integration functionality and user access.").

- **[Archive App Migration Overview](https://help.salesforce.com/s/articleView?id=platform.archive_o_migrate_from_archive_package_to_app.htm&release=264.0.0&type=5)**  
    Understand migration eligibility, the Archive App provisioning process, and the 30-day grace period before you migrate from the Archive managed package to the Archive App.
- **[Test Archive Migration in a Sandbox](https://help.salesforce.com/s/articleView?id=platform.archive_o_migrate_from_archive_package_to_app.htm&release=264.0.0&type=5)**  
    Test the migration from the Archive managed package to the Archive App in a sandbox before you migrate your production org. Prepare the sandbox, run the migration, and verify that your policies and activities appear in the Archive App. Sandbox testing is optional.
- **[Troubleshoot Migration from the Archive Managed Package](https://help.salesforce.com/s/articleView?id=platform.archive_o_migrate_from_archive_package_to_app.htm&release=264.0.0&type=5)**  
    Review common issues and prerequisites for migrating from the Archive managed package to the Archive App. If you encounter package upgrade errors, use the version-specific resolutions in this topic.

## Replace Archive Widgets with Archive App Components

After migrating to the Archive App, replace the legacy Archive widgets from the managed package with the new Archive App components on your Lightning record pages. The new Archive App components have the same configuration options as the old widgets.

The new Archive App components are:

- Archive Single Object
- Archive Multiple Objects

The configuration options for the new Archive App components are identical to the old widgets. Replace the widget and apply your existing settings.

Complete these steps for each record page that uses the old Archive managed package widget.

1. Go to a record page of the object that you want to modify.
2. Click the Setup gear icon and select **Edit Page**.
3. On the page canvas, find the old Archive managed package widget and click the Delete icon to remove it.
4. From the Components panel on the left, find the new Archive App component.
5. Drag the new Archive App component onto the page.
6. With the new Archive App component selected, recreate its configuration in the properties panel to match your previous settings.
7. Save your changes.
8. If necessary, activate the page.
9. Repeat this process for all other record pages that use the old Archive widget.

## Post-Migration Configuration Checklist

After migrating to the Archive App, complete these required manual configuration updates within 30 days of clicking **Start Migration** to maintain integration functionality and user access.

The Archive App shows a checklist of required manual updates after migration completes.

1. Update Archive Components.
    
    Manually replace the legacy Archive widgets from the managed package with the new Archive App components on any Lightning record page. See [Replace Archive Widgets with Archive App Components](https://help.salesforce.com/s/articleView?id=platform.archive_o_migrate_from_archive_package_to_app.htm&release=264.0.0&type=5 "After migrating to the Archive App, replace the legacy Archive widgets from the managed package with the new Archive App components on your Lightning record pages. The new Archive App components have the same configuration options as the old widgets.").
2. Update Custom Permissions.
    
    Update any custom permissions based on the original Archive managed package to use the new corresponding permissions from the Archive App. See [Authenticated User Permission Requirements for Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_authenticated_user_permission_requirements.htm&type=5&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note In Setup, if you see more than one admin permission set in the Permission Sets list (for example, if your org has custom permission sets), select the one with the most recent Created Date.
3. Update Apex Code (If Applicable).
    
    If you use custom Apex code (Archive SDK) that interacts with the archive process, update your class references.
    
    1. In your custom Apex classes and triggers, find all instances of `OB_Archiver`.
    2. Replace all instances of `OB_Archiver` with the new class name `SF_Archive`.
4. Verify OAuth and Connected Apps Access.
    
    After updating permissions, verify that OAuth access works correctly. If the Archive dashboard doesn't load or users can't access Archive, see [Post-Migration Authentication and Access Issues](https://help.salesforce.com/s/articleView?id=platform.archive_o_migrate_from_archive_package_to_app.htm&release=264.0.0&type=5) for troubleshooting steps.

## Verify That the Archive App Works

After you complete the manual configuration updates, verify that your system is working as expected.

1. Go to the Archive App and confirm that your archiving policies are active.
2. Test Archive App functionality:
    
    - Archive a single test record to make sure that the service is running.
    - Verify that the Archive component is visible on record pages.
    - Confirm that users with the updated permissions can view and use the new component.
3. Test your updated Apex code and the Lightning pages with the new Archive App component to confirm they work.

## Uninstall the Archive Managed Package

When you've fully verified that the Archive App is operational and all customizations are working, uninstall the old Archive managed package.

## Archive App Migration Overview

Understand migration eligibility, the Archive App provisioning process, and the 30-day grace period before you migrate from the Archive managed package to the Archive App.

### Migration Eligibility

Migration to the Archive App isn't available for all customers. Review the exclusions before you continue.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_important.png)

Important Migration isn't available for Bring Your Own Key (BYOK) customers or customers who use Azure-based Archive deployments.

### Archive Products

Each Archive product has its own set of help articles. See [Find Documentation for Archive Products](https://help.salesforce.com/s/articleView?id=xcloud.archive_o_overview.htm&type=5&language=en_US).

  
| Archive Product | Description | Icon |
| --- | --- | --- |
| Archive App | New feature for archiving objects in your org. | ![Archive app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/archive_o_archive_app.png) |
| Own Archive | The managed package that you're leaving. | ![Archive managed package.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/archive_o_own_from_salesforce.png) |
| Legacy Salesforce Archive | A separate Salesforce product that isn't part of this migration path. | ![Legacy Salesforce Archive.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/archive_o_legacy_salesforce_archive.png) |

### App Provisioning vs. Migration

When your Archive App license is activated, it becomes available in your org's App Launcher. Provisioning does **not** start the migration process or trigger any data copy.

After your Archive App license is activated, the Archive managed package displays a persistent banner: The Archive App is available for your org. Migrate by opening Archive App from the App Launcher.

Migration begins when you click **Start Migration** in the Archive App. This action:

- Starts the 30-day grace period
- Copies your archiving policies, user permissions, and activities to the Archive App
- Makes your Archive managed package read-only after the data copy completes

You control when to start migration. There's no predetermined schedule or deadline.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_warning.png)

Warning Migration is a permanent, one-way process for the org where it's initiated. After you start migration in your production org, you can't roll back to the managed package.

### Understanding the 30-Day Grace Period

The 30-day grace period begins the moment you click **Start Migration**, not when your Archive App license is activated. This timing applies whether you migrate in a sandbox or in production.

**After the data copy completes**

Your Archive managed package admin interface becomes read-only immediately. Users can view existing data but can't make configuration changes or archive new records through the managed package.

**During the 30-day grace period**

The 30-day grace period gives you time to complete the migration configuration. During this time, end users retain access to:

- Historical archived data through the Archive managed package
- Archive managed package widgets on Lightning pages that display archived data
- Custom SDK integrations (Apex code that uses the Archive SDK) that continue to work without modification

Use this grace period to complete the required manual configuration updates and replace these components with their Archive App equivalents. See [Post-Migration Configuration Checklist](https://help.salesforce.com/s/articleView?id=platform.archive_o_migrate_from_archive_package_to_app.htm&release=264.0.0&type=5 "After migrating to the Archive App, complete these required manual configuration updates within 30 days of clicking Start Migration to maintain integration functionality and user access.").

**After 30 days**

After 30 days, all remaining access to the Archive managed package ends. This includes:

- Data Query SDK (Apex code that reads archived data)
- Archive component search on Lightning pages
- Archive search functionality

Accessing the Archive managed package displays this message: This Archive managed package is no longer active. You now use the Archive App. Open the Archive App from the App Launcher to manage policies and data.

#### See Also

- [Migrate to the Archive App](https://help.salesforce.com/s/articleView?id=platform.archive_o_migrate_from_archive_package_to_app.htm&release=264.0.0&type=5 "Migrate your production org from the Archive managed package to the Archive App. The migration process copies your archiving policies, user permissions, and historical logs. The process takes up to 1 hour, and your Archive managed package remains fully operational during the data copy.")

## Test Archive Migration in a Sandbox

Test the migration from the Archive managed package to the Archive App in a sandbox before you migrate your production org. Prepare the sandbox, run the migration, and verify that your policies and activities appear in the Archive App. Sandbox testing is optional.

Before you start, make sure that:

- The Archive App license is provisioned in your production org.
- Your sandbox can have or lack the Archive App license. To check, look in the App Launcher for **Archive** with the blue Archive App icon. If it doesn't appear, you get the license in step 2.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_important.png)

Important Don't refresh your sandbox after it's connected to the Archive managed package. A refresh generates a new org ID and disconnects the sandbox from the package. The disconnection breaks migration and can't be undone. For sandbox onboarding and refresh behavior, see [Onboard the Archive Managed Package in Sandbox Environments](https://help.salesforce.com/s/articleView?id=platform.archive_o_onboard_archive_in_sandbox_environments.htm&release=264.0.0&type=5 "Onboard and manage the Archive managed package within sandbox environments, including the procedures for trial mode, and re-onboarding after a sandbox refreshes.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_important.png)

Important Don't click **Get Started** in the Archive App until you finish preparing the sandbox. **Get Started** onboards the sandbox to the Archive App.

**User Permissions Needed**

 
| Permission | Purpose |
| --- | --- |
| Archive Admin | Assign in both the Archive managed package and the Archive App to the user performing the migration and to the Integration User. |

Migration leaves your archived data in place and unchanged. Search and export your archived data as before.

Prepare the Sandbox

1. In the sandbox, install version 24.0 or later of the Archive managed package and confirm that the package works.
    
    Install the package even if your sandbox has the Archive App license. If you're on version 23.0 or earlier, upgrade to the latest version. See [Verify Archive Managed Package Installation and Functionality](https://help.salesforce.com/s/articleView?id=platform.archive_o_verify_archive_install_and_functionality.htm&release=264.0.0&type=5 "Designate an active admin with the permission sets to run policies in the Archive managed package.").
2. If your sandbox lacks the Archive App license, sync the sandbox from production to get the license. In Setup, go to **Company Information** and click **Match Production Licenses**.
    
    You can install the package and get the license in either order.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note Matching production licenses removes any sandbox-only courtesy licenses and add-ons.
3. Assign the Archive Admin permission set in both the managed package and the Archive App to the user performing the migration and to the Integration User. In Setup, go to **Permission Sets**, select **Archive Admin**, and assign it to those users.
    
    The Integration User runs scheduled and background archive processes. A sandbox copy normally keeps the permission set assignments from production. Confirm that all assignments are in place.
4. In the sandbox, use the managed package to create archiving policies.
    
    Migration copies your archiving policies and activities. A sandbox without policies has nothing to migrate.

Run the Migration Test

1. From the App Launcher in your sandbox, find and select **Archive** with the blue Archive App icon.
    
    If **Archive** with the blue Archive App icon doesn't appear, your sandbox lacks the Archive App license. Complete step 2, and then try again.
2. On the Welcome to the Archive App window, confirm that the Archive Admin permission set is assigned to the Integration User and to you, and then click **Get Started**.
    
    If you lack the Archive Admin permission set in the Archive App, a message tells you to add it.
    
    The Migrate to the Archive App window appears.
3. Select **I understand that this action is permanent and cannot be reversed**, and then click **Start Migration**.
    
    Migration copies your archiving policies, user permissions, and activities. When the migration completes, the managed package becomes read-only. For the full migration flow, see [Migrate to the Archive App](https://help.salesforce.com/s/articleView?id=platform.archive_o_migrate_from_archive_package_to_app.htm&release=264.0.0&type=5 "Migrate your production org from the Archive managed package to the Archive App. The migration process copies your archiving policies, user permissions, and historical logs. The process takes up to 1 hour, and your Archive managed package remains fully operational during the data copy.").
4. Complete the manual configuration updates for components, permissions, and Apex code.
    
    See [Post-Migration Configuration Checklist](https://help.salesforce.com/s/articleView?id=platform.archive_o_migrate_from_archive_package_to_app.htm&release=264.0.0&type=5 "After migrating to the Archive App, complete these required manual configuration updates within 30 days of clicking Start Migration to maintain integration functionality and user access.").
5. Verify the migration. Confirm that your archiving policies and activities appear in the Archive App.

## Troubleshoot Migration from the Archive Managed Package

Review common issues and prerequisites for migrating from the Archive managed package to the Archive App. If you encounter package upgrade errors, use the version-specific resolutions in this topic.

### Prerequisites

Before you begin migration, confirm that you meet these requirements:

- From the Archive App, assign the Archive App Admin permission set to the integration user.
- Run Archive managed package version 24.0 or later in your org. If you're using Archive managed package 23.0 or earlier, then upgrade to the latest version before proceeding.

If you experience installation failures while upgrading the Archive managed package to v24, follow the resolution steps for your current package version.

### Package Upgrade Issues

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:22.22222222222222%">
              <col style="width:33.33333333333333%">
              <col style="width:44.44444444444444%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48929e1087">Package Version</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48929e1090">Error Message</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48929e1093">Resolution</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Package Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d48929e1087 ">v22 to v24</td>

                <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d48929e1090 ">Content Asset Unexpected Error</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d48929e1093 ">In General Settings under Salesforce Files, deselect <strong class="uicontrol">Skip triggers execution</strong> and <strong class="uicontrol">Skip triggers</strong>. Save and try the upgrade again. After the upgrade completes, re-enable these settings.</td>

              </tr>
              <tr class="">
                <td data-label="Package Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d48929e1087 ">v19.29</td>

                <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d48929e1090 ">You don't have the level of access...</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d48929e1093 ">Make sure that you have the Salesforce Admin profile. In General Settings under Salesforce Files, select <strong class="uicontrol">Enable Libraries</strong>. Save and reinstall the package.</td>

              </tr>
              <tr class="">
                <td data-label="Package Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d48929e1087 ">v19.29</td>

                <td data-label="Error Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d48929e1090 ">Workspace not found: sfdc_asset_company_assets</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d48929e1093 ">
                  <ul>
                    <li>Sandbox: Submit a ticket to Salesforce to turn on the Org Asset Library.</li>

                    <li>Production: If enabled, ask Salesforce Support to turn off and then turn on the setting to reset the workspace link.</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

### Post-Migration Authentication and Access Issues

After you complete permission updates during migration, users can encounter OAuth or Connected Apps access blockages that prevent access to the Archive dashboard.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:42.857142857142854%">
              <col style="width:57.14285714285714%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48929e1178">Symptom</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48929e1181">Resolution</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Symptom" class="slds-cell-wrap" style="vertical-align:top;" headers="d48929e1178 ">Dashboard doesn't load after permission updates</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d48929e1181 ">
                  <p>1. In Setup, go to <span class="menucascade"><strong class="uicontrol">Connected Apps</strong> | <strong class="uicontrol">Connected Apps OAuth Usage</strong></span>.</p>
                  <p>2. In the Search field, enter <kbd>Archive</kbd>, then select your Archive app.</p>
                  <p>3. Verify that all actions associated with the app are unblocked. If you see blocked actions, select them and click <strong class="uicontrol">Unblock</strong>.</p>
                  <p>4. Review the Connected App policies and verify that the System Administrator and Integration User profiles are listed under <strong class="uicontrol">Permitted Users</strong>. If these profiles are missing, add them to the permitted users list.</p>
                  <p>5. Re-authenticate the Archive app. In Archive Settings, click <strong class="uicontrol">Change Authenticated User</strong> and sign in with your credentials.</p>
                  <p style="margin-bottom:0;">6. From the App Launcher, open <strong class="uicontrol">Archive</strong> and verify that the dashboard loads without errors.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Symptom" class="slds-cell-wrap" style="vertical-align:top;" headers="d48929e1178 ">Can't access Archive after migration</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d48929e1181 ">
                  <p>This indicates that OAuth access is blocked. Follow the resolution steps above for "Dashboard doesn't load after permission updates."</p>
                  <p style="margin-bottom:0;">If the issue persists, verify that the Authenticated User has the Archive App Admin permission set assigned.</p>
                </td>

              </tr>
            </tbody>
          </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Permission changes during migration can invalidate OAuth tokens. After updating permission sets or the Authenticated User profile, verify OAuth access to prevent these issues. Complete these troubleshooting steps before contacting support.