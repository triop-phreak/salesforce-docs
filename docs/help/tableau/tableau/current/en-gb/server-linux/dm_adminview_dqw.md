---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b51fb5ba466320ec71461bb42e42bf60f71648480b8d4d8812090a1176cb1fb
title: Data Quality Warning History
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/dm_adminview_dqw.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/dm_adminview_dqw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 53da0816db1a7879f404282e07223e27e96555d0a005efb9e2434164d2ff0b06
description: Use the Data Quality Warning History admin view to see how warnings are used on a site.
products:
  - Tableau Data Management
---
[Skip to main content](#main-content)

# Data Quality Warning History

When Tableau Catalog is enabled in your environment, site administrators can see how data quality warnings are being used on the site using the pre-built admin view, Data Quality Warning History.

For more information about Tableau Catalog, part of Data Management, see "About Tableau Catalog" in the [Tableau Server](https://help.tableau.com/current/server/en-gb/dm_catalog_overview.htm) or [Tableau Cloud](https://help.tableau.com/current/online/en-gb/dm_catalog_overview.htm) Help.

From the Site Status page, select the Data Quality Warning History dashboard:

![Data Quality Warning History Admin View](/tableau/current/en-gb/server-linux/en-gb/Img/dm_dqw_admin_view0.png)

The dashboard shows how many data quality warnings are active over a period of time. It also shows how many warnings have been changed (created, updated and deleted) over that same time period.

## See warning details

Under the line charts are the details about the data quality warnings, including:

- **Date and Time** - When the warning was created or last changed.
- **Content Type** - The type of asset the warning is set on, such as a database, table or data source.
- **Content Name** \- Name of the asset the warning is set on.
- **Changed By** - Name of the person who created or last changed the warning.
- **Status** \- If the warning is active or inactive.
- **Type** \- Warning type can be Stale data, Warning, Deprecated, Sensitive data or Under maintenance.
- **Visibility** \- The warning can be configured to have normal (the default) or high visibility.
- **Message** \- The message the warning creator wrote to display to users when they see the details of the warning.

## Filter warning history

When you review data quality warning history, you can click on a mark on the view to filter the details shown below the view.

![Data Quality Warning History dashboard that displays the quantity of active and modified data quality alerts across time](/tableau/current/en-gb/server-linux/en-gb/Img/dm_dqw_admin_view.png)

The numbers on the Day axis represent the date within the time range. For example, if today is 18th November, and you filter for the last 7 days, the Day axis shows 12–18.

More filters are available when you click on the filter icon in the upper-right corner: filter by time range and by content type.

### Filter by time range

You can configure the time range from years to minutes.

![A filter menu that enables you to select a time range](/tableau/current/en-gb/server-linux/en-gb/Img/dm_dqw_admin_view_filter_time.png)

### Filter by content type

You can see all the data quality warnings on your site, or you can filter to see warnings for specific types of assets, like data source or table:

![A filter menu with options for time range and content type](/tableau/current/en-gb/server-linux/en-gb/Img/dm_dqw_admin_view_filter_type.png)

## Access data quality warning history data

In addition to using the Data Quality Warning History admin view, you can also access data quality warning history data in the ‘workgroup’ PostgreSQL database of the Tableau Server repository. Before you can access this data, you must [enable access to the Tableau Server repository](https://help.tableau.com/current/server/en-gb/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository).

See [About the Tableau Data Dictionary](https://help.tableau.com/current/server/en-gb/data_dictionary.htm) for a link to open the latest data dictionary where you can search for these tables with quality warning history data:

- historical\_events
- historical\_event\_types
- hist\_data\_quality\_indicators
- data\_quality\_indicators

## Who can do this

To set a data quality warning, you must be a server or site administrator.