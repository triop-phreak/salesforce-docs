---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ed44c88aa83bff8e501753e1b9370c98ca71ccef7b4d700e043b95a245b8999
title: Configure the Data Source for Graphs in the Usage Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_configure_data_source_for_graphs_in_usage_tab_ssp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_configure_data_source_for_graphs_in_usage_tab_ssp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f29bd9d5c914149b3edcf2247a7634381f473d1d25d0f52f3ce844068585de46
description: The graphs in the Usage tab represents data visually so that your customers can notice trends and better understand their usage metrics across weeks or months.
products:
  - Energy and Utilities
release: "264"
---
# Configure the Data Source for Graphs in the Usage Tab

The graphs in the Usage tab represents data visually so that your customers can notice trends and better understand their usage metrics across weeks or months.

The integration procedure **sfiEnergySelfService\_FetchUsagePerPremise** fetches sample data that is represented by the graph. You can edit the integration procedure to fetch data from other sources.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note

The integration procedure fetches unique data sources for the selected combination of premises, utility service, frequency, and units. You must configure the data sources for each of the combinations individually.

For the graph to work correctly, you must ensure that:

- The **sfiEnergySelfService\_FetchUsagePerPremise** integration procedure fetches data from the correct source.
- The data source is in an X-axis and Y-axis format.

Here is a sample of the data format:

```markup
{
  "electricityData": [],
  "gasData": [
    {
      "xAxis": "12:00 am",
      "yAxis": "15"
    },
    {
      "xAxis": "01:00 am",
      "yAxis": "20"
    },
    {
      "xAxis": "02:00 am",
      "yAxis": "8"
    },
    {
      "xAxis": "03:00 am",
      "yAxis": "8"
    },
    {
      "xAxis": "04:00 am",
      "yAxis": "4"
    },
    {
      "xAxis": "05:00 am",
      "yAxis": "5"
    },
    {
      "xAxis": "06:00 am",
      "yAxis": "5"
    },
    {
      "xAxis": "07:00 am",
      "yAxis": "5"
    },
    {
      "xAxis": "08:00 am",
      "yAxis": "10"
    },
    {
      "xAxis": "09:00 am",
      "yAxis": "12"
    },
    {
      "xAxis": "10:00 am",
      "yAxis": "9"
    },
    {
      "xAxis": "11:00 am",
      "yAxis": "6"
    },
    {
      "xAxis": "12:00 am",
      "yAxis": "10"
    },
    {
      "xAxis": "01:00 pm",
      "yAxis": "8"
    },
    {
      "xAxis": "02:00 pm",
      "yAxis": "8"
    },
    {
      "xAxis": "03:00 pm",
      "yAxis": "7"
    },
    {
      "xAxis": "04:00 pm",
      "yAxis": "8"
    },
    {
      "xAxis": "05:00 pm",
      "yAxis": "15"
    }
  ]
}
```

You can use an Apex class to fetch data from your Salesforce database or an external source, and then transform it into the data format shown above.

You can modify the properties of the graph, such as the background color and chart type, by configuring the **sfiEnergySelfService\_GetUsageInfo** integration procedure.