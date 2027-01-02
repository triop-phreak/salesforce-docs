---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa962a796b8a4a724f2a982d9d4842e31771bbdd8155936ecdcf9ad7d0d1bda5
title: Firebird 3
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/examples_firebird.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/examples_firebird.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d0e4cbfc03d148204699d02b88fdbaec60a1cf9a313600043f8ab4724dc2f14f
description: Connect Tableau to a Firebird 3 database and set up the data source.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Firebird 3

This article describes how to connect Tableau to a Firebird database and set up the data source.

**Note:** In version 2020.1, the Firebird 3 connector replaced the Firebird connector. If you're using an earlier version of Tableau, go to the [Tableau Help](https://www.tableau.com/en-gb/support/help) page and select the version you need from the drop-down list on the left. Then search for "Firebird" to find information on that connector.

## Before you begin

Before you begin, gather this connection information:

- Name of the server that hosts the database you want to connect to
- Location of the database
- Username and password

### Driver required

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/en-gb/support/drivers) page where you can find driver links and installation instructions.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select Firebird 3. For a complete list of data connections, select More under To a Server. Then do the following:
    
    1. Enter the name of the server that hosts the database.
    2. Enter the database, or browse to the location of the database.
    3. Enter the username and password, and then select Sign In.
        
        If Tableau can’t make the connection, verify that your credentials are correct. If you still can't connect, your computer is having trouble locating the server. Contact your network administrator or database administrator for more assistance.
2. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. Select a table, drag it to the canvas and then select the sheet tab to start your analysis.

Starting in 2019.2, the Firebird connector no longer supports custom SQL connections.

## Sign in on a Mac

If you use Tableau Desktop on a Mac, when you enter the server name to connect, use a fully qualified domain name, such as mydb.test.ourdomain.lan, instead of a relative domain name, such as mydb or mydb.test.

Alternatively, you can add the domain to the list of Search Domains for the Mac computer so that when you connect, you need to provide only the server name. To update the list of Search Domains, go to System Preferences > Network > Advanced, and then open the DNS tab.

## Upgrade a Firebird extract

Beginning with version 10.5, Tableau has changed the format of extracts to the .hyper format. This format change requires Firebird extracts be opened and saved using an earlier version of Tableau before it can either be used with the current version of Tableau or be upgraded to the .hyper format. When you open and save the Firebird extract in an earlier version of Tableau, the Firebird extract is upgraded to a .tde format. To upgrade a Firebird extract, follow the steps listed below.

1. Get an earlier version of Tableau Desktop. To get an earlier version of Tableau Desktop, see the Tableau [Alternate Downloads Site](https://www.tableau.com/en-gb/support/esdalt) page.
2. Install the earlier version of Tableau Desktop, and then use it to open the Firebird extract.
3. Save the extract.
4. Open the upgraded Firebird extract using the current version of Tableau Desktop. The extract should work as expected.

**Note:** Starting with version 10.5, Tableau uses the .hyper format. You can upgrade your extract from a .tde to a .hyper format by selecting Data > Extract > Upgrade. For more information, see [Extract Upgrade to .hyper Format](https://help.tableau.com/current/pro/desktop/en-gb/extracting_upgrade.htm). For Tableau versions 2024.3 and beyond, you can no longer use or upgrade .tde files.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-gb/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyse it.
- [Build Charts and Analyse Data](https://help.tableau.com/current/pro/desktop/en-gb/design_and_analyze.htm) – Begin your data analysis.