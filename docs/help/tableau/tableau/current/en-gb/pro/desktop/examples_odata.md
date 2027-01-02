---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d0670d21555a2acbfe8d7f296bb52159b8b20ede2ac7807d5c519e8b645726e9
title: OData
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/examples_odata.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/examples_odata.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5aff3c512a4a353c05507d720a40a0a0bf17f415e439720e88502bcaff5f58d5
description: Connect Tableau to an OData data source (V1, V2, and V4).
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# OData

This article describes how to connect Tableau to an OData data source. Tableau connects to OData V1, V2, and V4.

## Before you begin

Before you begin, gather this connection information:

- Server URL for the data you want to connect to
- Sign-in credentials (user name and password), if necessary

## Make the connection and set up the data source

1. Start Tableau and under Connect, select OData. For a complete list of data connections, select More under To a Server. Then do the following:
    1. In **Server**, type one of the following:
        - A service URL to access all feeds inside the service.
        - A feed URL to access a specific data feed.
    2. From the **Authentication** dropdown, select the authentication mode for this connection.
        
        - If you select Username and Password, also type a username and password.
        
        - Otherwise, select **No Authentication**.
    3. Select Sign In.
        
        If Tableau can’t make the connection, verify that your credentials are correct. If you still can't connect, your computer is having trouble locating the server. Contact your network administrator or database administrator for more assistance.
2. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
        
        Note: If you publish the data source to Tableau Server or Tableau Cloud, the data source name is limited to 255 characters. Longer names cause a `RepositoryException` error.
    2. Select the sheet tab to start your analysis.
        
        After you select the sheet tab, Tableau imports the data by creating an extract. For more information about extracts, see [Extract Your Data](https://help.tableau.com/current/pro/desktop/en-gb/extracting_data.htm).
        
        **Note:** Tableau Desktop only supports extracts for OData.

## OData connector support

- The OData connector supports only extracts, which means that some OData V4 functionality isn’t supported. For example, interactive query arguments such as `$expand` or `$select`.
- Tableau supports these OData versions and formats:
    - OData V1 and V2 – We support OData XML/Atom format for feed responses.
    - OData V4 and V4.01 – We support OData-JSON format for feed responses.
- Tableau assumes metadata documents for all supported OData services are in XML format.
- Collection-valued properties aren’t supported, Tableau interprets them as nulls.

**Note:** Tableau can't guarantee that using a third-party OData service, such as Intelex, or using a feed will result in successfully connecting and extracting data. Tableau customer support gives a basic level of troubleshooting for third-party OData connections. Tableau customer support doesn't have access to Apache Olingo library. Contact your system administrator for in-depth OData troubleshooting.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-gb/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyse it.
- [Build Charts and Analyse Data](https://help.tableau.com/current/pro/desktop/en-gb/design_and_analyze.htm) – Begin your data analysis.