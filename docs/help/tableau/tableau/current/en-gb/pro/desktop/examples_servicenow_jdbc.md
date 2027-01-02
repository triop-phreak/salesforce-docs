---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cdcddc787c01bd81f91f06fd03774cd1b39bef3bfac6d577abae6cae9b3a6496
title: ServiceNow
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/examples_servicenow_jdbc.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/examples_servicenow_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba030667bc8be8b2c6008fb8ed6c72d14a524da86b36d8b6385821a138fd3467
description: Connect Tableau to the ServiceNow JDBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
---
[Skip to main content](#main-content)

# ServiceNow

This article describes how to connect Tableau to the ServiceNow JDBC connector and set up the data source.

**Note:** Multi-factor authentication (MFA) isn't supported by this connector.

## Before you begin

Before you begin, gather this connection information:

- ServiceNow instance you want to connect to: cloud-based or on premises
- Username and password with appropriate data access.

## Make the connection and set up the data source

### Connection installation

You can install the connector from the [Tableau Extension gallery](https://exchange.tableau.com/products/826) or by clicking Install in Tableau Desktop.

This connector requires a plugin (taco file) and a driver to talk to the instance. You might already have the required driver installed on your computer. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/en-gb/support/drivers) page where you can find driver links and installation instructions.

1. Start Tableau and under Connect, select ServiceNow. For a complete list of data connections, select More under To a Server. Then do the following:
    
    1. Enter your ServiceNow instance, username and password.
    2. Select Sign In.
    3. Select Connect.  
        If Tableau can’t make the connection, verify that your credentials are correct. If you still can't connect, your computer is having trouble locating the server. Contact your network or ServiceNow administrator.
2. On the data source page, do the following:
    
    (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    
    a. Under Table, select a table and drag it to the top of the canvas.
    
    b. Select the sheet tab to start your analysis.  
    After you select the sheet tab, Tableau imports the data by creating an extract.
    
    ## Refresh your data
    
    Tableau only supports extract connections for ServiceNow, not live connections. You can update the data by refreshing the extract; incremental refreshes are not supported. For more information, see [Refresh Extracts](https://help.tableau.com/current/pro/desktop/en-gb/extracting_refresh.htm). For information about refresh schedules see [Schedule Extract Refreshes as You Publish a Workbook](https://help.tableau.com/current/pro/desktop/en-gb/publish_workbooks_schedules.htm).

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-gb/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyse it.
- [Build Charts and Analyse Data](https://help.tableau.com/current/pro/desktop/en-gb/design_and_analyze.htm) – Begin your data analysis.