---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8002b27fec86d13e4cbbefd2a4bd6f2e328371a52a7ab983afbb8e0a3c5ac0a8
title: Oracle Eloqua
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_eloqua.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_eloqua.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d15e947d2c01c446953229c1f2e4c9cc970d777ea0e32a231fe1a0cbbdf94dae
description: Connect Tableau to Oracle Eloqua and set up the data source.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Oracle Eloqua

This topic describes how to connect Tableau to Oracle Eloqua and set up the data source.

**Note:** This connector replaces the deprecated Eloqua connector documented below in [Eloqua (deprecated)](#Eloqua_\(deprecated\)).

## Before you begin

Before you begin, gather this connection information:

- You must be a member of the following Eloqua security groups:
    
    - Advanced Users - Marketing
    - API Users
- Company Name
- Username
- Password

### Driver required

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/support/drivers) page where you can find driver links and installation instructions.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select Oracle Eloqua. For a complete list of data connections, select More under To a Server. Then do the following:
    1. Enter User, Password, and Company .
    2. Select the **Schema**.
    3. Select Sign In.
        
        **Note:** If Tableau can't make the connection, verify that your credentials are correct. If you still can't connect, your computer is having trouble locating the server. Contact your network or Eloqua administrator.
2. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. From the **Database** drop-down list, select a database.
    3. Under Table, select a table or use the search field to search for a table by name.
    4. Drag the table to the canvas and then select the sheet tab to start your analysis.

Eloqua (deprecated)

> [!WARNING]
> 
> The Oracle Eloqua connector is deprecated as of the 2023.1 release. You can use the connector until it’s been retired. Once the Connector is retired, it will be removed from the Tableau user interface and any data sources using the connector will no longer work as expected. The deprecated connector will be retired 1-2 releases after the replacement connector is made available.

**Important:** This topic describes a deprecated connector that will be retired in an upcoming release. Once this deprecated connector is retired this documentation will be removed.

## Before you begin

Before you begin, gather and confirm this information for connecting:

- You must be a member of the following Eloqua security groups:
    
    - Advanced Users - Marketing
    - API Users
- Company Name
- Username
- Password

## Make the connection and set up the data source

1. Start Tableau and under Connect, select Oracle Eloqua. For a complete list of data connections, select More under To a Server. Then do the following:
    1. Enter Company Name, Username, and Password, and then select Sign In.
    2. Select Filter Type: Relative date range or Fixed date range, and then select or specify the range.
    3. Select Connect.
        
        If Tableau can't make the connection, verify that your credentials are correct. If you still can't connect, your computer is having trouble locating the server. Contact your network or Eloqua administrator.
        
        After your credentials are verified, the Eloqua connector will only prompt you to authenticate when necessary. The Sign Out option will start the authentication process again.
        
        ![A window with options for connecting to Oracle Eloqua.](/tableau/current/en-us/pro/desktop/en-us/Img/example_eloqua_2.png)
2. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. Under Table, select a table and drag it to the top of the canvas.
    3. Select the sheet tab to start your analysis.
        
        After you select the sheet tab, Tableau imports the data by creating an extract. Note that Tableau Desktop supports only extracts for Eloqua. You can update the data by refreshing the extract. For more information, see [Extract Your Data](https://help.tableau.com/current/pro/desktop/en-us/extracting_data.htm).
        
        Creating extracts may take some time depending on the amount of data that is included.

## Use Accelerators

You can use an Accelerator to quickly build informative dashboard designs made specifically for key business metrics on Tableau Desktop and Tableau Cloud. For more information, see [Use Accelerators to Quickly Visualize Data](https://help.tableau.com/current/pro/desktop/en-us/accelerators.htm).

Date range selections can impact performance

It’s tempting to gather as much data as possible when you do an analysis, however, retrieving records from Eloqua can be time-consuming. Tableau doesn’t know how much data there is in a particular date range until it retrieves the data. For this reason, you should restrict your date range at first, and then expand after you evaluate performance. You can modify the date range on the Data Source page. Under Connections, select the drop-down arrow for the connection and select Edit connection.

To give you a rough idea of how much time it might take to retrieve data from Eloqua, tests were conducted using a high-speed connection. This table shows how long it took in the test environment to retrieve a given number of records. The connector retrieves 1000 records per request.

<table style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;border-collapse: separate;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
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
                                        <p>50,662 records</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                        <p>3 minutes 17 seconds</p>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>95,214 rows</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                        <p>6 minutes 14 seconds</p>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                        <p>194,679 rows</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                        <p>12 minutes 55 seconds</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

Eloqua limits

### Field limits

Some Eloqua tables can be customized to have more than 250 fields. Tableau currently retrieves the first 250 fields and ignores the rest. When you select an Events, Custom Objects, Contracts, or Accounts table, Tableau will display a warning if there are more fields than Tableau can retrieve.

### Daily table request limits

Each table requested by Tableau counts against a daily Eloqua request limit of 2000. When the limit is exceeded, Eloqua operations might choose to disable Tableau, in which case, they will contact the account owners. You can monitor your daily usage in Eloqua using the Eloqua Marketing Operations Center.

### Incremental Refresh

For all the activity labels (with the exception of "Activities- all"), you can now implement incremental refreshes. For more information, please see [Refresh Extracts](https://help.tableau.com/current/pro/desktop/en-us/extracting_refresh.htm).

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.