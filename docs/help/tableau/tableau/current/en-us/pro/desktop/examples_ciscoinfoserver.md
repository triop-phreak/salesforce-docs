---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23a3f6f0b4811810921136baa912c295ec4a4e2a0cf174cfd623e3246f6c6b17
title: TIBCO Data Virtualization
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_ciscoinfoserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_ciscoinfoserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 356f2890be83cba3888b618d56033f44b2dba64bca7eba71b2667c7ecde1f062
description: Connect Tableau to a TIBCO Data Virtualization (formerly Cisco Information Server) database.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# TIBCO Data Virtualization

This article describes how to connect Tableau to a TIBCO Data Virtualization (formerly called Cisco Information Server) virtual database and set up the data source.

## Before you begin

Before you begin, gather this connection information:

- Name of the server that hosts the data you want to connect to
- (Optional) Domain name
- Datasource name
- Authentication method: Windows Authentication, Kerberos, or user name and password
- Are you connecting to an SSL server?
- (Optional) Initial SQL statement to run every time Tableau connects

Use this connector with Tableau Desktop on a Windows computer.

### Driver required

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/support/drivers) page where you can find driver links and installation instructions.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select TIBCO Data Virtualization. For a complete list of data connections, select More under To a Server. Then do the following:
    
    1. Enter the name of the server that hosts the data you want to connect to.
    2. (Optional) Enter the name of the domain.
    3. Enter the name of the Datasource you want to connect to.
    4. Select how you want to sign in to the server. Specify whether to use Windows Authentication, Kerberos, or a user name and password.
        
        Select the Require SSL check box when connecting to an SSL server.
    5. (Optional) Select Initial SQL to specify a SQL command to run at the beginning of every connection, such as when you open the workbook, refresh an extract, sign in to Tableau Server, or publish to Tableau Server. For more information, see [Run Initial SQL](https://help.tableau.com/current/pro/desktop/en-us/connect_basic_initialsql.htm).
    6. Select Sign In.
        
        If Tableau can't make the connection, verify that your credentials are correct. If you still can't connect, your computer is having trouble locating the server. Contact your network administrator or database administrator for more assistance.
2. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. From the Catalog drop-down list, enter the catalog name in the text box, or select the catalog from the list.
    3. From the Schema drop-down list, enter the schema name in the text box, or select the schema from the list.
    4. Under Table, enter the table name in the text box, or select the table from the list.
    5. Drag the table to the canvas, and then select the sheet tab to start your analysis.
        
        Use custom SQL to connect to a specific query rather than the entire data source. For more information, see [Connect to a Custom SQL Query](https://help.tableau.com/current/pro/desktop/en-us/customsql.htm).

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.