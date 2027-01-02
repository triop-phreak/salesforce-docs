---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 88904a9d63764924a0387ec3158e5197bd77eb544ecb0b5eafb8dc77d703a043
title: Recreate Refresh Schedules for Tableau Cloud
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/guides/migration/cloud_migration_part4.md
canonical_url: https://help.tableau.com/v0.0/guides/migration/en-gb/cloud_migration_part4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4e7ca9cd2bc61e25692105b1b6440c695a5b6c48ded5d460393d6d9616eab58f
description: You are in the Tableau Cloud Manual Migration Guide
---
[Skip to main content](#main-content)

# Recreate Refresh Schedules for Tableau Cloud

You are in the [Tableau Cloud Manual Migration Guide.](https://help.tableau.com/current/guides/migration/en-gb/emg_intro.htm) This guide describes how to manually migrate Tableau Server deployments with fewer than 100 users to Tableau Cloud.

## Establish new refresh schedules for extract data sources

- For extract Data Sources, navigate to the published or embedded data source in Tableau Cloud. Select Extract Refreshes > New Extract Refresh > Select an extract schedule.
    
    For data sources requiring Tableau Bridge, ensure Bridge is configured for the connection before establishing extract refreshes. See [Use Bridge for Private Cloud Data](https://help.tableau.com/current/online/en-gb/to_bridge_vpc.htm).

## Establish new refresh schedules for Tableau Prep flows

Scheduling flows are available to Data management customers only.

- To establish new refresh schedules for Tableau Prep flow, navigate to the flow in Tableau Cloud. Select Scheduled Tasks > New Task > Select and configure the schedule. Do the same for any Linked Tasks. For more information, see [Schedule Flow Tasks](https://help.tableau.com/current/online/en-gb/prep_conductor_schedule_flow_task.htm).

Custom schedules for flows are not supported in Tableau Cloud.

## Migration workflow

This guide is organised according to a step-wise process for migrating to Tableau Cloud:

1. [Plan Your Migration](https://help.tableau.com/v0.0/guides/migration/en-gb/cloud_migration_part1.htm)
2. [Create and Configure a Tableau Cloud Site](https://help.tableau.com/v0.0/guides/migration/en-gb/cloud_migration_part2.htm)
3. [Migrate Virtual Connections](https://help.tableau.com/v0.0/guides/migration/en-gb/cloud_migration_part2-5.htm)
4. [Migrate Data Sources, Workbooks and Prep Flows to Tableau Cloud](https://help.tableau.com/v0.0/guides/migration/en-gb/cloud_migration_part3.htm)
5. **You are here**: Recreate Refresh Schedules for Tableau Cloud
6. [Configure Permission and Content Access for Migrated Users](https://help.tableau.com/v0.0/guides/migration/en-gb/cloud_migration_part5.htm)
7. [Add Remaining Users to Tableau Cloud](https://help.tableau.com/v0.0/guides/migration/en-gb/cloud_migration_part6.htm)
8. [End-User Migration Checklist](https://help.tableau.com/v0.0/guides/migration/en-gb/cloud_migration_part7.htm)