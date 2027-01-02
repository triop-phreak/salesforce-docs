---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a81c7af5d717fed6b41116a4fe67ca846ac0f0cb87df35483faeb74bec004d7
title: Connect to Data by Using Tableau Server or Tableau Cloud
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_tableauserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_tableauserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4abf8751fdf7d33ce7ce60d85c625353b4b13d763733c68487a1b9329675f310
description: Connect to published data sources by signing in to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Skip to main content](#main-content)

# Connect to Data by Using Tableau Server or Tableau Cloud

When Tableau Catalog is enabled in your environment, there are additional connection options. For more information, see "About Tableau Catalog" in the [Tableau Server](https://help.tableau.com/current/server/en-us/dm_catalog_overview.htm) or [Tableau Cloud](https://help.tableau.com/current/online/en-us/dm_catalog_overview.htm) Help, "About Virtual Connections and Data Policies" in the [Tableau Server](https://help.tableau.com/current/server/en-us/dm_vconn_overview.htm) or [Tableau Cloud](https://help.tableau.com/current/online/en-us/dm_vconn_overview.htm) help, and [Connecting to published data sources](https://help.tableau.com/current/prep/en-us/prep_connect.htm#published_datasource) in the Tableau Prep Builder help.

## Connect from Tableau Desktop

1. Start Tableau Desktop and on the Connect pane, under Search for Data, select Tableau Server.
2. To connect to Tableau Server, enter the name of the server and then select Connect.
    
    To connect to Tableau Cloud, select Tableau Cloud under Quick Connect.
    
    ![Tableau Server Sign In dialog box](/tableau/current/en-us/pro/desktop/en-us/Img/examples_tableau_server_sign_in.png)
    
    **Tip:** If you don't sign out, Tableau Desktop saves your server connection, so you can skip step 3. You can also skip it if Kerberos is enabled on Tableau Server and your computer has valid credentials. For more information, see [Automatically keep Tableau Desktop connected to Tableau Cloud or Tableau Server](https://help.tableau.com/current/pro/desktop/en-us/sign_in_server.htm#Automati).
3. To sign in:
    - For Tableau Server, enter your user name and password.
    - For Tableau Cloud, enter your email address and password.
4. Select data to connect to. The Search for Data dialog displays a scrollable list of mixed content that's popular. If you have a Data Management license, you can connect to data with a virtual connection, and if you have Data Management with Tableau Catalog enabled, you can also connect to external assets, like databases, files, and tables.
    
    The responsive search field shows a list of suggestions that updates as you enter text. Filter search results by type of data, certification status, or other filters that depend on the type of data selected. For example, some types of data may allow you to filter based on tags, connection type, data quality warnings, or other criteria. Older versions of the dialog look and function slightly differently, but the overall function is similar.
    
    ![Search for Data page](/tableau/current/en-us/pro/desktop/en-us/Img/search_for_data_desktop.png)
    
    Note:
    
    - Data that you don't have Connect permissions for is unavailable (gray).
    - External assets (databases, files, and tables) are unavailable (gray) until Catalog finishes ingesting them.
    - If you select a cube (multidimensional) data source, the Create Local Copy dialog box appears, and you must create a local copy of the data before you can start your analysis.
    - In Web Authoring, you can make a connection with a subset of the data connectors that Tableau Desktop supports. If a data source, database, file, or table is grayed out, you can't connect from Tableau Server or Tableau Cloud. You can, however, connect from the Tableau Desktop Connect pane, if you have the correct permissions.
5. After you select the data you want to connect to, click Connect.
6. Select the sheet tab to start your analysis.

Data sources published to Tableau Server or Tableau Cloud are shown in the Data pane with a Tableau icon.

![Example of Tableau icon](/tableau/current/en-us/pro/desktop/en-us/Img/examples_tableau_server_icon.png)

You might want to download a local copy of the data source so that you can, for example, work offline or make changes to a data source without modifying the original. To download a local copy, on the Data menu, select the data source, and then select Create Local Copy. A duplicate of the data source is added to the Data pane.

## Sign in on a Mac

If you use Tableau Desktop on a Mac, when you enter the server name to connect, use a fully qualified domain name, such as `mydb.test.ourdomain.lan`, instead of a relative domain name, such as `mydb` or `mydb.test`.

Alternatively, you can add the domain to the list of Search Domains for the Mac computer so that when you connect, you need to provide only the server name. To update the list of Search Domains on macOS 13 and later, go to **System Settings** > **Network**, select the network service you use, click **Details**, and then select **DNS**.

## Connect to published data sources while web authoring

Tableau Desktop users who create and customize data connections for Tableau use can publish their data sources to Tableau Server or Tableau Cloud. Publishing enables sharing data among colleagues, including those who don't use Tableau Desktop, but have permission to edit workbooks in the web editing environment.

If you have permission to edit workbooks in a browser, follow these steps to connect to published data sources when you’re signed in to Tableau Server or Tableau Cloud. For more information see [Edit Tableau Views on the Web](https://help.tableau.com/current/pro/desktop/en-us/web_author_build_view.htm) and [Using Tableau on the Web](https://help.tableau.com/current/pro/desktop/en-us/web_author_home.htm).

**Note:** To connect to data, you need permission to create and edit views.

### Add more data to an existing view

1. On a Tableau Server or Tableau Cloud site, select a view to edit.
2. In editing mode, click the New Data Source icon ![New Data Source icon.](/tableau/current/en-us/pro/desktop/en-us/Img/datasource_using1.png).
3. In the Connect to Data page, the options you can see and select from depend on your permissions:
    - On this site. Select a published data source from the list, and then select Add data source.
        
        When Tableau Catalog is enabled in your environment, you can select Data Sources, Databases and Files, or Tables and Objects from the Content Type drop-down list. Then select the data you want to connect to and click Connect.
    - Files. Drag and drop a file or upload one from your computer.
    - Connectors. Connect to your data using one of the connectors listed.

### Create a workbook with a published data source

You can also connect to a published data source when creating a new workbook:

1. On a Tableau Server or Tableau Cloud site, navigate to the Explore page, and select All Data Sources from the drop-down list.
2. In the list, select the check box next to the data you want to use.
3. At the top of the page, from the Actions drop-down menu, select New Workbook.

For information about connecting to data when you're authoring on the web, see [Creators: Connect to Data on the Web](https://help.tableau.com/current/pro/desktop/en-us/creator_connect.htm).