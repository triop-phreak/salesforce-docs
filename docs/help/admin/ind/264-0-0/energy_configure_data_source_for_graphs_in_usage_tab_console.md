---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37bbc99185a1c87ff247e06c3c231e934cadd6b9daa47317f1768e31045ae040
title: Configuring the Data Source for Graphs in the Usage Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_configure_data_source_for_graphs_in_usage_tab_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_configure_data_source_for_graphs_in_usage_tab_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4dad38c3f6f05f79ffb28862f1ef059403bba26935b2f1b6e1809f8715070a18
description: The graphs in the Usage tab represents data visually so that your customers can notice trends and better understand their usage metrics across weeks or months.
products:
  - Energy and Utilities
release: "264"
---
# Configuring the Data Source for Graphs in the Usage Tab

The graphs in the Usage tab represents data visually so that your customers can notice trends and better understand their usage metrics across weeks or months.

The integration procedure **sfiEnergyConsole\_FetchUsagePerPremise** fetches mock data that is represented by the graph. You can edit the integration procedure to fetch data from other sources.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note

The integration procedure fetches unique data sources for the selected combination of premises, utility service, frequency, and units. You must configure the data sources for each of the combinations individually.

For the graph to work correctly, you must ensure that:

- The sfiEnergyConsole\_FetchUsagePerPremise integration procedure fetches data from the correct source.
- The data source is in an X-axis and Y-axis format.

Here is a sample of the data format:

```markup
{
 "data": [
   {
     "xAxis": "12:00 am",
     "yAxis": "1.5"
   },
   {
     "xAxis": "01:00 am",
     "yAxis": "2.0"
   },
   {
     "xAxis": "02:00 am",
     "yAxis": "0.8"
   },
   {
     "xAxis": "03:00 am",
     "yAxis": "0.8"
   },
   {
     "xAxis": "04:00 am",
     "yAxis": "0.4"
   },
   {
     "xAxis": "05:00 am",
     "yAxis": "0.5"
   },
 ]
}
```

You can use an Apex class to fetch data from your Salesforce database or an external source, and then transform it into the data format shown above.

You can modify the properties of the graph, such as the background color and chart type, by configuring the **sfiEnergyConsole\_GetUsageInfo** integration procedure.