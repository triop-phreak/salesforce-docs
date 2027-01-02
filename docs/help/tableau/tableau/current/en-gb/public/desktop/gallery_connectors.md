---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a6d071cc7ad3c9d36c3b2a020ab3d39604b1fdc7a11af326a6685ea8760d2fa
title: Use Partner-Built Connectors from the Tableau Exchange
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/gallery_connectors.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/gallery_connectors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6872be2bb59716746bec3cc919cd1d5929c0b0703a96b707ea398ea888471963
description: Find, install, and use partner-built connectors from the Tableau Exchange.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Use Partner-Built Connectors from the Tableau Exchange

Tableau Desktop has dozens of partner-built, partner-supported connectors you can choose from in the Tableau Exchange.

For information about creating your own connector and submitting it to the Tableau Exchange, see [Connectors Built with the Tableau Connector SDK](https://help.tableau.com/current/pro/desktop/en-gb/examples_connector_sdk.htm).

## Choose and install a partner-built connection

Partner-built or other custom connectors are available from the Connect pane. These connectors are listed under Additional Connections and are also available from the [Tableau Exchange connectors](https://extensiongallery.tableau.com/connectors) page.

1. Click Connections in the left pane.
2. From the Additional Connectors section in the Connect pane, click on the connector you want to use.
3. Click Install and Restart Tableau.
    
    After the connector is installed, it appears in the **To a Server** section of the Connect pane.

**Note**: If you receive a warning that the connectors can’t load, install the .taco file you need from the [Tableau Exchange connectors](https://extensiongallery.tableau.com/connectors) page. If you are prompted to install the drivers, go to [Tableau Exchange](https://extensiongallery.tableau.com/connectors) for driver download instructions and locations.

## Make the connection

To connect to your data using the connector you installed from the Tableau Exchange, do the following:

1. Start Tableau and under Connect, select the name of the connector you installed. For a complete list of data connections, select More under To a Server.
2. Enter the information required to make the connection.
    
    If table or schema names are not listed, click the search icon or enter the name in the text box and click the search icon, and then select the name.

## Work with your data

When you connect to data with a partner-built connector, it offers the same features as Tableau-supported connectors. Once you are connected, you can:

- [Define a data source](https://help.tableau.com/current/pro/desktop/en-gb/datasource_prepare.htm)
- [Visualise your data](https://help.tableau.com/current/pro/desktop/en-gb/getstarted_buildmanual_ex1basic.htm)
- [Publish to a server](https://help.tableau.com/current/pro/desktop/en-gb/publish_overview.htm) (when the server has the connector installed)

**Note:** Publishing to Tableau Cloud is not currently supported with partner-built connectors.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/public/desktop/en-gb/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyse it.
- [Build Charts and Analyse Data](https://help.tableau.com/current/public/desktop/en-gb/design_and_analyze.htm) – Begin your data analysis.

- [Connectors Built with the Tableau Connector SDK](https://help.tableau.com/current/pro/desktop/en-gb/examples_connector_sdk.htm) - Create your own connector and submit it to the Tableau Exchange.

## Other articles in this section