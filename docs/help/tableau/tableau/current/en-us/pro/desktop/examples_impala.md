---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 96d2ded277e95d27d36f0254c0524a2ed63d73cd8925bb7ba462f9369fdc5883
title: Impala
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_impala.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3baff598854d501fa89369403b9f9b31d6e7e2f8aa7d89d8ec3467079a8e5467
description: Connect Tableau to an Impala database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Skip to main content](#main-content)

# Impala

This article describes how to connect Tableau to an Impala database and set up the data source.

## Before you begin

Before you begin, gather this connection information:

- Name and port of the server that hosts the database you want to connect to
- Authentication method:
    
    - No Authentication
    - Kerberos
    - User Name
    - User Name and Password
    - OAuth 2.0/OIDC
- Transport type (Username and Password authentication only): 
    
    - Binary
    - SASL
- Sign-in credentials depend on the authentication method you choose and can include the following:
    
    - User name
    - Password
    - Realm
    - Host FQDN
    - Service name
- Are you connecting to an SSL server?
- (Optional) Initial SQL statement to run every time Tableau connects

### Driver required

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/support/drivers) page where you can find driver links and installation instructions.

Note: Make sure you use the latest available drivers. To get the latest drivers, see [Impala](http://www.tableau.com/support/drivers) on the Tableau Driver Download page.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select Impala. For a complete list of data connections, select More under To a Server. Then do the following:
    
    1. Enter the name of the server that hosts the database and the port number to use. Port 21050 is the default .
    2. In the **Authentication** drop-down list, select the authentication method to use:
        
        - Select **No authentication** if the server does not require credentials to access
        - Select **Kerberos** if your environment requires Kerberos
        - Select **Username** if the server only requires a username
        - Select **Username and Password** if the server is password protected
        - Select **Sign in using OAuth** to use OAuth 2.0/OIDC to federate identity from an external IdP to Impala, and select the **OAuth Provider** that you configured. For more information on how to configure this, see [Configure External OAuth for Impala](https://help.tableau.com/current/pro/desktop/en-us/config_oauth_impala.htm).
    3. Enter the information that you are prompted to provide. The information you are prompted for depends on the authentication method you choose.
    4. (Optional) Select Initial SQL to specify a SQL command to run at the beginning of every connection, such as when you open the workbook, refresh an extract, sign in to Tableau Server, or publish to Tableau Server. For more information, see [Run Initial SQL](https://help.tableau.com/current/pro/desktop/en-us/connect_basic_initialsql.htm).
    5. Select Sign In.
        
        Select the Require SSL option when connecting to an SSL server.
        
        If Tableau can't make the connection, verify that your credentials are correct. If you still can't connect, your computer is having trouble locating the server. Contact your network administrator or database administrator for more assistance.
2. On the data source page, do the following: 
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. From the Schema drop-down list, select the search icon or enter the schema name in the text box and select the search icon, and then select the schema.
    3. In the Table text box, select the search icon or enter the table name and select the search icon, and then select the table.
    4. Drag the table to the canvas, and then select the sheet tab to start your analysis.
        
        Use custom SQL to connect to a specific query rather than the entire data source. For more information, see [Connect to a Custom SQL Query](https://help.tableau.com/current/pro/desktop/en-us/customsql.htm).
        
        **Note:** This database type supports only equal (=) join operations.

## Sign in on a Mac

If you use Tableau Desktop on a Mac, when you enter the server name to connect, use a fully qualified domain name, such as `mydb.test.ourdomain.lan`, instead of a relative domain name, such as `mydb` or `mydb.test`.

Alternatively, you can add the domain to the list of Search Domains for the Mac computer so that when you connect, you need to provide only the server name. To update the list of Search Domains on macOS 13 and later, go to **System Settings** > **Network**, select the network service you use, click **Details**, and then select **DNS**.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.

## Other articles in this section