---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b6a983dc510fa1fd6fa10e282f481bf50395d8a4a775dc72f58d96031698f699
title: Apache Hive
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/examples_apache_hive.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/examples_apache_hive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ff77f76c93fae24c87077a199e3ab59eb76edb4873ae7e5f3f7ad86d8f25e6a
description: Connect Tableau to open-source Apache Hive and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Skip to main content](#main-content)

# Apache Hive

This article describes how to connect Tableau to open source Apache Hive and set up the data source.

## Before you begin

Before you begin, gather this connection information:

- Name of the server that hosts the database you want to connect to, and the port number
- Authentication method:
    
    - None
    - Anonymous
    - Plain
    - LDAP
    - Integrated (Kerberos)
- Username and password, depending on the authentication method you choose
- Transport Mode
- Database
- Are you connecting to an SSL server?

### Driver required

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/en-gb/support/drivers) page where you can find driver links and installation instructions.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select Apache Hive. For a complete list of data connections, select More under To a Server. Then do the following:
    
    1. Enter the **Server** name and **Port**.
    2. Select an **Authentication** method and enter a username and password if prompted.
    3. Select a **Transport Mode**.
    4. (Optional) Enter a **database** to connect to.
    5. Set Use SSL to True if SSL is required.
    6. (Optional) Specify the SSL Server Cert in full PEM format or provide a local file path to the certificate. If not specified, any certificate trusted by the machine is accepted.
    7. Select Sign In.
        
        If Tableau can’t make the connection, verify that your credentials are correct. If you still can't connect, your computer is having trouble locating the server. Contact your network administrator or database administrator for more assistance.
2. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. From the Database drop-down list, select a database.
    3. Under Table, select a table or use the search field to search for a table by name.
    4. Drag the table to the canvas, and then select the sheet tab to start your analysis.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-gb/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyse it.
- [Build Charts and Analyse Data](https://help.tableau.com/current/pro/desktop/en-gb/design_and_analyze.htm) – Begin your data analysis.