---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f62fce022fd1ab9410e319d7ca8210a45329c5d13c81426b51d75efa877bed0
title: Create and Configure a Tableau Cloud Site
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/guides/migration/cloud_migration_part2.md
canonical_url: https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0bf3b7e5683e92f9baf4bf36b34429f25707bc3325584972e12e69609c5f023
description: You are in the Tableau Cloud Manual Migration Guide
---
[Skip to main content](#main-content)

# Create and Configure a Tableau Cloud Site

You are in the [Tableau Cloud Manual Migration Guide.](https://help.tableau.com/current/guides/migration/en-gb/emg_intro.htm) This guide describes how to manually migrate Tableau Server deployments with fewer than 100 users to Tableau Cloud.

The migration process that is described in this guide starts by working with your account manager to transition your Tableau licences from Server to Cloud. If you would like to test out Tableau Cloud prior to your migration, you're also welcome to [trial Tableau Cloud](https://www.tableau.com/en-gb/products/trial) at any time.

## Step 1: Work with a Tableau Account Manager to transition licensing

The first step in your migration is to work with your Account Manager to transition your licensing from Server to Cloud. After this is done, you have 60 days of access to both products. Most customers with 100 users or less complete this migration process within a week, so there should be ample time to access both products as you transition. You can work with your Account Manager if more time is required.

## Step 2: Create additional Tableau Cloud sites

If you’ve created multiple sites on Tableau Server, you may want to create equivalent sites on Tableau Cloud using [Tableau Cloud Manager](https://help.tableau.com/current/online/en-gb/cloud_manager_intro.htm). As a cloud administrator, you can [add sites](https://help.tableau.com/current/online/en-gb/cloud_manager_sites.htm) to separate content environments, manage users and licences, and control permissions. The number of Tableau Cloud sites you can create depends on the Tableau edition you purchased.

After creating additional sites, continue with the remaining steps in this topic for each site.

## Step 3: Specify an authentication method

The default authentication method will be Username and Password (TableauID). Multi-Factor Authentication is required for TableauID users to ensure secure access to Tableau Cloud. We also support many industry standards Single Sign On options. For more information see [Authentication](https://help.tableau.com/current/online/en-gb/security_auth.htm) to determine which authentication method makes the most sense for your organisation.

## Step 4: Familiarise yourself with the site

Walk through the [site settings](https://help.tableau.com/current/online/en-gb/sites_add.htm) and ensure that they are configured appropriately for your organisation's needs.

## Step 5: Configure data connectivity

The way Tableau Cloud connects to data differs based on where the data are stored. Each method may require different preparation and is laid out below. If you’re not sure which option is right for you, please reach out to your account manager.

### Publicly available cloud data

Publicly available cloud data includes Google Drive, Dropbox, OneDrive and Snowflake, for example.

If the connection is a database, you may need to enable Tableau Cloud to query it. To enable connectivity, see [Authorise Access to Cloud Data Published to Tableau Cloud](https://help.tableau.com/current/pro/desktop/en-gb/publish_tableau_online_ip_authorization.htm).

For flat files like Excel and .csv files: we recommend saving these files in a cloud store like Google Drive, Dropbox, or OneDrive. You can then enable direct connectivity to the data from Tableau Cloud. If that is not an option, you will need to configure Tableau Bridge to maintain connectivity to flat files saved locally.

### On-Premises, local files or private cloud data

Local files, private cloud data, and on-premises data might be SQL Server, Oracle or local Excel files for example.

If you have Private data requirements, you will need to install and configure [Tableau Bridge](https://help.tableau.com/current/online/en-gb/to_bridge_install.htm). Tableau Bridge provides secure communication between Tableau Cloud and data behind firewalls. Install Bridge behind your firewall on a separate computer that has access to your data. See [About the Bridge Client](https://help.tableau.com/current/online/en-gb/to_bridge_client.htm).

Optional: For local files (Excel, CSV, etc), you can save them in a cloud store like Google Drive, Dropbox, Onebox instead of using Tableau Bridge.

## Migration workflow

This guide is organised according to a step-wise process for migrating to Tableau Cloud:

1. [Plan Your Migration](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part1.htm)
2. **You are here:** Create and Configure Tableau Cloud Site 00
3. [Migrate Virtual Connections](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part2-5.htm)
4. [Migrate Data Sources, Workbooks and Prep Flows to Tableau Cloud](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part3.htm)
5. [Recreate Refresh Schedules for Tableau Cloud](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part4.htm)
6. [Configure Permission and Content Access for Migrated Users](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part5.htm)
7. [Add Remaining Users to Tableau Cloud](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part6.htm)
8. [End-User Migration Checklist](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part7.htm)