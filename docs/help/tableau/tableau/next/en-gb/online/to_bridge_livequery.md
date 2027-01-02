---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8fed910cc9946c9cd05464dffb06ed26a4562dc62e1e79bf219154178a3c1d6b
title: Publish a Private Network Data Source with a Live Connection
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/online/to_bridge_livequery.md
canonical_url: https://help.tableau.com/v0.0/online/en-gb/to_bridge_livequery.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 64135b3d720ba414301b24defe834a217a8e1e0c438f3d49b13c83e559587837
description: Publish a private network data source with a live connection using Bridge.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Publish a Private Network Data Source with a Live Connection

This topic describes how a data source owner can publish a data source that uses a live connection to private network data. Data sources that connect to private network (including private cloud) data rely on Tableau Bridge. The tasks described in this topic assume Bridge has already been set up and is being maintained by your site admin.

- Bridge supports keeping data fresh for data sources embedded in workbooks. To publish a workbook with embedded data sources, see [Use Embedded Data Sources](https://help.tableau.com/v0.0/online/en-gb/to_bridge_eds.htm).
- To publish a private cloud-based data source that uses a live connection, see [Connect to Private Cloud Data](https://help.tableau.com/v0.0/online/en-gb/to_bridge_vpc.htm).
- To publish a virtual connection with a live connection, see [Create a Virtual Connection](https://help.tableau.com/v0.0/online/en-gb/dm_vconn_create_conn.htm##select-table-mode-live-or-extract)

## Publish a data source

The procedure below describes how you can publish a data source that uses a live connection. To support live connections to data sources that connect to private network data, Bridge uses functionality called live queries. To keep the data source up to date, Bridge queries the database directly and returns the results of the query for use in the data source.

1. In Tableau Desktop, create your data source.
2. Select Server > Publish Data Source to begin the publishing process. If you haven't already signed in to Tableau Cloud, you will be prompted to.
3. In the Publish Data Source to Tableau Cloud dialog box, configure the various options for your data source and ensure you do the following:
    
    - Under Authentication, click Edit and select Embedded password or Server Run As account depending on the option you see.
    - Depending on the data that the data source is connected to or how you've configured the data source, the dialog can default to publishing a live connection or give you the option to publish a live connection or extract. If you are provided with options, select Maintain a live connection.
4. Click the Publish button. This opens a browser window to Tableau Cloud.
5. In the Publishing Complete dialog box, click the Done button.