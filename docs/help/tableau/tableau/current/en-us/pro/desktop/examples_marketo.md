---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0199fcda161851fc7b77f9a15057bac8f22ddee270474046f47771aec2577624
title: Marketo
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_marketo.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_marketo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce88a5adf055e953fe6effc7ed9b23716f9883869907a61fe7e58315270ee138
description: Connect Tableau to Marketo and set up the data source.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Marketo

This article describes how to connect Tableau to Marketo and set up the data source.

**Note:** This connector replaces the deprecated Marketo connector documented below in [Marketo (deprecated)](#Marketo_deprecated).

## Before you begin

Before you begin, gather this connection information:

- REST Endpoint URL
- Client ID
- Client Secret

### Driver required

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/support/drivers) page where you can find driver links and installation instructions.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select Marketo. For a complete list of data connections, select More under To a Server. Then do the following:
    1. Enter REST endpoint URL.
    2. Enter the OAuth client ID, and secret.
    3. Choose whether to use the Bulk Extract API.
    4. Select Sign In.
        
        **Note:** If Tableau can't make the connection, verify that your credentials are correct. If you still can't connect, contact your database or network administrator.
2. On the data source page, complete the following steps:
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. From the Database drop-down list, select a database.
    3. Under Table, select a table or use the search field to search for a table by name.
    4. Drag the table to the canvas, and then select the sheet tab to start your analysis.

Marketo (deprecated)

> [!WARNING]
> 
> The Marketo connector will be retired on July 1, 2026. The connector was deprecated with the 2023.1 release. You can use the connector until it’s been retired. Once the connector is retired, it’s removed from the Tableau user interface and any data sources using the connector will no longer work as expected.

**Important:** This topic describes a deprecated connector that will be retired in an upcoming release. Once this deprecated connector is retired this documentation will be removed.

## Before you begin

Before you begin, gather this connection information:

- Custom Service Endpoint
- Client ID
- Client Secret

For details about how to create the custom service information you need from Marketo to connect, see the [Custom Service](http://developers.marketo.com/documentation/rest/custom-service/) topic on the Marketo website.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select Marketo. For a complete list of data connections, select More under To a Server. Then do the following:
    1. Enter your Custom Service Endpoint, Client ID, and Client Secret.
    2. Select Sign In.
    3. Select Filter Type: Relative date range or Fixed date range, and then select or specify the range.
    4. Select Connect to authorize Marketo to securely share your data with Tableau Desktop.  
        
        If Tableau can't make the connection, verify that your credentials are correct. If you still can't connect, your computer is having trouble locating the server. Contact your network or Marketo administrator.
2. On the data source page, do the following:
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. Under Table, select a table and drag it to the top of the canvas.
    3. Select the sheet tab to start your analysis.  
        
        After you select the sheet tab, Tableau imports the data by creating an extract. Note that Tableau Desktop supports only extracts for Marketo. You can update the data by refreshing the extract. For more information, see [Extract Your Data](https://help.tableau.com/current/pro/desktop/en-us/extracting_data.htm).
        
        Creating extracts may take some time depending on the amount of data that is included.

### Bulk API retrieves data for some tables

Tableau uses the bulk API to retrieve data for the **All Activities**, **Leads**, and **Leads by List - <list name>** tables, thereby reducing the number of API calls. For more information, see the [Bulk Extract](https://developers.marketo.com/rest-api/bulk-extract/) documentation on the Marketo website.

You can use the Daily API Usage and Weekly API Usage tables to monitor your API usage.

## Use Accelerators

You can use an Accelerator to quickly build informative dashboard designs made specifically for key business metrics on Tableau Desktop and Tableau Cloud. For more information, see [Use Accelerators to Quickly Visualize Data](https://help.tableau.com/current/pro/desktop/en-us/accelerators.htm).

## Date range selections can impact performance

It’s tempting to gather as much data as possible when you do an analysis, however, retrieving records from Marketo can be time-consuming. Tableau doesn’t know how much data there is in a particular date range until it retrieves the data. For this reason, you should restrict your date range at first, and then expand after you evaluate performance.

To give you a rough idea of how much time it might take to retrieve data from Marketo, tests were conducted using a high-speed connection. This table shows how long it took in the test environment to retrieve a given number of records.

<table cellspacing="0" class="TableStyle-Basic-Border" style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;border-collapse: separate;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');">
                            <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                            <col class="TableStyle-Basic-Border-Column-Column1">
                            </colgroup><tbody>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Number of records</th>
                                    <th class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                        <p>Time to retrieve</p>
                                    </th>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>1,000</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                        <p>4.5 seconds</p>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>10,000</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                        <p>45 seconds</p>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>100,000</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                        <p>8 minutes</p>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                        <p>1,000,000</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                        <p>75 minutes</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.