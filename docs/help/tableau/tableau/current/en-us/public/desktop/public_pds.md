---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3013ef34c5de9963d5157786d9af3adae8d4da33a9cf0cf4655bda7cf41b8c0a
title: Work with Published Data Sources on Tableau Public
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/public_pds.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/public_pds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35c4a5ee53d026ac940f8315d0a6d0f643ac82f0139cbc4cb853bd375bba201f
description: To create a viz on Tableau Public, the first step is to connect to the data that you want to visualize
products:
  - Tableau Public
---
[Skip to main content](#main-content)

# Work with Published Data Sources on Tableau Public

To create a viz on Tableau Public, the first step is to connect to the data that you want to visualize. You have the option to connect to a file, use a connector to data in the cloud, or connect to a published data source. For more information about connecting to data on Tableau Public, see [Creators: Connect to Data on the Web](https://help.tableau.com/current/public/desktop/en-us/creator_connect.htm).

If you connect to a file or use a connector, the data extract and connection information is embedded in your viz. To use the same file as the data source for multiple vizzes, you must upload the file separately for each viz. A published data source separates the data from the viz so that multiple vizzes can connect to the same data source, and that data source is managed as its own entity. This means that if the published data source gets updated, those changes are available to all of the connected vizzes.

## Create a viz from a published data source

Connecting to a published data source makes it easy to experiment on Tableau Public. With a published data source, you don’t need to worry about finding appropriate data and getting it into the right shape to use with Tableau. You can connect to published data sources when creating a viz on the Tableau Public website or with Tableau Desktop Public Edition.

### Browse published data sources on the Tableau Public website

1. To see data sources featured by Tableau Public, navigate to [Published Data Sources](https://public.tableau.com/app/published-data-sources) on the Tableau Public website. You can also use the site search to find published data sources, or you can browse data sources created by particular Tableau Public users by going to the Data Sources tab on a user's profile.
2. Read the descriptions of the data sources to find one that looks interesting.
3. Under Actions for a data source, select Create Viz. You're taken directly to the Tableau Public web authoring canvas, where you can start visualizing the data. Make sure that you're using a desktop computer to create your viz. You can't create vizzes on a mobile device.

### Connect to a published data source in web authoring

1. When you create a viz on the Tableau Public website, the Connect to Data dialog appears.
2. The On Tableau Public tab shows data sources featured by Tableau Public. To search all of the data sources that other users have published to Tableau Public, select Clear All Filters, then enter a search term.
3. Under Action for a data source, select Connect.

### Connect to a published data source in Tableau Desktop Public Edition

1. From the top navigation menu on a workbook, select Data > New Data Source.
2. Under Search for Data, select Tableau Server.
3. Select the data source that you want to use, then select Connect.

Connecting to published data sources is available in Tableau Desktop Public Edition 2026.3.3 or later. If you don't see these options, download the latest version of [Tableau Desktop Public Edition](https://www.tableau.com/products/public/download).

### Connect to a published data source in Tableau Studio

1. From the Tableau Studio menu, select Connect > Published Data Sources.
2. When asked to sign in, for the Server, enter `https://public.tableau.com`
3. Select the data source that you want to use, then select Connect.

## Create a published data source

To reuse the same data source across multiple vizzes, create a published data source. When you publish a data source to Tableau Public, other users can also create vizzes based on that data source. If you don’t see the option to create a published data source on your profile, you don’t have permission to create one.

1. On your Tableau Public profile, select Create > Data Source.
2. In the Connect to Data dialog, select the file or connector to use for your data source.
3. On the Data Source tab, drag the data onto the canvas, then configure any relationships or joins. For information about configuring a data source, see [Set Up Data Sources](https://help.tableau.com/current/public/desktop/en-us/datasource_prepare.htm).
4. When you're finished configuring your data, select Publish As…
5. Enter a name for your data source, then select Publish.
6. Add the description and tag for the data source. For the Description, enter information about what the data source contains, where the data came from, or other details. The description helps other users decide whether to use the data source. For the Tag, enter a single tag to categorize the data source.

You're taken to the data sources tab on your profile. From the Actions column, you can edit the data source.

## Edit or delete a published data source

The data sources that you've published are listed on your Tableau Public profile. After you publish a data source, you can edit the metadata or the data source itself with the options in the Actions column. Any changes that you make to a published data source will be reflected in all of the vizzes that are connected to the data source. If you delete a published data source, and other users have created vizzes based on that data source, those vizzes will break.

1. On your Tableau Public profile, select the **Data Sources** tab.
2. In the Actions column, select the more actions (⋮) menu.
3. Select the action to perform. You can edit the data source, rename the data source, change the tag for the data source, edit the description for the data source, and delete the data source.