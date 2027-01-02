---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1105c5574f5d41e195d303a67056bd50549d10b6caa527ec3674f2d8f0059f7b
title: Edit a Published Data Source
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/edit_datasources.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/edit_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d54d14f9e1e08829896c79c97ad29e4de8454a672f46aa32bd0a3554b0c50e53
description: Edit, test, and roll back changes to a published data source without disrupting workbooks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Edit a Published Data Source

Imagine that you’ve published a data source, and your team is using the data source across a number of workbooks. This is a good start, but you have some changes in mind that will make your data source great. Before you implement these changes, you want to see how your proposed changes look in Tableau. And most importantly, you need to test your changes to ensure they won’t negatively impact any existing workbooks that use the data source.

Editing a published data source allows you to test changes and make improvements to your data source while maintaining it as a single source of data.

**Note**: Only users with a site role of Creator can edit publish data sources in the browser.

Alternatively, you can _extend_ a published data source by making your changes in a new data source. An extended published data source layers your overrides in a new data source without changing the original and maintains a connection to that original data source. For more information, see [Expand Published Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_extend_compose.htm).

## Edit and test changes

Whether you’re creating a new published data source or editing an existing published data source, you can create relationships and modify the data model from the Data Source page without leaving your browser. Then use the Scratchpad to test your changes, create folders, organize hierarchies, and rename fields and aliases before publishing your data source. While editing your data source, you’ll have all the same features and functionality that you have when authoring in Tableau Cloud. For more information, see [Web Authoring and Tableau Desktop Feature Comparison](https://help.tableau.com/current/pro/desktop/en-us/server_desktop_web_edit_differences.htm).

To edit a published data source:

1. From the Start or Explore page, navigate to the data source you want to edit.
2. Click Edit Data Source.  
    ![Edit Data Source button](/tableau/current/en-us/public/desktop/en-us/Img/edit_published_data_source.png)
3. Click the Data Source page to make joins or edit the schema.
4. Click the Scratchpad sheet.
5. From the Data pane, create folders, organize hierarchies, rename fields and their aliases, or update metadata that are saved with the published data source.
6. Drag and drop fields onto the scratchpad to make sure your changes are working as expected.
7. Click Publish.

Just like you can with workbooks, you can also Publish As if you want to make a copy of the data source.

**Note:** Personal Spaces don’t support published data sources.

## Roll back changes

To revert to the last version of the published data source:

1. Navigate to the data source that you want to revert.
2. Click File.
3. Choose Revert to Published.

![File dropdown menu, Revert to Published option](/tableau/current/en-us/public/desktop/en-us/Img/revert_to_published.png)

This reverts to the latest published version of that data source.

## Understand supported connections

Editing published data sources doesn’t support data sources that use embedded passwords in Tableau Cloud and Tableau Server.

Also, the Data Source page isn’t available for published data source connection types that aren’t supported, including but not limited to .hyper file types. To see which connection types are supported, see [Creators: Connect to Data on the Web](https://help.tableau.com/current/public/desktop/en-us/creator_connect.htm).

## Learn about permissions

To edit a published data source, you’ll need a Creator license that has Save or Save As permissions for data sources in the respective folder. For more information, see [Permissions](https://help.tableau.com/current/online/en-us/permissions.htm).

## Edit data sources published by a flow

If you make edits to a data source that was published by a flow, the changes will be overwritten during the next scheduled flow. Instead, edit the data source in the flow. For more information, see [Publish a Flow to Tableau Server or Tableau Cloud](https://help.tableau.com/current/prep/en-us/prep_conductor_publish_flow.htm).