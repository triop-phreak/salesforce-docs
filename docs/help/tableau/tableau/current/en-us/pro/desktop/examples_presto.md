---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 510910288f1525f3050d0b3a12078c3538446f8831006b74293d3e7247cedf97
title: Presto
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_presto.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_presto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 798d9dc620a461b7eb629efc335e71411d94a90dd7f29cccc77db57f89746a71
description: Connect Tableau to a Presto database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Skip to main content](#main-content)

# Presto

This article describes how to connect Tableau to a Presto database and set up the data source.

Tableau connects to Presto 141t from Teradata and to Presto on-premises and Amazon EMR Presto instances for Presto version 0.148.

## Before you begin

Before you begin, gather this connection information:

- Name of the server that hosts the database you want to connect to
- Catalog
- Authentication method:
    
    - Username
    - LDAP
        
        Note: LDAP authentication is available from Tableau Desktop version 10.3.2 forward.
- Sign-in credentials. Your choices depend on the authentication method you choose, and can include the following:
    
    - User name
    - Password
- Are you connecting to an SSL server?
- (Optional) Initial SQL statement to run every time Tableau connects

### Driver required

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/support/drivers) page where you can find driver links and installation instructions.

**Note:** If you are connecting to PrestoDB, download the appropriate driver from the PrestoDB page.  If you are connecting to Trino, (previously PrestoSQL), download the appropriate driver from the Trino page.  The Trino driver only works in Tableau versions 2021.3, 2021.2.2, 2021.1.5, 2020.4.8, 2020.3.12, and above.

  

## Make the connection and set up the data source

1. Start Tableau and under Connect, select Presto. For a complete list of data connections, select More under To a Server. Then do the following:
    
    1. Enter the name of the server you want to connect to.
    2. Enter the catalog name.
    3. Select the Authentication method: Username or LDAP, and enter the credentials you're prompted for.
        
        Select the Require SSL check box when connecting to an SSL server.
    4. (Optional) Select Initial SQL to specify a SQL command to run at the beginning of every connection, such as when you open the workbook, refresh an extract, sign in to Tableau Server, or publish to Tableau Server. For more information, see [Run Initial SQL](https://help.tableau.com/current/pro/desktop/en-us/connect_basic_initialsql.htm).
    5. Select Sign In.
        
        If Tableau can't make the connection, verify that your credentials are correct. If you still can't connect, your computer is having trouble locating the server. Contact your network administrator or database administrator for more assistance.
2. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. From the Schema drop-down list, select the search icon or enter the schema name in the text box and select the search icon, and then select the schema.
    3. In the Table text box, select the search icon or enter the table name and select the search icon, and then select the table.
    4. Drag the table to the canvas, and then select the sheet tab to start your analysis.
        
        Use custom SQL to connect to a specific query rather than the entire data source. For more information, see [Connect to a Custom SQL Query](https://help.tableau.com/current/pro/desktop/en-us/customsql.htm).

## Sign in on a Mac

If you use Tableau Desktop on a Mac, when you enter the server name to connect, use a fully qualified domain name, such as `mydb.test.ourdomain.lan`, instead of a relative domain name, such as `mydb` or `mydb.test`.

Alternatively, you can add the domain to the list of Search Domains for the Mac computer so that when you connect, you need to provide only the server name. To update the list of Search Domains on macOS 13 and later, go to **System Settings** > **Network**, select the network service you use, click **Details**, and then select **DNS**.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.

- [One-Way SSL for JDBC Connections](https://help.tableau.com/current/pro/desktop/en-us/jdbc_ssl_config.htm) - Configure trust for a self-signed or CA certificate when you use one-way SSL with a JDBC connector.