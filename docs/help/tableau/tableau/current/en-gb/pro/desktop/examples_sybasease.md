---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a25b3c6086730a15e10f7ed0aec7b659d726f5db8890145c945d8251ffab472e
title: SAP Sybase ASE
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/examples_sybasease.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/examples_sybasease.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b51ac37d959ef75ddcd563eb834e7756fa9fbf920a89b71bd9ad2697d3488574
description: Connect Tableau to an SAP Sybase ASE database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Skip to main content](#main-content)

# SAP Sybase ASE

This article describes how to connect Tableau to an SAP Sybase ASE database and set up the data source.

Tableau connects to Sybase ASE version 15.2 and later.

## Before you begin

Before you begin, gather this connection information:

- Name of the server you want to connect to, port number, and if you use single sign-on, service name
- Authentication method: integrated authentication (single sign-on), or username and password
- (Optional) Initial SQL statement to run every time Tableau connects

Use this connector with Tableau Desktop on a Windows computer.

### Driver required

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/en-gb/support/drivers) page where you can find driver links and installation instructions.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select SAP Sybase ASE. For a complete list of data connections, select More under To a Server. Then do the following:
    
    1. Enter the name of the server you want to connect to, and specify the port to use. Optionally, enter the service name. If you use single sign-on, you must enter the service name.
    2. Select the Authentication method:
        
        Integrated Authentication – Select this option if your environment is configured for single sign-on (SSO).
        
        Username and Password – Enter the username and password to sign in to the server.
    3. (Optional) Select Initial SQL to specify a SQL command to run at the beginning of every connection, such as when you open the workbook, refresh an extract, sign in to Tableau Server or publish to Tableau Server. For more information, see [Run Initial SQL](https://help.tableau.com/current/pro/desktop/en-gb/connect_basic_initialsql.htm).
    4. Select Sign In.
        
        If Tableau can’t make the connection, verify that your credentials are correct. If you still can't connect, your computer is having trouble locating the server. Contact your network administrator or database administrator for more assistance.
2. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. From the Database drop-down list, select a database or use the text box to search for a database by name.
    3. From the Schema drop-down list, select a schema or use the text box to search for a schema by name.
    4. Under Table, select a table or use the text box to search for a table by name.
        
        You can also specify a stored procedure in the database. To access stored procedures, the database must be appropriately configured with a linked server, which could be a remote server or a pointer to the database itself (known as _loopback_). For more information, see [Use a Stored Procedure](https://help.tableau.com/current/pro/desktop/en-gb/connect_basic_stored_procedures.htm).
    5. Drag a table or stored procedure to the canvas, and then select the sheet tab to start your analysis.
        
        Use custom SQL to connect to a specific query rather than the entire data source. For more information, see [Connect to a Custom SQL Query](https://help.tableau.com/current/pro/desktop/en-gb/customsql.htm).

Note: Kerberos authentication for SAP Sybase ASE doesn't support delegation. This means that if you selected Integrated Authentication, you can't use Viewer credentials as the Authentication method when you publish a workbook or data source to Tableau Server; you can only use Server Run As account, and the Tableau Server Run As User account must have an account in the SAP Sybase ASE database.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-gb/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyse it.
- [Build Charts and Analyse Data](https://help.tableau.com/current/pro/desktop/en-gb/design_and_analyze.htm) – Begin your data analysis.