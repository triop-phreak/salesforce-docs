---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 56b18e55ca63535a0a42b9aab723153b83958b19becc002b905efa49ee502654
title: Apache Drill
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/pro/desktop/examples_apachedrill.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-us/examples_apachedrill.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b52f0f1c3fc781e50e686af06cc6628d7d552316ea41201a05e732e096ca66eb
description: Connect Tableau to Apache Drill data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Skip to main content](#main-content)

# Apache Drill

This article describes how to connect Tableau to Apache Drill data and set up the data source.

## Before you begin

Before you begin, gather this connection information:

- Type of connection:
    
    - Direct: server name
    - Zookeeper: quorum and cluster ID
- Authentication:
    
    - No authentication
    - User name and password

### Driver required

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/support/drivers) page where you can find driver links and installation instructions.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select Apache Drill. For a complete list of data connections, select More under To a Server. Then do the following:
    
    1. Select the Connection method:
        
        - Direct \- Enter the Server name.
        - Zookeeper - Enter the Quorum and Cluster ID.
    2. Select the Authentication method:
        
        - No Authentication
        - Username and password - Enter the user name and password.
    3. Select Sign In.
2. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. Under Schema, select a schema from the drop-down list.
    3. Under Table, select a table and drag it to the canvas.
        
        For information about connecting to more than one table, see [Join Your Data](https://help.tableau.com/v0.0/pro/desktop/en-us/joining_tables.htm).
    4. Select the sheet tab to start your analysis.
        
        Use custom SQL to connect to a specific query rather than the entire data source. For more information, see [Connect to a Custom SQL Query](https://help.tableau.com/v0.0/pro/desktop/en-us/customsql.htm).

## Sign in on a Mac

If you use Tableau Desktop on a Mac, when you enter the server name to connect, use a fully qualified domain name, such as `mydb.test.ourdomain.lan`, instead of a relative domain name, such as `mydb` or `mydb.test`.

Alternatively, you can add the domain to the list of Search Domains for the Mac computer so that when you connect, you need to provide only the server name. To update the list of Search Domains on macOS 13 and later, go to **System Settings** > **Network**, select the network service you use, click **Details**, and then select **DNS**.

## See also

- [Set Up Data Sources](https://help.tableau.com/v0.0/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/v0.0/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.