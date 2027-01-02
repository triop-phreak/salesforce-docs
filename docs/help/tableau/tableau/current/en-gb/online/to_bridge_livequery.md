---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c2a2b933da5a78679d5267fd1c5cc9213b89af52797345e98e88ad19fcfc7e3
title: Publish a Private Network Data Source with a Live Connection
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/to_bridge_livequery.md
canonical_url: https://help.tableau.com/current/online/en-gb/to_bridge_livequery.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bbdef22c5599c2fdef6d4bec96c5a487e164e8c76ab0729e9de8772aa98abcfa
description: Publish a private network data source with a live connection using Bridge.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Publish a Private Network Data Source with a Live Connection

This topic describes how a data source owner can publish a data source that uses a live connection to private network data. Data sources that connect to private network (including private cloud) data rely on Tableau Bridge. The tasks described in this topic assume Bridge has already been set up and is being maintained by your site admin.

- Bridge supports keeping data fresh for data sources embedded in workbooks. To publish a workbook with embedded data sources, see [Use Embedded Data Sources](https://help.tableau.com/current/online/en-gb/to_bridge_eds.htm).
- To publish a private cloud-based data source that uses a live connection, see [Connect to Private Cloud Data](https://help.tableau.com/current/online/en-gb/to_bridge_vpc.htm).
- To publish a virtual connection with a live connection, see [Create a Virtual Connection](https://help.tableau.com/current/online/en-gb/dm_vconn_create_conn.htm##select-table-mode-live-or-extract)

## Publish a data source

The procedure below describes how you can publish a data source that uses a live connection. To support live connections to data sources that connect to private network data, Bridge uses functionality called live queries. To keep the data source up to date, Bridge queries the database directly and returns the results of the query for use in the data source.

1. In Tableau Desktop, create your data source.
2. Select Server > Publish Data Source to begin the publishing process. If you haven't already signed in to Tableau Cloud, you will be prompted to.
3. In the Publish Data Source to Tableau Cloud dialog box, configure the various options for your data source and ensure you do the following:
    
    - Under Authentication, click Edit and select Embedded password or Server Run As account depending on the option you see.
    - Depending on the data that the data source is connected to or how you've configured the data source, the dialog can default to publishing a live connection or give you the option to publish a live connection or extract. If you are provided with options, select Maintain a live connection.
4. Click the Publish button. This opens a browser window to Tableau Cloud.
5. In the Publishing Complete dialog box, click the Done button.