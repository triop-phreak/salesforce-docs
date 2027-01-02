---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8520df0ed0d17cd5d244e09d470524aa2f9081a3e809197f63fd233a568604a3
title: Configure Permission and Content Access for Migrated Users
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/guides/migration/cloud_migration_part5.md
canonical_url: https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 014b680d437ed056dbbb6f796a641172f88f272fb42b673e26d5ce3ce550629b
description: You are in the Tableau Cloud Manual Migration Guide
---
[Skip to main content](#main-content)

# Configure Permission and Content Access for Migrated Users

You are in the [Tableau Cloud Manual Migration Guide.](https://help.tableau.com/current/guides/migration/en-gb/emg_intro.htm) This guide describes how to manually migrate Tableau Server deployments with fewer than 100 users to Tableau Cloud.

Now that you've added your data sources, workbooks and Prep flows to Tableau Cloud, you're ready to add your users. Before we do that, it's important to understand how Tableau determines who has access to what data. Tableau Cloud allows you to designate who has access to content and allows you to restrict the data access within a data source.

We will use content access tools to restrict who has access to a content item, and row level security tools to restrict the data a user can see within a data source.

## Content access

Projects, nested projects and individual content items are all subject to permission rules. You can see how those rules are used in your Tableau Server environment and then recreate them in Tableau Cloud. See [Permissions](https://help.tableau.com/current/online/en-gb/permissions.htm).

## Row level security

If you have any data sources or workbooks with row level security, your row level security permissions and calculations will need to be updated for Tableau Cloud because user names and group names may change during a conversion. See [Restrict Access at the Data Row Level](https://help.tableau.com/current/pro/desktop/en-gb/publish_userfilters.htm) and [Create a Data Policy for Row-Level Security](https://help.tableau.com/current/online/en-gb/dm_vconn_create_rlspolicy.htm).

## Migration workflow

This guide is organised according to a step-wise process for migrating to Tableau Cloud:

1. [Plan Your Migration](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part1.htm)
2. [Create and Configure a Tableau Cloud Site](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part2.htm)
3. [Migrate Virtual Connections](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part2-5.htm)
4. [Migrate Data Sources, Workbooks and Prep Flows to Tableau Cloud](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part3.htm)
5. [Recreate Refresh Schedules for Tableau Cloud](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part4.htm)
6. **You are here**: Configure Permission and Content Access for Migrated Users
7. [Add Remaining Users to Tableau Cloud](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part6.htm)
8. [End-User Migration Checklist](https://help.tableau.com/current/guides/migration/en-gb/cloud_migration_part7.htm)