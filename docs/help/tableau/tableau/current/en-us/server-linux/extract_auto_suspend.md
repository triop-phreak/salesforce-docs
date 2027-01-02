---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27eb4c42ca91115ae496ff9d374e7f3c8e229718a23fff0f7c60d18a0ec188bc
title: Automatically Suspend Extract Refreshes for Inactive Workbooks and Data Sources
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/extract_auto_suspend.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/extract_auto_suspend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d5fb1bef7b995238ede6e4fcabc71517c80ecad13b997a866c1fa414b558baaf
description: Automatically suspend extract refreshes for inactive workbooks and data sources to save resources.
---
[Skip to main content](#main-content)

# Automatically Suspend Extract Refreshes for Inactive Workbooks and Data Sources

To save resources, Tableau can automatically suspend extract refresh tasks for inactive workbooks and published data sources. This feature applies to full extract refreshes only, and only applies to refresh tasks that run more frequently than weekly.

It does not apply to:

- incremental extract refreshes
- weekly or less frequent than weekly refresh tasks
- published data sources being updated by Bridge.

Server administrators can configure the length of time a workbook is inactive before extract refresh tasks are suspended. For more information see [Configure the extract refresh suspend feature](#Config_auto-suspend) below.

**Note:** Support for automatic suspension of extract refreshes for data sources is available beginning in Tableau Server version 2023.3.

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

## Configure the extract refresh suspend feature

1. Sign in to Tableau Server as a server administrator.
2. Go to the General tab of the Settings page for the site:
    
    - If you have a single site, at the top the browser window, click Settings and General.
    - If you have multiple sites, select the site you want to configure and click Settings and General.
3. On the General page, do the following:
    
    - Under Automatically Suspend Extract Refresh Tasks, select the Automatically suspend extract refresh tasks for inactive workbooks and datasources check box.
    - Specify the number of days, from 7 through 100, that a workbook should be inactive before extract refresh tasks are suspended. The default is 32 days.
    - Click **Save**.

## Notifications

Email notifications are sent to the owner of the workbook or data source at the following times:

- Three days before the extract refresh schedule is suspended
- When the extract refresh schedule is suspended

## Resume suspended extract refreshes

Suspended extract refreshes won't automatically resume if someone uses the workbook. It must be done manually by a server or site administrator.

To view and resume extract refreshes that were suspended:

1. Sign in to the site as an administrator and click **Tasks**.
2. Click the **Extract Refreshes** tab.
3. Select one or more items.
4. From the **Actions** menu, select **Resume**.