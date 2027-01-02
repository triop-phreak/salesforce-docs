---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dc48cd42e1406f0668bd2046c9e6806697ebd2ba11e2325e0187c5f7c5dbe4ec
title: Connectors Built with the Tableau Connector SDK
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_connector_sdk.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_connector_sdk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9742f715e5c5d584d28b55f9840f7a5015a4d81331fc324d534a8b3690c37b0d
description: Use and install connectors built with the Tableau Connector SDK from the Tableau Exchange.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Skip to main content](#main-content)

# Connectors Built with the Tableau Connector SDK

Tableau has great connectivity that allows you to visualize data from virtually anywhere. In addition to its dozens of built-in connectors and additional partner-built connectors (available on [Tableau Exchange](https://extensiongallery.tableau.com/)), Tableau gives you the tools to build a customized connector with the Tableau Connector SDK.

**Note:** Connectors built using the Tableau Connector SDK are sometimes called plugins because they “plug into” Tableau so you can connect to your data.

## About Tableau Connector SDK and connector files

You can use the Tableau Connector SDK to build and custom a connector. Partner-built connectors (whether built by you or someone else) typically support most of the same features as built-in Tableau connectors. These include [defining a data source](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm), [visualizing your data](https://help.tableau.com/current/pro/desktop/en-us/getstarted_buildmanual_ex1basic.htm), [publishing to a server](https://help.tableau.com/current/pro/desktop/en-us/publish_overview.htm) (if the server has the connector), and so on.

Each connector is made up of a set of XML and JavaScript files, zipped into a single packaged .jar file, and give a ".taco" file extension. This TACO file is signed by the developer using a trusted public certificate authority. The XML and JavaScript files are configuration files that describe:

- UI elements needed to collect user input for creating a connection to a data source
- Any dialect or customizations needed for the connection
- How to connect using the ODBC or JDBC driver

A connector that is developed using the Tableau Connector SDK is appropriate for connecting to an ODBC or JDBC driver which interfaces using SQL. The underlying technology works well with relation databases.

## Support for Partner-built connectors

Partner-built connectors are not supported directly by Tableau. However, if you need help, there are a few places you can look for more information.

- Some partner pages on Tableau Exchange provide a direct Support link to assist you.
- Look for a support link or README file on the Driver Download page associated with your connector.
- Contact the connector's creators through the Developer Website link in Tableau Exchange.

## Build your own connector

To build your own customized connector, use the tools and instructions in the [Tableau Connector SDK](https://github.com/tableau/connector-plugin-sdk) repository on GitHub.

**Note:**  If you find an issue with the SDK or any of the developer samples, [submit an issue on GitHub](https://github.com/tableau/connector-plugin-sdk/issues).

## Submit a connector to the Tableau Exchange

If you would like to submit your connector to the Tableau Exchange, follow [steps outlined in the Tableau Connector SDK](https://tableau.github.io/connector-plugin-sdk/docs/gallery-submission).

## Use a connector built with Tableau Connector SDK

After you build a connector with the Tableau Connector SDK, follow these steps to use it with Tableau:

1. Download the connector file, \[connector name\].taco.
2. Place the .taco file in the following directory (default location):
    
    <table class="simple-table" style="width: 100%;"><colgroup><col style="width: 264px;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>For <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>For Tableau Prep Builder</th><th>For Tableau&nbsp;Server, Tableau Prep Conductor, Tableau Prep Flow Authoring</th></tr><tr><td><ul><li>Windows - C:\Users\[Windows User]\Documents\My Tableau Repository\Connectors</li><li>macOS - /Users/[user]/Documents/My Tableau Repository/Connectors</li></ul></td><td><ul><li>Windows: C:\Users\[Windows User]\Documents\My Tableau Prep Repository\Connectors</li><li>MacOS: /Users//Documents/My Tableau Prep Repository/Connectors</li></ul></td><td><ul><li><p>Windows: C:\ProgramData\Tableau\Tableau Server\data\tabsvc\vizqlserver\Connectors</p></li><li><p>Windows: C:\ProgramData\Tableau\Tableau Server\data\tabsvc\flowminerva\Connectors</p></li><li><p>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\flowprocessor\Connectors</p></li><li><p>Linux: /opt/tableau/connectors</p></li></ul></td></tr></tbody></table>
3. Before you connect, install the ODBC or JDBC driver. Follow the driver installation instructions provided by the source of your data.

Once you've installed the connector, it will appear in the list of connectors in Tableau.

## Connect Tableau to the data

1. Start Tableau, and under Connect, select the name of the connector you just installed. For a complete list of data connectors, select More under To a Server.
2. Enter the information that you’re prompted for, and then select Sign In.
3. Wait while the connector retrieves your data into Tableau.
4. Select the sheet tab to start your analysis.

## About load order for connectors

If a connector has the same class as a connector that has already been registered, the new connector will be rejected. This means that connectors loaded first have precedence when two connectors share the same class name.

Tableau loads connectors by directory in the following order:

1. Built-in Tableau connectors
2. Connectors located in `C:\Program Files\Tableau\Connectors` (Windows) or`/opt/tableau/connectors` (Linux)
3. Connectors located in `My Tableau Repository/Connectors`
4. (Optional) Connectors in the dev path specified by `-DConnectPluginsPath`

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.

- [Tableau Connector SDK](https://github.com/tableau/connector-plugin-sdk) - Find information and tools to build and test your own customized connector.
- [Use Partner-Built Connectors from the Tableau Exchange](https://help.tableau.com/current/pro/desktop/en-us/gallery_connectors.htm) - Find and install a connector from the Tableau Exchange.