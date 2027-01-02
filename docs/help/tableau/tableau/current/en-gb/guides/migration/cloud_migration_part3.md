---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd15db73e3522835b4a346d1402ab0830cc609e4703737af353e1c11a2f92cf2
title: Migrate Data Sources, Workbooks and Prep Flows to Tableau Cloud
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/guides/migration/cloud_migration_part3.md
canonical_url: https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part3.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df4df2a757ba551f6491bc2fd6df601e560d91760ad99176be917e69fd4883dd
description: You are in the Tableau Cloud Manual Migration Guide
---
[Skip to main content](#main-content)

# Migrate Data Sources, Workbooks and Prep Flows to Tableau Cloud

You are in the [Tableau Cloud Manual Migration Guide.](https://help.tableau.com/current/guides/migration/en-gb/emg_intro.htm) This guide describes how to manually migrate Tableau Server deployments with fewer than 100 users to Tableau Cloud.

For many organisations running a manual migration, it may make sense to have users (or a subset of users) migrate content they are familiar with to the new Tableau Cloud site. The content migration steps described in this topic can be completed by users (with Creator roles) in your organisation.

## Before you begin

Before you embark on content migration, we want to reinforce the recommendation to do a full inventory and clean up of your existing Tableau Server environment. See [Cleaning house: Does your content give you joy?](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part1.htm#Cleaning)

**Keep the Tableau Server lights on!** During your migration process, ensure that all content and business processes remain operational in your Tableau Server system. Do not decommission your Tableau Server environment until you have verified and validated that your content and procedures have been properly migrated to Tableau Cloud.

## Step 1: Create projects for your site with minimum access policy

We recommend setting up your new Tableau Cloud site with a minimum access policy. It's important to know that after a user is added to Tableau Cloud they can begin accessing content on the platform.

Before you begin, we recommend reviewing [Quick Start: Permissions](https://help.tableau.com/current/online/en-gb/qs_permissions.htm) for a refresher course on how permissions interact and inherit in Tableau. If you are familiar with these concepts in the context of Tableau Server, then you're good to go. Tableau Cloud permissions use the same logic as Server.

Follow these steps to set up projects with a minimum access policy.

1. Configure [template permissions](https://help.tableau.com/current/online/en-gb/permissions_capabilities.htm) on the Default project before creating more projects.
2. Remove permissions for All Users group. Removing All Users ensures that projects are configured with explicit permissions for users who need to access the content.
3. [Create groups](https://help.tableau.com/current/online/en-gb/to_add_users_groups.htm). Groups simplify permission management as your organisation and/or content scales.

For more general project permission guidance, see [Use Projects to Manage Content Access](https://help.tableau.com/current/online/en-gb/projects.htm).

## Step 2: Add users with Creator roles

After you have configured the minimum access policy, now is the time to add any users who will be migrating content. If you are not relying on users to migrate content, then you can add them later in the process. See [Configure Permission and Content Access for Migrated Users](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part5.htm).

Follow these guidelines for adding the creator users:

- Review site roles: [Set Users' Site Roles](https://help.tableau.com/current/online/en-gb/users_site_roles.htm).
- You can [add users manually](https://help.tableau.com/current/online/en-gb/sites_addusers.htm) or you can [import them with a CSV file](https://help.tableau.com/current/online/en-gb/users_import.htm).
- After you've added the users and set their roles, add them to the appropriate groups that you set up in the previous step.

## Step 3: Migrate published data sources

If multiple workbooks use a single published data source, you only need to migrate the published data source once.

1. On Tableau Desktop, sign in to your Tableau Server environment, navigate to the workbook(s) that you want to migrate, and click Download.
2. On the Data menu in Tableau Desktop, select the data source, select Create Local Copy, and then save the local copy of the data source.
3. Working from a Sheet, select Data > Replace Data Source. Enter the following options:
    
    - Current: The current Local Copy Replacement: the local copy you saved
    - In the Data pane, right-click the original published data source, and then select Close.
4. Select Server and then click Sign Out.
5. Select the data source in the Data menu and select Publish to Server.
6. In Tableau Desktop, sign in to Tableau Cloud, then publish the data source.
7. If necessary, schedule a refresh of that data source in Tableau Cloud. For more information, see [Recreate Refresh Schedules for Tableau Cloud](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part4.htm).

If the newly published data source is the only data source in the workbook, then follow the next two steps to publish the workbook as well. If the workbook has multiple published data sources, skip to the next step.

1. When Publishing the data source, verify that Update workbook to use the published data source is selected.
2. Select Server > Publish Workbook to publish the workbook to Tableau Cloud.

## Step 4: Migrate workbooks with multiple published data sources

Repeat the following process for all published data sources that you would like to migrate to Tableau Cloud.

1. On Tableau Desktop, sign in to your Tableau Server environment, navigate to the published data source that you want to migrate, and click Download.
2. The file will open in Tableau Desktop. On the Data menu in Tableau Desktop, select the data source, select Create Local Copy, and then save the local copy of the data source.
3. In the Data pane, right-click the original published data source, and then select Close.
4. Repeat steps 2-3 for all Published Data Sources in the workbook.
5. Select Server and then click Sign Out.
6. Working from a Sheet, select Data > Replace Data Source. Enter the following options:
    
    - Current: The current Local Copy
    - Replacement: the local copy you saved
7. After all Published Data Sources are replaced, select Select > Publish Workbook to publish the workbook to Tableau Cloud.

If the workbook also has an Embedded Data Source requiring Tableau Bridge, those data sources will need to be published separately as during the migration. See [Publish a Data Source](https://help.tableau.com/current/pro/desktop/en-gb/publish_datasources.htm).

## Step 5: Migrate workbooks with embedded data sources

1. On Tableau Desktop, sign in to your Tableau Server environment, navigate to the workbook(s) that you want to migrate, and click **Download**.
2. Select **Server** and then click **Sign Out**.
3. Select **Server** and then click **Sign In** to sign into Tableau Cloud.
4. If the embedded data source requires Tableau Bridge for automated refresh and is **file data** (such as .cvs and .xlsx), follow the instructions at [Publish on-premises data (Tableau Cloud only)](https://help.tableau.com/current/pro/desktop/en-gb/publish_datasources.htm#publish-onpremises-data-tableau-cloud-only).
5. If the data source does not require Tableau Bridge **or** is not file data, **select Server > Publish Workbook**.

## Step 6: Migrate Tableau Prep flows

For all publicly available cloud data, you may need to enable Tableau Cloud to query it. To enable connectivity, see [Authorise Access to Cloud Data Published to Tableau Cloud](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/en-gb/publish_tableau_online_ip_authorization.htm).

Repeat the following procedure for all Tableau Prep flows that you would like to migrate to Tableau Cloud. Run this procedure on a computer that is running [Tableau Prep Builder](https://www.tableau.com/en-gb/products/prep/download).

1. Sign in to your Tableau Server environment, navigate to the flow that you want to migrate and click Download.
2. The flow will open in Tableau Prep Builder:
    1. If the flow connects to at least one published data source, you will be automatically prompted to sign in to your server. If you are not automatically prompted, from the top menu select Server > Sign in and sign in to Tableau Server.
    2. Navigate from the top menu and select Server. In the Signed in to server URL, click Sign Out.
    3. If the flow connects to at least one published data source, you will see the following warning:  
        ![](/tableau/current/en-gb/guides/migration/en-gb/Img/prep-migrate_583x269.png)
    4. Click Sign Out.
3. Navigate to the top menu and select Server > Sign in > Quick Connect to Tableau Cloud to sign in to Tableau Cloud.
4. If the flow does not contain any published data sources, proceed to the next step. If the flow connects to at least one published data source
    1. Open the Connections pane and connect to the new version of the Published Data Source on Tableau Cloud.
    2. Drag and drop the new connection to replace the existing Tableau Server Published Data Source input step.
    3. Right-click on the existing connection in the connections flyout and delete the Tableau Server Published Data Source.
    4. Repeat steps for all other connected published data sources in the flow.
5. If your flow outputs to any published data source(s), navigate to the output step(s) and update them to reference the new published data source on Tableau Cloud.
    - Repeat steps for all other output published data sources in the flow.
6. After all published data sources are replaced, select Server \> Publish Flow or click the Publish button in the top right-hand corner to publish the flow to Tableau Cloud.

## Migration workflow

This guide is organised according to a step-wise process for migrating to Tableau Cloud:

1. [Plan Your Migration](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part1.htm)
2. [Create and Configure a Tableau Cloud Site](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part2.htm)
3. [Migrate Virtual Connections](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part2-5.htm)
4. **You are here**: Migrate Data Sources, Workbooks and Flows to Tableau Cloud
5. [Recreate Refresh Schedules for Tableau Cloud](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part4.htm)
6. [Configure Permission and Content Access for Migrated Users](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part5.htm)
7. [Add Remaining Users to Tableau Cloud](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part6.htm)
8. [End-User Migration Checklist](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part7.htm)