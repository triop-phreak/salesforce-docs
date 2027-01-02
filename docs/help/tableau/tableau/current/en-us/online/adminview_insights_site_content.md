---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e8b95fa887d1bad7076e78abe09bbd1e1e4499aeb6f7528425f428c2e5e3c5d
title: Site Content Data Source
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/adminview_insights_site_content.md
canonical_url: https://help.tableau.com/current/online/en-us/adminview_insights_site_content.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7afc5a7f95576984e1cea689ebb6619deea85877f7fa3da83a6508d020ac8e9d
description: Build custom views from the Site Content data source for governance of projects, data sources, and views.
---
[Skip to main content](#main-content)

# Site Content Data Source

The Site Content data source provides essential governance information about the projects, data sources, flows, workbooks, and views on a site. The data provided about a content item may be unique to its item type. Item types with unique fields are in folders with titles that correspond to their Item Type.

Starting in December 2023, the Site Content data source includes Tableau Pulse information for your site. You can find the fields dedicated to Tableau Pulse within the "Metric" folder while creating views.

**Note:** Users that connect to the Site Content data source see data about all content items on the site, regardless of the permissions set for each item. Keep this in mind if you plan to distribute to non-administrative users.

## Create custom views

If you're a site admin or someone who has been granted access to the Admin Insights project, you can access the Admin Insights data sources directly from Tableau Cloud using Web Authoring or through Tableau Desktop to build custom views. For more information about connecting to Admin Insights data sources, see [Use Admin Insights to Create Custom Views](https://help.tableau.com/current/online/en-us/adminview_insights.htm).

### Example: What percent of site published data sources are certified?

Use the following steps to create a view that displays the percentage of certified published data sources on the site.

1. Connect to the Site Content data source.
2. From the Data pane, drag Migrated Data (Count) to the Columns shelf.
3. From the Data pane, drag Data Source Content Type to the Filters shelf, clear the All checkbox, and select the Published checkbox.
4. From the Data pane, drag Data Source Certified to Color on the Marks card.
5. Right-click the CNT (Migrated Data) field in the Columns shelf and select Quick Table Calculation > Percent of Total.

### Example: How can I review content by tag?

Use the following steps to create a view that displays tagged content on the site.

1. Connect to the Site Content data source.
2. Create a parameter that contains the tag values you're searching for. The parameter will be used in the calculated field. For more information on how to create a parameter, see [Create Parameters](https://help.tableau.com/current/pro/desktop/en-us/parameters_create.htm) in Tableau Desktop and Web Authoring Help.
3. From the toolbar, click Analysis > Create Calculated Field.
    
    1. Use this calculation to return only the content where the parameter value matches an entire tag.
        
        1. Name:
            
            Tag Filter (Exact)
        2. Calculation:
            
            CONTAINS(\[Tags\], "||" + <Your\_Parameter> + "||")
            
            **Note:** All tags are combined into a single string and delimited by the double-pipe (||) character.
    2. Use this calculation to return content where the parameter value appears anywhere within the \[Tags\] string.
        
        1. Name:
            
            Tag Filter (Wildcard)
        2. Calculation:
            
            CONTAINS(\[Tags\], <Your\_Parameter>)
4. From the Data pane, drag your calculation to the Filters shelf.

## Do more with your data

Using Tableau Prep, you can join Site Content with other Admin Insights data sources on the following fields to get more visibility into your site. If you're analyzing data from multiple Tableau Cloud sites, you must also join on "Site LUID = Site LUID".

- Join Site Content to TS Events on "Item ID = Item ID" and "Item Type = Item Type"
- Join Site Content to TS Users on "Owner Email = User Email" or "Owner Email = Item Parent Project Owner Email"

For more information, see [Aggregate, Join, or Union Data](https://help.tableau.com/current/prep/en-us/prep_combine.htm) in Tableau Prep Help.

## Data schema

The following table lists the fields included in the Site Content data source. Each row of data corresponds to a unique content item, with Item LUID as the unique identifier for content in a Tableau Cloud site.

**Note:** The Site Content data source doesn't include virtual connection information.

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
                            <td rowspan="3">Data Source</td>
                            <td>Data Source Content Type</td>
                            <td>String</td>
                            <td>Indicates if the Data Source is Published or Embedded. Will be NULL for any Items that are not Data Sources.</td>
                        </tr>
                        <tr>
                            <td>Data Source Database Type</td>
                            <td>String</td>
                            <td>Type of database connection (i.e. mysql, postgres, sqlproxy, etc.). Will be NULL for any Items that are not Data Sources.</td>
                        </tr>
                        <tr>
                            <td>Data Source Is Certified</td>
                            <td>Boolean</td>
                            <td>Whether or not the Data Source is a Certified Data Source. Will be NULL for any Items that are not Data Sources.</td>
                        </tr>
                        <tr>
                            <td rowspan="14">Dates</td>
                            <td>Created At</td>
                            <td>Date-time</td>
                            <td>Date and time the item was created, in UTC.</td>
                        </tr>
                        <tr>
                            <td>Created At (Local)</td>
                            <td>Date-time</td>
                            <td>Date and time the item was created, adjusted by the Timezone parameter.</td>
                        </tr>
                        <tr>
                            <td>Extracts Incremented At</td>
                            <td>Date-time</td>
                            <td>Date and time the data source was incrementally refreshed, in UTC. For incremental refreshes only.</td>
                        </tr>
                        <tr>
                            <td>Extracts Incremented At (Local)</td>
                            <td>Date-time</td>
                            <td>Date and time the data source was incrementally refreshed, adjusted by the Timezone parameter.</td>
                        </tr>
                        <tr>
                            <td>Extracts Refreshed At</td>
                            <td>Date-time</td>
                            <td>Date and time the data source was last refreshed, in UTC. For full extract refreshes only.</td>
                        </tr>
                        <tr>
                            <td>Extracts Refreshed At (Local)</td>
                            <td>Date-time</td>
                            <td>Date and time the data source was last refreshed, adjusted by the Timezone parameter.</td>
                        </tr>
                        <tr>
                            <td>First Published At</td>
                            <td>Date-time</td>
                            <td>Date and time the item was first published, in UTC.</td>
                        </tr>
                        <tr>
                            <td>First Published At (Local)</td>
                            <td>Date-time</td>
                            <td>Date and time the item was first published, adjusted by the Timezone parameter you've set.</td>
                        </tr>
                        <tr>
                            <td>Last Accessed At</td>
                            <td>Date-time</td>
                            <td>Date and time the item was last accessed, either by accessing a View or connecting to a Data Source, in UTC.</td>
                        </tr>
                        <tr>
                            <td>Last Accessed At (Local)</td>
                            <td>Date-time</td>
                            <td>Date and time the item was last accessed, either by accessing a View or connecting to a Data Source, adjusted by the Timezone parameter you've set.</td>
                        </tr>
                        <tr>
                            <td>Last Published At</td>
                            <td>Date-time</td>
                            <td>Date and time the item was last published, in UTC.</td>
                        </tr>
                        <tr>
                            <td>Last Published At (Local)</td>
                            <td>Date-time</td>
                            <td>Date and time the item was last published, adjusted by the Timezone parameter you've set.</td>
                        </tr>
                        <tr>
                            <td>Updated At</td>
                            <td>Date-time</td>
                            <td>Date and time the item was last updated, in UTC.</td>
                        </tr>
                        <tr>
                            <td>Updated At (Local)</td>
                            <td>Date-time</td>
                            <td>Date and time the item was last updated, adjusted by the Timezone parameter you've set.</td>
                        </tr>
                        <tr>
                            <td rowspan="2">Hyperlinks</td>
                            <td>Item Hyperlink</td>
                            <td>String</td>
                            <td>Full URL of the item on the site. (Useful for creating hyperlinks to the item).</td>
                        </tr>
                        <tr>
                            <td>Site Hyperlink</td>
                            <td>String</td>
                            <td>The root URL of the Tableau Cloud site</td>
                        </tr>
                        <tr>
                            <td rowspan="17">Item</td>
                            <td>Description</td>
                            <td>String</td>
                            <td>The text description of the item. Will be NULL for View items.</td>
                        </tr>
                        <tr>
                            <td>Has Incremental Extract</td>
                            <td>Boolean</td>
                            <td>Whether or not it is possible to perform an incremental extract for this Workbook or Data Source.</td>
                        </tr>
                        <tr>
                            <td>Has Refresh Scheduled</td>
                            <td>Boolean</td>
                            <td>Whether or not the Workbook or Data Source has extracts being refreshed on a schedule.</td>
                        </tr>
                        <tr>
                            <td>Has Refreshable Extract</td>
                            <td>Boolean</td>
                            <td>
                                <p>Whether or not refreshable extracts are available for the Workbook or Data Source.
</p>
                                <p>(For example: .hyper files published via REST API are not refreshable from Tableau Cloud, so those extracts would be labeled False)
</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Is Data Extract</td>
                            <td>Boolean</td>
                            <td>Whether or not the Workbook or Data Source contains an Extract.</td>
                        </tr>
                        <tr>
                            <td>Item ID</td>
                            <td>Number</td>
                            <td>The ID of the item. The ID is unique within each Item Type and Site.</td>
                        </tr>
                        <tr>
                            <td>Item LUID</td>
                            <td>String</td>
                            <td>The LUID of the item. The LUID is unique within each item type and site. Primarily used to reference content via the REST API.</td>
                        </tr>
                        <tr>
                            <td>Item Name</td>
                            <td>String</td>
                            <td>Display name of the item</td>
                        </tr>
                        <tr>
                            <td>Item Parent Project ID</td>
                            <td>Number</td>
                            <td>Item ID of the parent project that contains the item, such as a workbook or data source.

The Item ID of this item's Parent Project.
(Ex: The Item ID of the Project a Workbook resides in.)
</td>
                        </tr>
                        <tr>
                            <td>Item Parent Project Level</td>
                            <td>String</td>
                            <td>The Project Level of this item's Parent Project. (Ex: The Project Level of the Project a Workbook resides in.)</td>
                        </tr>
                        <tr>
                            <td>Item Parent Project Name</td>
                            <td>String</td>
                            <td>
The name of the item's parent project. For example, the item name of the project a workbook resides in.</td>
                        </tr>
                        <tr>
                            <td>Item Parent Project Owner Email</td>
                            <td>String</td>
                            <td>The email address of the parent project owner</td>
                        </tr>
                        <tr>
                            <td>Item Revision</td>
                            <td>Number</td>
                            <td>The revision number of the item</td>
                        </tr>
                        <tr>
                            <td>Item Type</td>
                            <td>String</td>
                            <td>The type of item that this content is. Either a Data Source, Flow, Project, View or Workbook.</td>
                        </tr>
                        <tr>
                            <td>Owner Email</td>
                            <td>String</td>
                            <td>Email address of the item owner</td>
                        </tr>
                        <tr>
                            <td>Tags</td>
                            <td>String</td>
                            <td>List of tags applied to the item. All tags are combined into a single string and delimited by the double-pipe (||) character.</td>
                        </tr>
                        <tr>
                            <td>Top Parent Project Name</td>
                            <td>String</td>
                            <td>
                                <p>The name of the item's top parent project. For example, the item name of the project at project Level 0 of this item's project hierarchy. Will be NULL for top-level projects.</p>
                            </td>
                        </tr>
                        <tr>
                            <td rowspan="4">-</td>
                            <td>Size (bytes)</td>
                            <td>Number</td>
                            <td>The size of the item in bytes (÷1,000,000,000 for GB)</td>
                        </tr>
                        <tr>
                            <td>Size (MB)</td>
                            <td>Number</td>
                            <td>The size of the item in MB (÷1,000 for GB)</td>
                        </tr>
                        <tr>
                            <td>Total Size (bytes)</td>
                            <td>Number</td>
                            <td>The total size of the item in bytes (÷1,000,000,000 for GB)</td>
                        </tr>
                        <tr>
                            <td>Total Size (MB)</td>
                            <td>Number</td>
                            <td>The total size of the item in MB (÷1,000 for GB)</td>
                        </tr>
                        <tr>
                            <td rowspan="7">Metric</td>
                            <td>Adjustable Filter Options</td>
                            <td>String</td>
                            <td>The fields added as adjustable filter options to a metric definition, or the filter options selected on a metric.</td>
                        </tr>
                        <tr>
                            <td>Has Definition Filters</td>
                            <td>String</td>
                            <td>Whether or not there are definition filters applied.</td>
                        </tr>
                        <tr>
                            <td>Metric Definition Aggregation</td>
                            <td>String</td>
                            <td>The aggregation for the measure being tracked.</td>
                        </tr>
                        <tr>
                            <td>Metric Definition Data Source ID</td>
                            <td>String</td>
                            <td>The data source that the metric definition is connected to</td>
                        </tr>
                        <tr>
                            <td>Metric Definition ID for Related Metric</td>
                            <td>String</td>
                            <td>The definition that the metric is related to</td>
                        </tr>
                        <tr>
                            <td>Metric Definition Number Format</td>
                            <td>String</td>
                            <td>The format for the metric value</td>
                        </tr>
                        <tr>
                            <td>Metric Time Granularity</td>
                            <td>String</td>
                            <td>The level of detail that the data is aggregated at</td>
                        </tr>
                        <tr>
                            <td rowspan="5">Project</td>
                            <td>Controlled Permissions Enabled</td>
                            <td>Boolean</td>
                            <td>The asset permissions setting for projects.
When true, project permissions are locked, and assets inherit project permission rules.
</td>
                        </tr>
                        <tr>
                            <td>Controlling Permissions Project LUID</td>
                            <td>String</td>
                            <td>The LUID of the project that controls permissions for the nested project</td>
                        </tr>
                        <tr>
                            <td>Controlling Permissions Project Name</td>
                            <td>String</td>
                            <td>The name of the project that controls permissions for the nested project</td>
                        </tr>
                        <tr>
                            <td>Nested Projects Permissions Enabled</td>
                            <td>Boolean</td>
                            <td>The asset permissions setting for nested projects. When true, nested project permissions are locked, and assets inherit permission rules from the parent project.</td>
                        </tr>
                        <tr>
                            <td>Project Level</td>
                            <td>Number</td>
                            <td>The level of the project within its hierarchy. The value increments by 1 for each level: 0 = Top-level project, 1 = A project whose parent is a top-level project, 2 = A project whose parent's parent is a top-level project, and so on. The value is NULL for any items that are not projects.</td>
                        </tr>
                        <tr>
                            <td rowspan="2">Site</td>
                            <td>Site LUID</td>
                            <td>String</td>
                            <td>LUID of the site associated with the user. Primarily used for referencing a site in the REST API.</td>
                        </tr>
                        <tr>
                            <td>Site Name</td>
                            <td>String</td>
                            <td>The name of the Tableau Cloud site</td>
                        </tr>
                        <tr>
                            <td>-</td>
                            <td>Storage Quota (bytes)</td>
                            <td>Number</td>
                            <td>The storage capacity of the Tableau Cloud site in bytes.</td>
                        </tr>
                        <tr>
                            <td rowspan="4">View</td>
                            <td>View Title</td>
                            <td>String</td>
                            <td>The title of the view. The value is NULL for items that are not views.</td>
                        </tr>
                        <tr>
                            <td>View Type</td>
                            <td>String</td>
                            <td>The type of view. Either a story, dashboard, or sheet. The value is NULL for items that are not views.</td>
                        </tr>
                        <tr>
                            <td>View Workbook ID</td>
                            <td>Number</td>
                            <td>ID of the parent workbook of the view. Primarily used for hyperlinks and the REST API. The value is NULL for items that are not views.</td>
                        </tr>
                        <tr>
                            <td>View Workbook Name</td>
                            <td>String</td>
                            <td>Display name of the parent workbook of the view. The value is NULL for items that are not views.</td>
                        </tr>
                        <tr>
                            <td>Workbook</td>
                            <td>Workbook Shows Sheets As Tabs</td>
                            <td>Boolean</td>
                            <td>Whether or not the sheets of the workbook are displayed as tabs. The value is NULL for items that are not workbooks.</td>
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