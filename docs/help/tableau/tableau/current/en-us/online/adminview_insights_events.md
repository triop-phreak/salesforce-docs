---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1855eaab6264d728c074b1315eab5daf9b2e0c9f3d15c3c8aed27e4f7709b9eb
title: TS Events Data Source
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/adminview_insights_events.md
canonical_url: https://help.tableau.com/current/online/en-us/adminview_insights_events.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a6c666e7960603c23dc618dcb9446de1830508ef831fae18b6ebd61303dbdbb0
description: Build custom views from the TS Events audit data source covering sign-in, publishing, and view access.
---
[Skip to main content](#main-content)

# TS Events Data Source

TS Events functions as a primary audit data source. It contains data about the various events happening on your site, including sign-in, publishing, and accessing views.

## Create custom views

If you're a site admin or someone who has been granted access to the Admin Insights project, you can access the Admin Insights data sources directly from Tableau Cloud using Web Authoring or through Tableau Desktop to build custom views. For more information about connecting to Admin Insights data sources, see [Use Admin Insights to Create Custom Views](https://help.tableau.com/current/online/en-us/adminview_insights.htm).

### Example: What are the most popular views?

Use the following steps to create a view that displays the most popular views on the site.

1. Connect to the TS Events data source.
2. From the Data pane, drag Item Name to the Rows shelf and Number of Events to the Columns shelf.
3. From the Data pane, drag Item Type to the Filters shelf, and select the View checkbox.

## Do more with your data

Using Tableau Prep, you can join TS Events with other Admin Insights data sources on the following fields to get more visibility into your site. If you're analyzing data from multiple Tableau Cloud sites, you must also join on "Site LUID = Site LUID".

- Join TS Events to TS Users on "Actor User ID = User ID"
- Join TS Events to Site Content on "Item ID = Item ID" and "Item Type = Item Type"

For more information, see [Aggregate, Join, or Union Data](https://help.tableau.com/current/prep/en-us/prep_combine.htm) in Tableau Prep Help.

## Data schema

The following table lists the fields included in the TS Events data source. Each row of data correlates with a single event that occurs on the Tableau Cloud site.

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
                            <td rowspan="5">Who Acted</td>
                            <td>Actor License Role</td>
                            <td>String</td>
                            <td>The license role for the user who initiated the event; one of Creator, Explorer or Viewer.</td>
                        </tr>
                        <tr>
                            <td>Actor Site Role</td>
                            <td>String</td>
                            <td>The site role for the user who initiated the event</td>
                        </tr>
                        <tr>
                            <td>Actor User Id</td>
                            <td>Number</td>
                            <td>The user id of the user who initiated the event.</td>
                        </tr>
                        <tr>
                            <td>Actor User Name</td>
                            <td>String</td>
                            <td>The email address of the user who initiated the event</td>
                        </tr>
                        <tr>
                            <td>Target User Id</td>
                            <td>Number</td>
                            <td>The user ID of the user who was the target of the event.</td>
                        </tr>
                        <tr>
                            <td rowspan="14">What Was Acted Upon</td>
                            <td>Historical Item Name</td>
                            <td>String</td>
                            <td>The name of the Data Source or Workbook the event was performed against, at the time that the event was performed.</td>
                        </tr>
                        <tr>
                            <td>Historical Item Repository Url</td>
                            <td>String</td>
                            <td>
                                <p>A unique, url-style path to the Data Source, Workbook, or View that the event was performed against.
</p>
                                <p>This value preserves the historical path of an item during the time the event was performed.
</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Historical Project Name</td>
                            <td>String</td>
                            <td>The name of the Project within which the event took place, as it was named at the time of the event.</td>
                        </tr>
                        <tr>
                            <td>Item Id</td>
                            <td>Number</td>
                            <td>The Id of the Data Source, Workbook or View the event was performed against.</td>
                        </tr>
                        <tr>
                            <td>Item LUID</td>
                            <td>String</td>
                            <td>The LUID of the data source, workbook, or view the events was performed against.</td>
                        </tr>
                        <tr>
                            <td>Item Type</td>
                            <td>String</td>
                            <td>If the event was performed against content, the value is Data Source, Workbook, or View. Item Type will be NULL if the event wasn't performed against content.</td>
                        </tr>
                        <tr>
                            <td>Item Name</td>
                            <td>String</td>
                            <td>
                                <p>Display name of the item included in the subscription.</p>
                                <p>The current name of the Data Source or Workbook the event was performed against.
</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Item Owner Email</td>
                            <td>String</td>
                            <td>
                                <p>Email address of the item owner.</p>
                                <p>
The email of the user who currently owns the View, Datasource or Workbook the event was performed against.
</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Item Owner Id</td>
                            <td>Number</td>
                            <td>The Id of the user who currently owns the View, Datasource or Workbook the event was performed against.</td>
                        </tr>
                        <tr>
                            <td>Item Repository Url</td>
                            <td>String</td>
                            <td>
                                <p>A unique, url-style path to the Data Source, Workbook or View that the event was performed against.
</p>
                                <p>This value describes the CURRENT path an item is available at. It will be NULL if the event was not performed against one of the three items listed above, or if the item has since been deleted.
</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Project Name</td>
                            <td>String</td>
                            <td>The current name of the Project the event took place in, if it was performed against content.</td>
                        </tr>
                        <tr>
                            <td>Site Luid</td>
                            <td>String</td>
                            <td>The Luid of the Site on which the event took place</td>
                        </tr>
                        <tr>
                            <td>Site Name</td>
                            <td>String</td>
                            <td>The name of the Site on which the event took place</td>
                        </tr>
                        <tr>
                            <td>Workbook Name</td>
                            <td>String</td>
                            <td>The name of the Workbook the event was performed against, at the time that the event was performed.</td>
                        </tr>
                        <tr>
                            <td rowspan="5">What Action Was Taken</td>
                            <td>Event Date</td>
                            <td>Date-time</td>
                            <td>The date and time that the event in question took place, in UTC.</td>
                        </tr>
                        <tr>
                            <td>Event Date (local)</td>
                            <td>Date-time</td>
                            <td>
                                <p>The date and time that the event in question took place, adjusted by the Timezone parameter you've set.</p>
                                <p>
<b>Note:</b> For older data, a simple adjustment like this will not be accurate if your timezone uses Daylight Savings.
</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Event Id</td>
                            <td>Number</td>
                            <td>Unique identifier for the event.</td>
                        </tr>
                        <tr>
                            <td>Event Name</td>
                            <td>String</td>
                            <td>The name of the specific event that occurred.</td>
                        </tr>
                        <tr>
                            <td>Event Type</td>
                            <td>String</td>
                            <td>Events are grouped together into action types, such as Create, Access, Update and Delete.</td>
                        </tr>
                        <tr>
                            <td rowspan="3">- </td>
                            <td>Admin Insights Published At</td>
                            <td>Date-time</td>
                            <td>Date and time the Admin Insights data source was last published in UTC</td>
                        </tr>
                        <tr>
                            <td>Count of Distinct Actors</td>
                            <td>Calculated field</td>
                            <td>Measure representing the count of unique actors (users initiating the events).</td>
                        </tr>
                        <tr>
                            <td>Number of Events</td>
                            <td>Calculated field</td>
                            <td>Measure representing the total number of events</td>
                        </tr>
                    </tbody>
                </table>