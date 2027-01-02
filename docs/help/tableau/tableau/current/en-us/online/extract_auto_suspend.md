---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f2917c5006fe9f33d41adecbb07d663adfb0fbabd413662b5f321aef7a693bd
title: Automatically Suspend Extract Refreshes for Inactive Workbooks and Data Sources
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/extract_auto_suspend.md
canonical_url: https://help.tableau.com/current/online/en-us/extract_auto_suspend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e41155d880d034d56f6605c9a4f96ea1d2ec03e7d2fce957d5f3224205a0645d
description: Automatically suspend extract refreshes for inactive workbooks and data sources to save resources.
---
[Skip to main content](#main-content)

# Automatically Suspend Extract Refreshes for Inactive Workbooks and Data Sources

To save resources, Tableau can automatically suspend extract refresh tasks for inactive workbooks and published data sources. This feature applies to full extract refreshes only, and only applies to refresh tasks that run more frequently than weekly.

It does not apply to:

- incremental extract refreshes
- weekly or less frequent than weekly refresh tasks
- published data sources being updated by Bridge.

Extract refresh tasks for an inactive workbook are suspended after the workbook has been inactive for 32 days.

**Note:** Support for automatic suspension of extract refreshes for data sources is available beginning in the Tableau Cloud July 2023 release.

For a workbook, if any of the following events occur, the workbook's inactivity countdown timer is reset:

- Viewing the workbook sheets
- Having any data-driven alert or subscription set-up on the workbook
- Downloading the workbook
- Moving the workbook's location or changing the owner

For a published data source, any event which fetches the data from the data source will cause its inactivity countdown timer to be reset. These include:

- Loading a workbook view that is connected to the data source
- Visiting the data source’s Ask Data page
- Tableau Desktop connecting to the data source
- In web authoring, opening a workbook that uses a published data source, even without publishing the workbook
- Tableau Prep flow runs (including scheduled Prep Conductor runs) that use a data source as a flow input
- A Tableau Pulse metric digest or user view that is using a published data source
- User-triggered "Run Now" refreshes of a data source

## Notifications

Email notifications are sent to the owner of the workbook or data source at the following times:

- Three days before the extract refresh schedule is suspended
- When the extract refresh schedule is suspended

## Resume suspended extract refreshes

Suspended extract refreshes won't automatically resume if someone uses the workbook. It must be done manually by a site administrator.

To view and resume extract refreshes that were suspended:

1. Sign in to the site as an administrator and click **Tasks**.
2. Click the **Extract Refreshes** tab.
3. Select one or more items.
4. From the **Actions** menu, select **Resume**.