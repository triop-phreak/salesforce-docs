---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ba206672c0caa1409c2141075c3dfd7095a2d9c768fe79eb7b578781580ec60
title: View Your Data in Data Explorer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_view_your_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_view_your_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 932904d473027cccb405772d90705529b77bd7098c380978901bbf2c18c09207
description: In Data Explorer, you can view Data 360 data from your data lake objects (DLOs), data model objects (DMOs), calculated insight objects (CIOs), or data graphs. You can personalize your view by editing the columns and use filters to show only the most relevant data for the selected object.
products:
  - Data 360
release: "264"
---
# View Your Data in Data Explorer

In Data Explorer, you can view Data 360 data from your data lake objects (DLOs), data model objects (DMOs), calculated insight objects (CIOs), or data graphs. You can personalize your view by editing the columns and use filters to show only the most relevant data for the selected object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

## View Object Data

To view your data in Data Explorer:

1. Select a data space, an object type (DLO, DMO, CIO, or Data Graph), and then the specific object you want to view.
2. (Optional) Select any data column to sort the data based on that selection.

![Screenshot of Data Explorer interface showing the dropdown menus for selecting a data space, object type, and specific object.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/data_explorer_select_object.png)

Some notes on Data Explorer limitations:

- Boolean fields store two possible values, ‘true’ or ‘false’. If a selected boolean field has null or empty values, it always defaults to ‘false’.
- The dates and times displayed in Data Explorer are based on the time zone configured in your Salesforce org. When an ingested date value in a column is 01/01/0001, it's rendered as 01/01/1901.
- For numbers, the digits are truncated to two places to the right of the decimal point.
- The maximum display is 100 rows per view.

## Copy SOQL Queries

Use the \*\*Copy SOQL\*\* button to copy the SOQL query that populates the current table. If a table has more than 10 columns, Data 360 copies only the SOQL for the 10 visible columns.

![Screenshot of the Data Explorer interface with the Copy SOQL button highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/data_explorer_copy_soql.png)

To run the query:

1. Select **Copy SOQL**.
2. Go to the Data 360 Query Editor.
3. Use the SOQL you copied to create a new query.
4. (Optional) Remove the '`LIMIT 100`' condition from the query.
5. Run the modified query.

For more information, see [Query Editor](https://help.salesforce.com/s/articleView?id=data.c360_a_query_editor.htm&release=264.0.0&type=5 "With the Data 360 Query Editor, you can directly query harmonized customer data using Data 360 SQL (Structured Query Language). You can build queries on Data Lake Objects (DLOs), Data Model Objects (DMOs), Calculated Insights Objects (CIOs), and data graphs.").

## View a Calculated Insights Chart

After choosing a CIO, you can view your calculated insight objects in Chart view by selecting the **pie icon**.

![Screenshot of the Data Explorer interface with the pie icon for Chart view highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/data_explorer_chart_pie_icon.png)

With this view you can visualize and further analyze your CIOs in a graph.

![Image of an example Calculated Insights object in chart view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/DataExplorerChartView.png)

## View Data Graph Records

To view a data graph's records, select Data Graphs as the object type, then select the data graph. With Data Explorer, you can view and copy the Data Graph data in JSON block format from cached or real-time data. To view real-time data, select **Real-time View: On** in the JSON preview. For more information, see [Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graphs.htm&release=264.0.0&type=5 "A data graph is a prebuilt, read-only view of one primary record, such as a customer, assembled from related Data Model Objects (DMOs) in Data 360. Because Data 360 prepares the data ahead of time, applications, flows, and agents can retrieve what they need in fewer steps, and queries return quickly.").

#### See Also

- [_Salesforce Help_: Change Time Zones](https://help.salesforce.com/s/articleView?id=data.c360_a_time_zones.htm&release=264.0.0&type=5 "Data 360 uses the time zone set in Salesforce when publishing and refreshing segments and activations. The dates and times added to a segment in the segment canvas also use the Salesforce time zone. To change the time zone for Data 360, change the time zone in Salesforce.")
- [_Salesforce Help_: Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&release=264.0.0&type=5 "Create, view, and manage data model objects (DMOs). DMOs are fundamental to Data 360. Familiarize yourself with the definitions, concepts, and resources related to DMOs before creating or working with them.")
- [_Salesforce Help_: Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graphs.htm&release=264.0.0&type=5 "A data graph is a prebuilt, read-only view of one primary record, such as a customer, assembled from related Data Model Objects (DMOs) in Data 360. Because Data 360 prepares the data ahead of time, applications, flows, and agents can retrieve what they need in fewer steps, and queries return quickly.")