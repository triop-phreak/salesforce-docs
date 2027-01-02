---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7abbd3e3a7f9b338d9d1cef1bf24c6eda4dfcedde1d7db127c34bb29b8911dce
title: MySQL Connector - Tableau
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_mysql.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_mysql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6021d20f3d1cc55d66f7e8b43d81ba1b1114ea6654dbc3491f9ac56d68493948
description: Connect Tableau to a MySQL database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Skip to main content](#main-content)

# MySQL

This article describes how to connect Tableau to a MySQL database and set up the data source.

## Before you begin

Before you begin, gather this connection information:

- The name of the server that hosts the database.
- The port number, if the server doesn't use the default port (3306).
- (Optional) The name of the database.
- The user name and password.
- Whether the MySQL server requires SSL.
- The certificate authority (CA) certificate file, if you connect to an SSL server from Tableau Desktop.
- (Optional) An initial SQL statement to run every time Tableau connects.

**Note**: For information about requirements and considerations when connecting to data using Prep Builder, see [Connect to Data](https://help.tableau.com/current/prep/en-us/prep_connect.htm) in the Tableau Prep Help.

### Driver Required

This connector requires a Unicode MySQL ODBC driver to talk to the database. Tableau doesn't use ANSI drivers. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/support/drivers) page where you can find driver links and installation instructions.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select MySQL. For a complete list of data connections, select More under To a Server. Then do the following:
    
    1. Enter the name of the server that hosts the database.
    2. In **Port**, enter the port number if the server doesn't use the default port (3306).
    3. (Optional) In **Database**, enter the name of the database to connect to.
    4. Enter the user name and password. If you're connecting to an SSL server, select **Require SSL**.
    5. If you selected **Require SSL** in Tableau Desktop, select **Browse** next to **SSL CA**, and then select the certificate authority (CA) certificate file for your MySQL server. **Sign In** isn't available until you specify a file.
    6. (Optional) Select **Initial SQL** to specify a SQL command to run at the beginning of every connection, such as when you open the workbook, refresh an extract, sign in to Tableau Server, or publish to Tableau Server. For more information, see [Run Initial SQL](https://help.tableau.com/current/pro/desktop/en-us/connect_basic_initialsql.htm).
    7. Select Sign In.
        
        If Tableau can't make the connection, verify that your credentials are correct. If you still can't connect, your computer is having trouble locating the server. Contact your network administrator or database administrator for more assistance.
2. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. Select a database from the **Database** drop-down list.
    3. Under Table, select a table or use the text box to search for a table by name.
    4. Drag the table to the canvas, and then select the sheet tab to start your analysis.
        
        Use custom SQL to connect to a specific query rather than the entire data source. For more information, see [Connect to a Custom SQL Query](https://help.tableau.com/current/pro/desktop/en-us/customsql.htm).

## Sign in on a Mac

If you use Tableau Desktop on a Mac, when you enter the server name to connect, use a fully qualified domain name, such as `mydb.test.ourdomain.lan`, instead of a relative domain name, such as `mydb` or `mydb.test`.

Alternatively, you can add the domain to the list of Search Domains for the Mac computer so that when you connect, you need to provide only the server name. To update the list of Search Domains on macOS 13 and later, go to **System Settings** > **Network**, select the network service you use, click **Details**, and then select **DNS**.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.