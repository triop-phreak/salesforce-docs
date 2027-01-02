---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5edab6e7a7d72b76b29a06947df0d378856f0ee8c79278395e49930d63ab4140
title: Splunk (retired)
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_splunk.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_splunk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ea0d3e47ec41947640269083ec1cf3b8c278040d9a8ad4740d9f952720ef2a7
description: Connect Tableau to Splunk data using the ODBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Skip to main content](#main-content)

# Splunk (retired)

**Note:** The Splunk connector has been retired. In place of this connector, we recommend you use the [Splunk Connector on the Tableau Exchange](https://exchange.tableau.com/products/931 "Link to information about the Dremio JDBC connector in the Tableau Exchange"). Follow the instructions on the Exchange page to connect using the Splunk connector.

**Note:** The Splunk ODBC connector is compatible with Splunk Enterprise 6.

However, you can create a cross-database join between Splunk data and data from different databases (or files) with one exception. After adding a new connection to the Tableau data source, you must double-click the table in the left pane to add it to the canvas. You cannot drag the table from the left pane to the canvas as you normally would when creating a cross-database join. For more information about cross-database joins, see [Join Your Data](https://help.tableau.com/current/pro/desktop/en-us/joining_tables.htm#integration).

Note: Creating a cross-database join between Splunk tables is not supported. A cross-database join between Splunk tables causes all the connections in the Tableau data source to disappear except for the last Splunk connection.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.