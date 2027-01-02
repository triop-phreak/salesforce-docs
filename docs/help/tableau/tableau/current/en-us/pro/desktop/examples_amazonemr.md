---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 94f96ff8e422e6b17c8ea094a2a52d14a6ffdf6e652abf8f3dd259f1a8d8905e
title: Amazon EMR Hadoop Hive
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_amazonemr.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_amazonemr.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5f741bf6521253bd11f75379ae0e77a8ab3984dd9e4caa83b340f3914f97e1a8
description: Connect Tableau to an Amazon EMR Hadoop Hive database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Amazon EMR Hadoop Hive

This article describes how to connect Tableau to an Amazon EMR (Elastic MapReduce) Hadoop Hive database and set up the data source.

> [!WARNING]
> 
> **Important:** As of release 2026.1, this connector will no longer be available in Tableau Cloud for live connections or web authoring. We suggest you use Tableau Bridge if you need to use Amazon EMR Hadoop Hive data in Tableau Cloud.

## Before you begin

Before you begin, gather this connection information:

- Name of the server that hosts the database you want to connect to and port number
- Authentication method:
    
    - No Authentication
    - Kerberos
    - Username
    - Username and password
    - Microsoft Azure HDInsight Service (starting in version 10.2.1)
- Transport options depend on the authentication method you choose and can include the following:
    
    - Binary
    - SASL
    - HTTP
- Sign-in credentials depend on the authentication method you choose and can include the following:
    
    - User name
    - Password
    - Realm
    - Host FQDN
    - Service Name
    - HTTP Path
- Are you connecting to an SSL server?
- (Optional) Initial SQL statement to run every time Tableau connects

### Driver required

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/support/drivers) page where you can find driver links and installation instructions.

Note: Make sure you use the latest available drivers. To get the latest drivers, see [Amazon EMR Hadoop Hive](http://www.tableau.com/support/drivers#awshadoophive) on the Tableau Driver Download page.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select Amazon EMR Hadoop Hive. For a complete list of data connections, select More under To a Server. Then do the following:
    
    1. Enter the name of the server that hosts the database and the port number to use.
    2. In the Authentication drop-down list, select the authentication method to use. The information you are prompted to provide depends on the authentication method you choose.
    3. If the Transport drop-down list is available, select the type of transport to use.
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

## Sign in on a Mac

If you use Tableau Desktop on a Mac, when you enter the server name to connect, use a fully qualified domain name, such as `mydb.test.ourdomain.lan`, instead of a relative domain name, such as `mydb` or `mydb.test`.

Alternatively, you can add the domain to the list of Search Domains for the Mac computer so that when you connect, you need to provide only the server name. To update the list of Search Domains on macOS 13 and later, go to **System Settings** > **Network**, select the network service you use, click **Details**, and then select **DNS**.

## Work with Hadoop Hive data

### Work with date/time data

Tableau supports TIMESTAMP and DATE types natively. However, if you store date/time data as a string in Hive, be sure to store it in ISO format (YYYY-MM-DD). You can create a calculated field that uses the DATEPARSE or DATE function to convert a string to a date/time format. Use DATEPARSE() when working with an extract, otherwise use DATE(). For more information, see [Date Functions](https://help.tableau.com/current/pro/desktop/en-us/functions_functions_date.htm).

For more information about Hive data types, see [Dates](https://cwiki.apache.org/confluence/display/Hive/Languagemanual+Types#LanguageManualTypes-date) on the Apache Hive website.

### NULL value returned

A NULL value is returned when you open a workbook in Tableau 9.0.1 and later and 8.3.5 and later 8.3.x releases that was created in an earlier version and has date/time data stored as a string in a format that Hive doesn't support. To resolve this issue, change the field type back to String and create a calculated field using DATEPARSE() or DATE() to convert the date. Use DATEPARSE() when working with an extract, otherwise use the DATE() function.

### High latency limitation

Hive is a batch-oriented system and is not yet capable of answering simple queries with very quick turnaround. This limitation can make it difficult to explore a new data set or experiment with calculated fields. Some of the newer SQL-on-Hadoop technologies (for example, Cloudera's Impala and Hortonworks' Stringer project) are designed to address this limitation.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.