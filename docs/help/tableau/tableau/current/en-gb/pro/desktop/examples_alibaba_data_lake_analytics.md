---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b74789554528d961df24d5feca68eb2258f3d5d5826313ab677e7ab4efb23bbe
title: Alibaba Data Lake Analytics
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/examples_alibaba_data_lake_analytics.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/examples_alibaba_data_lake_analytics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23e035de85a6a23fffe527d63befd9be7b7f417bf74101851b5b345109ab013c
description: Connect Tableau to Alibaba Data Lake Analytics and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Skip to main content](#main-content)

# Alibaba Data Lake Analytics

This topic describes how to connect Tableau to Alibaba Data Lake Analytics and set up the data source.

## Before you begin

Before you begin, gather this connection information:

- Name or IP address for the server that hosts the database you want to connect to
- Port number
- Database name
- Username and password
- (Optional) Initial SQL statement to run every time Tableau connects

### Driver required

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/en-gb/support/drivers) page where you can find driver links and installation instructions.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select Alibaba Data Lake Analytics. For a complete list of data connections, select More under To a Server. Then do the following:
    
    1. Enter the name or IP address for the Server.
    2. Enter the Port number.
    3. Enter the Database name.
    4. Enter the Username and Password.
    5. (Optional) Select Initial SQL to specify a SQL command to run at the beginning of every connection, such as when you open the workbook, refresh an extract, sign in to Tableau Server or publish to Tableau Server. For more information, see [Run Initial SQL](https://help.tableau.com/current/pro/desktop/en-gb/connect_basic_initialsql.htm).
    6. Select Sign In.
        
        If Tableau can’t make the connection, verify that your credentials are correct. If you still can't connect, your computer is having trouble locating the server. Contact your network administrator or database administrator for more assistance.
2. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. Under Table, select a table or search for a table by name.
    3. Drag the table to the canvas, and then select the sheet tab to start your analysis.
        
        Use custom SQL to connect to a specific query rather than the entire data source. For more information, see [Connect to a Custom SQL Query](https://help.tableau.com/current/pro/desktop/en-gb/customsql.htm).

## Sign in on a Mac

If you use Tableau Desktop on a Mac, when you enter the server name to connect, use a fully qualified domain name, such as mydb.test.ourdomain.lan, instead of a relative domain name, such as mydb or mydb.test.

Alternatively, you can add the domain to the list of Search Domains for the Mac computer so that when you connect, you need to provide only the server name. To update the list of Search Domains, go to System Preferences > Network > Advanced, and then open the DNS tab.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-gb/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyse it.
- [Build Charts and Analyse Data](https://help.tableau.com/current/pro/desktop/en-gb/design_and_analyze.htm) – Begin your data analysis.