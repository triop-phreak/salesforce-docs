---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 686f09546fbb0dcda9807be22895474af559cb92a67f878726141ae8b5dd018b
title: Tableau Server Data Sources
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/datasource.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4c50b070c7970a84d13a234a0ee184908c26b296db339808c652ece5078813db
description: Manage published data sources on Tableau Server so users can share and reuse data.
---
[Skip to main content](#main-content)

# Tableau Server Data Sources

When your Tableau users want to share data connections they’ve defined, they can publish data sources to Tableau Server. When a data source is published to the server, other users can connect to it from their own workbook. When the data in the Tableau data source is updated, all workbooks that connect to it pick up the changes.

Looking for Tableau Server on Windows? See [Tableau Server Data Sources](https://help.tableau.com/current/server/en-gb/datasource.htm "Opens topic in a new browser tab").

A Tableau Server data source consists of metadata that describes:

- **The connection information**: Defines whether the data is in a live database or an extract, and which parts of that data to bring in to Tableau.
- **Customisation and cleanup**: Includes information that facilitates efficient use of the data. For example, calculations, sets, groups, bins, parameters, custom field formatting, and so on.
- **Data access and refresh instructions**: Includes the location of the underlying database server (whether on-premises or in the cloud), network paths for file-based data, security information such as credentials or access tokens, and related information.

In addition to helping your users create data consistency and reliability, Tableau data sources offer advantages to you as the administrator. Because multiple workbooks can connect to one data source, you can minimise data source proliferation and save on storage space and processing time. When downloading a workbook that connects to a Tableau data source with an extract connection, the extract stays on the server, thus reducing network traffic. Finally, if a connection requires a database driver, you need to install and maintain the driver only on the server, instead of on each user’s computer. If you use Tableau Cloud, all supported drivers are available to data sources published to your site.

## Managing data sources

You can perform some or all management tasks on a data source if you have one of the following levels of access:

- Site or server administrator
- Project leader or owner of the project the data source is published to
    
    Full project leader access is available only with some site roles. For information, see [Project-level administration](https://help.tableau.com/current/server-linux/en-gb/projects.htm#project-admin).
- Data source owner

Unless you are a site or server administrator, you might not have access to all management tasks. For example, if the Permissions menu isn’t available, chances are that the project permissions are locked, which denies setting permissions on individual workbooks and data sources.

**Tip:** The best practice is to designate a person or team to manage all data sources published to a project or to the whole site, so that all data sources can be maintained under the same set of guidelines.

To perform the management tasks that you have access to, do the following:

1. Sign into the site, and on the Content tab, select Explore > Data sources.
2. On a data source, select the Actions (…) menu.
    
    ![](/tableau/current/en-gb/server-linux/en-gb/Img/data_source_actions_server.png)

- New workbook or Download: Create a new workbook in the browser environment that connects to this data source. Or download the data source to use locally.
- **Tag:** Add or remove keyword tags. Tags can contain a single word or multiple words, delimited by a comma.
- Move: Move a data source from one project to another. This requires specific settings on each project. For information, see [Requirements for moving assets](https://help.tableau.com/current/server-linux/en-gb/projects_add.htm#move-perms).
- **Permissions:** View or update permissions that specify which users or groups can connect to, modify, or download the data source. If this action isn’t available, the project permissions might be locked, and only the project leader or administrator can change permissions.
- **Change owner:** Making someone an owner gives them complete access to it.
- **Refresh extracts:** If a data source includes an extract, you can assign the extract to a refresh schedule.
    
    For information, see [Refresh Data on a Schedule](https://help.tableau.com/current/server-linux/en-gb/schedule_add.htm).
- **View the revision history of the data source**
- **Delete:** Deleting a data source affects workbooks that connect to the data source. Before you delete a data source, make sure that no workbooks connect to the data source or edit relevant workbooks to use another data source.

For data sources that are proxy connections, administrators can stay aware of how users authenticate to the database, and if appropriate drivers are installed. For information, see [Database Drivers](https://help.tableau.com/current/server-linux/en-gb/dbdriver.htm) and [Data Security](https://help.tableau.com/current/server-linux/en-gb/security_data.htm).

## Restrictions

Published data sources often function as curated and trustworthy data sources. Therefore, there are restrictions on how they can be modified and used.

Aliases and calculations can't be edited.

- New aliases also can't be created. Fields can be duplicated and the copy can be aliased.
- New calculations can be created. Existing calculation can also be copied and the copy can be edited.

Relationships and joins can't be edited.

Published data sources can’t be used in joins or relationships.

- Use blends to combine published data sources.