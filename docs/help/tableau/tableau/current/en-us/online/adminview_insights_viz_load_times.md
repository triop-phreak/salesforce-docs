---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8acd7dde8700cf7aeca49428f0e986dfb3973595f899124b1d8b3730997e888f
title: Viz Load Times Data Source
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/adminview_insights_viz_load_times.md
canonical_url: https://help.tableau.com/current/online/en-us/adminview_insights_viz_load_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c5234e557dfe8162013cc854bfdf2607f3afa9f3bea42f5a529cda8a9f8e231
description: Build custom views from the Viz Load Times data source to analyze how long site views take to load.
---
[Skip to main content](#main-content)

# Viz Load Times Data Source

Viz Load Times contains the load time information for views on your site to help content authors better understand the user experience when loading views.

## Create custom views

If you're a site admin or someone who has been granted access to the Admin Insights project, you can access the Admin Insights data sources directly from Tableau Cloud using Web Authoring or through Tableau Desktop to build custom views. For more information about connecting to Admin Insights data sources, see [Use Admin Insights to Create Custom Views](https://help.tableau.com/current/online/en-us/adminview_insights.htm).

### Example: Which views take the longest to load?

Use the following steps to create a view that displays load times, helping to identify which views take the longest to load.

1. Connect to the Viz Load Times data source.
2. From the Data pane, drag Item Name to the Rows shelf and Duration to the Columns shelf.
3. From the Data pane, drag Status Code Type to the Filters shelf and select the Success checkbox.
4. In the Columns shelf, right-click Dimensions and select Measure (Count) > Median.

## Do more with your data

Using Tableau Prep, you can join Viz Load Times with other Admin Insights data sources on the following fields to get more visibility into your site. If you're analyzing data from multiple Tableau Cloud sites, you must also join on "Site LUID = Site LUID".

- Join Viz Load Times to TS Events and Site Content on "Item Repository URL = Item Repository URL"
- Join Viz Load Times to TS Events and Site Content on "Item Type = Item Type"

For more information, see [Aggregate, Join, or Union Data](https://help.tableau.com/current/prep/en-us/prep_combine.htm) in Tableau Prep Help.

## Data schema

The following table lists the fields included in the Viz Load Times data source. Each row of data corresponds to a request for a content item and the load duration, measured in seconds.

<table class="simple-table" style="max-width: 100%;">
                    <colgroup><col style="width: 25%;">
                    <col style="width: 25%;">
                    <col style="width: 15%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Folder</th>
                            <th>Field Name</th>
                            <th>Type</th>
                            <th>Description</th>
                        </tr>
                        <tr>
                            <td rowspan="6">Item</td>
                            <td>Item Hyperlink</td>
                            <td>String</td>
                            <td>Full URL of the item on the site</td>
                        </tr>
                        <tr>
                            <td>Item Luid</td>
                            <td>String</td>
                            <td>LUID of the item (data source or view) that was requested.</td>
                        </tr>
                        <tr>
                            <td>Item Name</td>
                            <td>String</td>
                            <td>Display name of the item</td>
                        </tr>
                        <tr>
                            <td>Item Owner Email</td>
                            <td>String</td>
                            <td>Email address of the item owner</td>
                        </tr>
                        <tr>
                            <td>Item Repository URL</td>
                            <td>String</td>
                            <td>A unique name for the item (data source or view) that the request relates to, derived from the ASCII characters in the name, which can be used in URLs to refer to it.</td>
                        </tr>
                        <tr>
                            <td>Item Type</td>
                            <td>String</td>
                            <td>The type of item, either a data source or view.</td>
                        </tr>
                        <tr>
                            <td rowspan="2">Project</td>
                            <td>Project Name</td>
                            <td>String</td>
                            <td>
                                <p>The name of the project that contains the item</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Project Owner User Name</td>
                            <td>String</td>
                            <td>Email address of the project owner</td>
                        </tr>
                        <tr>
                            <td rowspan="7">Request</td>
                            <td>HTTP Request URI</td>
                            <td>String</td>
                            <td>The request URI</td>
                        </tr>
                        <tr>
                            <td>HTTP User Agent</td>
                            <td>String</td>
                            <td>The agent string supplied by the client</td>
                        </tr>
                        <tr>
                            <td>Request ID</td>
                            <td>String</td>
                            <td>Primary key for the request</td>
                        </tr>
                        <tr>
                            <td>Request Time</td>
                            <td>Date-time</td>
                            <td>The date and time that the request started, in UTC.</td>
                        </tr>
                        <tr>
                            <td>Request Time (local)</td>
                            <td>Date-time</td>
                            <td>The date and time that the request started, adjusted by the Timezone parameter.</td>
                        </tr>
                        <tr>
                            <td>Status Code</td>
                            <td>Number</td>
                            <td>The status returned to the client</td>
                        </tr>
                        <tr>
                            <td>Status Code Type</td>
                            <td>String</td>
                            <td>The type of status code. The value 1 = Informational response, 2 = Success, 3 = Redirect, 4 = Client error, and 5 = Server error.</td>
                        </tr>
                        <tr>
                            <td rowspan="2">Workbook</td>
                            <td>Workbook Name</td>
                            <td>String</td>
                            <td>For views, the name of their parent workbook that contains the item requested.</td>
                        </tr>
                        <tr>
                            <td>Workbook Owner User Name</td>
                            <td>String</td>
                            <td>For views, the email address of the owner of the parent workbook that contains the item requested.</td>
                        </tr>
                        <tr>
                            <td rowspan="2">-</td>
                            <td>Admin Insights Published At</td>
                            <td>Date-time</td>
                            <td>Date and time the Admin Insights data source was last published in UTC</td>
                        </tr>
                        <tr>
                            <td>Timezone</td>
                            <td>String</td>
                            <td>Specifies the timezone for displaying dates. This field represents an integer value used to determine the number of hours to offset from UTC. It doesn't account for Daylight Saving Time adjustments.</td>
                        </tr>
                    </tbody>
                </table>