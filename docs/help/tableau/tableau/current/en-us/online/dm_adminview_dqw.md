---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b7f1e3107bf74309055772b8deeb6323054b1d99bbd6224516d0cd06e05afd9
title: Data Quality Warning History
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/dm_adminview_dqw.md
canonical_url: https://help.tableau.com/current/online/en-us/dm_adminview_dqw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 04a31eef60e64d275cd650c0d03f963adaaa0cd4c684b9fed9512ddb08fcd105
description: Use the Data Quality Warning History admin view to see how warnings are used on a site.
products:
  - Tableau Data Management
---
[Skip to main content](#main-content)

# Data Quality Warning History

When Tableau Catalog is enabled in your environment, site administrators can see how data quality warnings are being used on the site using the pre-built admin view, Data Quality Warning History.

For more information about Tableau Catalog, part of Data Management, see "About Tableau Catalog" in the [Tableau Server](https://help.tableau.com/current/server/en-us/dm_catalog_overview.htm) or [Tableau Cloud](https://help.tableau.com/current/online/en-us/dm_catalog_overview.htm) Help.

From the Site Status page, select the Data Quality Warning History dashboard:

![Data Quality Warning History Admin View](/tableau/current/en-us/online/en-us/Img/dm_dqw_admin_view0.png)

The dashboard shows how many data quality warnings are active over a period of time. It also shows how many warnings have been changed (created, updated, and deleted) over that same time period.

## See warning details

Under the line charts are the details about the data quality warnings, including:

- **Date and Time** - When the warning was created or last changed.
- **Content Type** - The type of asset the warning is set on, such as a database, table, or data source.
- **Content Name** \- Name of the asset the warning is set on.
- **Changed By** - Name of the person who created or last changed the warning.
- **Status** \- If the warning is active or inactive.
- **Type** \- Warning type can be Stale data, Warning, Deprecated, Sensitive data, or Under maintenance.
- **Visibility** \- The warning can be configured to have normal (the default) or high visibility.
- **Message** \- The message the warning creator wrote to display to users when they see the details of the warning.

## Filter warning history

When you review data quality warning history, you can click a mark on the view to filter the details shown below the view.

![Data Quality Warning History dashboard that displays the quantity of active and modified data quality alerts across time](/tableau/current/en-us/online/en-us/Img/dm_dqw_admin_view.png)

The numbers on the Day axis represent the date within the time range. For example, if today is November 18, and you filter for the last 7 days, the Day axis shows 12-18.

More filters are available when you click the filter icon in the upper right corner: filter by time range and by content type.

### Filter by time range

The maximum time range you can configure is the past 30 days.

![A filter menu that enables you to select a time range](/tableau/current/en-us/online/en-us/Img/dm_dqw_admin_view_filter_time.png)

### Filter by content type

You can see all the data quality warnings on your site, or you can filter to see warnings for specific types of assets, like data source or table:

![A filter menu with options for time range and content type](/tableau/current/en-us/online/en-us/Img/dm_dqw_admin_view_filter_type.png)

## Who can do this

To set a data quality warning, you must be a server or site administrator.