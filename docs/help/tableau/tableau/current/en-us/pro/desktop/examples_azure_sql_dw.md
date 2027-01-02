---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d67c53966121a88843b3253f1e135e96a477c12235a6b77aab7c60068a24d530
title: Azure SQL Synapse Analytics
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_azure_sql_dw.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_azure_sql_dw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fca7727845c5a1e04f54240fed1cbc04249c969713a03179053e0650896c7cfb
description: Connect Tableau to Azure Synapse Analytics (formerly SQL Data Warehouse) and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Azure SQL Synapse Analytics

This article describes how to connect Tableau to Azure Synapse Analytics (formerly Azure SQL Data Warehouse) and set up the data source.

**Note:** Make sure you have already set up the server before you continue. For more information on server configuration, see [Configure Azure AD for OAuth and Modern Authentication](https://help.tableau.com/current/server/en-us/config_oauth_azure_ad.htm).

## Before you begin

Before you begin, gather this connection information:

- Fully qualified server name that hosts the database you want to connect to; for example, myserver-20171113.database.windows.net
- (Optional) Name of the database
- Authentication method:
    
    - Username and password
    - Active Directory password
    - Azure Active Directory via OAuth (integrated)
        
        **Note:** To use this option, your system administrator must enable “user consent” in your organization's Azure Active Directory tenant. For more information, see Microsoft documentation on [configuring user consent](https://docs.microsoft.com/en-us/azure/active-directory/manage-apps/configure-user-consent?tabs=azure-portal).
    - Active Directory Service Principal. For more information on this authentication method, see [Azure Service Principals](#Azure).
- Sign in credentials depend on the authentication method you choose and can include the following:
    
    - Username and password
    - Active Directory username and password
    - Azure Active Directory instance URL
    - Service Principal ClientID and Client Secret
- Are you connecting to an SSL server?
- Do you want to set the database isolation level to read uncommitted data?
- (Optional) Initial SQL statement to run every time Tableau connects

### Driver required

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/support/drivers) page where you can find driver links and installation instructions.

## Make the connection and set up the data source

1. Start Tableau and under **Connect**, select **Azure Synapse Analytics**. For a complete list of data connections, select **More** under **To a Server**. Then do the following:
    1. Enter the URL for the server that you want to connect to.
    2. (Optional) Enter a database name if you want to connect to a contained database.
    3. Specify how you want to sign in to the server — with a username and password, with an Active Directory username and password, using an Active Directory Principal, or using an integrated Azure Active Directory sign-in via OAuth.
    4. Type your user name and password. If using a Service Principal, use the ClientID for user name, and the Client Secret for password.  
        Or, if you use Azure Active Directory via OAuth, type an Azure Active Directory instance URL. See documentation from Microsoft on [endpoints](https://docs.microsoft.com/en-us/azure/active-directory/develop/active-directory-v2-protocols#endpoints) for more details.
        
        **Note:** If your organization uses more than one Azure Active Directory tenant, the Azure Active Directory instance URL must match the tenant where the database is configured. You can find the tenant ID in your Azure portal, or from your Azure administrator.
    5. Select the Require SSL check box when connecting to an SSL server.
    6. Specify whether to Read uncommitted data. This option lets Tableau run at the read-uncommitted isolation level. Long queries from Tableau, including extract refreshes, can lock the database and delay transactions. Select this option to allow queries to read rows that have been modified by other transactions even when they have not been committed yet. When this option is cleared, Tableau uses the default isolation level specified by the database.
    7. (Optional) Select Initial SQL to specify a SQL command to run at the beginning of every connection, such as when you open the workbook, refresh an extract, sign in to Tableau Server, or publish to Tableau Server. For more information, see [Run Initial SQL](https://help.tableau.com/current/pro/desktop/en-us/connect_basic_initialsql.htm).
    8. Select Sign In.
        
        If Tableau can't make the connection, verify that your credentials are correct. If you still can't connect, your computer is having trouble locating the server. Contact your network administrator or database administrator for more assistance.
2. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. From the Database drop-down list, select a database.
    3. Under Table, select a table or use the search field to search for a table by name.
        
        You can also specify a stored procedure in the database. For more information about stored procedures, including a list of constraints specific to SQL Server databases, see [Use a Stored Procedure](https://help.tableau.com/current/pro/desktop/en-us/connect_basic_stored_procedures.htm).
    4. Drag a table to the canvas, and then select the sheet tab to start your analysis.
        
        Use custom SQL to connect to a specific query rather than the entire data source. For more information, see [Connect to a Custom SQL Query](https://help.tableau.com/current/pro/desktop/en-us/customsql.htm).

**Note:** Tableau Desktop does not support the Microsoft SQL Server TIME data type. Fields of this data type are not imported and do not appear in Tableau Desktop. If included in stored procedures, TIME data type fields will not appear in Tableau Desktop. For more information, see [Use a Stored Procedure](https://help.tableau.com/current/pro/desktop/en-us/connect_basic_stored_procedures.htm).

## Sign in on a Mac

If you use Tableau Desktop on a Mac, when you enter the server name to connect, use a fully qualified domain name, such as `mydb.test.ourdomain.lan`, instead of a relative domain name, such as `mydb` or `mydb.test`.

Alternatively, you can add the domain to the list of Search Domains for the Mac computer so that when you connect, you need to provide only the server name. To update the list of Search Domains on macOS 13 and later, go to **System Settings** > **Network**, select the network service you use, click **Details**, and then select **DNS**.

> [!WARNING]
> 
> **Note:** Even though the **Azure Active Directory via OAuth** option shows up on the Azure SQL Synapse Analytics connector window, it isn't supported for MAC.

## Azure Service Principals

Tableau supports using a Service Principal with Azure Synapse and Azure SQL Database connectors. An Azure Service Principal is a security identity facilitating user access to Azure resources through hosted services, applications such as Tableau, and automated tools. It employs role-based restrictions to manage access to resources, allowing users to regulate the level of access and which resources can be reached. Originating from Azure Active Directory, service principals utilize role-based access controls. They can be used to authenticate Tableau applications when connecting to Azure Synapse or Azure SQL Databases.

To create a Service Principal for use with authentication in Microsoft Entra (formerly known as Azure Active Directory), [follow these instructions](https://learn.microsoft.com/en-us/entra/identity-platform/howto-create-service-principal-portal) from Microsoft.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.