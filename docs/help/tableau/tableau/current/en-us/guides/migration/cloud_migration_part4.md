---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 355db368e3508a56b4a2fccf3b2e64193a053381992395c28e2e268ab175c317
title: Recreate Refresh Schedules for Tableau Cloud
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/guides/migration/cloud_migration_part4.md
canonical_url: https://help.tableau.com/current/guides/migration/en-us/cloud_migration_part4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b8f78aecefee8845c8018e9640ef1403898b5126339fec9d23e33fc40a61597
description: You are in the Tableau Cloud Manual Migration Guide
---
[Skip to main content](#main-content)

# Recreate Refresh Schedules for Tableau Cloud

You are in the [Tableau Cloud Manual Migration Guide.](https://help.tableau.com/current/guides/migration/en-us/emg_intro.htm) This guide describes how to manually migrate Tableau Server deployments with fewer than 100 users to Tableau Cloud.

## Establish new refresh schedules for extract data sources

- For extract Data Sources, navigate to the published or embedded data source in Tableau Cloud. Select Extract Refreshes > New Extract Refresh > Select an extract schedule.
    
    For data sources requiring Tableau Bridge, ensure Bridge is configured for the connection before establishing extract refreshes. See [Use Bridge for Private Cloud Data](https://help.tableau.com/current/online/en-us/to_bridge_vpc.htm).

## Establish new refresh schedules for Tableau Prep flows

Scheduling flows are available to Data management customers only.

- To establish new refresh schedules for Tableau Prep flow, navigate to the flow in Tableau Cloud. Select Scheduled Tasks > New Task > Select and configure the schedule. Do the same for any Linked Tasks. For more information, see [Schedule Flow Tasks](https://help.tableau.com/current/online/en-us/prep_conductor_schedule_flow_task.htm).

Custom schedules for flows are not supported in Tableau Cloud.

## Migration workflow

This guide is organized according to a step-wise process for migrating to Tableau Cloud:

1. [Plan Your Migration](https://help.tableau.com/current/guides/migration/en-us/cloud_migration_part1.htm)
2. [Create and Configure a Tableau Cloud Site](https://help.tableau.com/current/guides/migration/en-us/cloud_migration_part2.htm)
3. [Migrate Virtual Connections](https://help.tableau.com/current/guides/migration/en-us/cloud_migration_part2-5.htm)
4. [Migrate Data Sources, Workbooks, and Prep Flows to Tableau Cloud](https://help.tableau.com/current/guides/migration/en-us/cloud_migration_part3.htm)
5. **You are here**: Recreate Refresh Schedules for Tableau Cloud
6. [Configure Permission and Content Access for Migrated Users](https://help.tableau.com/current/guides/migration/en-us/cloud_migration_part5.htm)
7. [Add Remaining Users to Tableau Cloud](https://help.tableau.com/current/guides/migration/en-us/cloud_migration_part6.htm)
8. [End-User Migration Checklist](https://help.tableau.com/current/guides/migration/en-us/cloud_migration_part7.htm)