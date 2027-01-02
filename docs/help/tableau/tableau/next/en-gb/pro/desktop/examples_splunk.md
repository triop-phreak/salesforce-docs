---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b121517d6d97c4f98758f4bf19f4c008cad6f1654c3b737c54d24f7cfcdc5ff7
title: Splunk (retired)
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/pro/desktop/examples_splunk.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-gb/examples_splunk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a45602ef4fd076bac709eddc60e36cedd52fc8b3f86f9e2addfd72286952d53a
description: Connect Tableau to Splunk data using the ODBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Skip to main content](#main-content)

# Splunk (retired)

**Note:** The Splunk connector has been retired. In place of this connector, we recommend you use the [Splunk Connector on the Tableau Exchange](https://exchange.tableau.com/products/931 "Link to information about the Dremio JDBC connector in the Tableau Exchange"). Follow the instructions on the Exchange page to connect using the Splunk connector.

**Note:** The Splunk ODBC connector is compatible with Splunk Enterprise 6.

However, you can create a cross-database join between Splunk data and data from different databases (or files) with one exception. After adding a new connection to the Tableau data source, you must double-click the table in the left pane to add it to the canvas. You cannot drag the table from the left pane to the canvas as you normally would when creating a cross-database join. For more information about cross-database joins, see [Join Your Data](https://help.tableau.com/v0.0/pro/desktop/en-gb/joining_tables.htm#integration).

Note: Creating a cross-database join between Splunk tables is not supported. A cross-database join between Splunk tables causes all the connections in the Tableau data source to disappear except for the last Splunk connection.

## See also

- [Set Up Data Sources](https://help.tableau.com/v0.0/pro/desktop/en-gb/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyse it.
- [Build Charts and Analyse Data](https://help.tableau.com/v0.0/pro/desktop/en-gb/design_and_analyze.htm) – Begin your data analysis.