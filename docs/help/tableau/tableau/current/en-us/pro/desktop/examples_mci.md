---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c27cdee099852508f3edc88ad185f06245012454e9ad65fa7a384e33b7135adc
title: Marketing Cloud Intelligence
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_mci.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_mci.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68964f385afdc7bd9468943e1e78743c5594035cc5bfba77ad163fb7e5f955ea
description: Connect Tableau to Marketing Cloud Intelligence (formerly Datorama) and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Marketing Cloud Intelligence

**Note:** The Marketing Cloud Intelligence connector replaced the Datorama connector.

This article describes how to connect Tableau to Marketing Cloud Intelligence.

## Before you begin

Before you begin, gather this connection information:

- Name of the environment and workplace ID that you want to connect to
- User name and password
- (Optional) Initial SQL statement to run every time Tableau connects

### Driver required

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/support/drivers) page where you can find driver links and installation instructions.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select Marketing Cloud Intelligence. For a complete list of data connections, select More under To a Server. Then do the following:

1. Choose the environment you want to work in.
2. Enter the workplace ID.
3. Enter the access token from [Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=sf.datorama.htm&language=en_US&type=5).
4. Select Sign In.
    
    If Tableau can't make the connection, verify that your credentials are correct. If you still can't connect, your computer is having trouble locating the server. Contact your network administrator or database administrator for more assistance.

3. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. From the Database drop-down list, select a database.
    3. Under Table, select a table or use the search field to search for a table by name.
    4. Drag a table to the canvas, and then select the sheet tab to start your analysis.
        
        Use custom SQL to connect to a specific query rather than the entire data source. For more information, see [Connect to a Custom SQL Query](https://help.tableau.com/current/pro/desktop/en-us/customsql.htm).

## Sign in on a Mac

If you use Tableau Desktop on a Mac, when you enter the server name to connect, use a fully qualified domain name, such as `mydb.test.ourdomain.lan`, instead of a relative domain name, such as `mydb` or `mydb.test`.

Alternatively, you can add the domain to the list of Search Domains for the Mac computer so that when you connect, you need to provide only the server name. To update the list of Search Domains on macOS 13 and later, go to **System Settings** > **Network**, select the network service you use, click **Details**, and then select **DNS**.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.