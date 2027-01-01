---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f4c10412ca8f6dd96691a51e8e7620ce89c8c74e84f4ed856f0cb127ac52409
title: Create a Bing Ads Data Stream in Marketing Cloud Intelligence Data Pipelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_bing_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_bing_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42e302ae3416a7f0c02bd2cf55508baecbe2a0079c4a500b5eff60dc4df15c0f
description: To track and view your Pay-Per-Click advertising on Bing and Yahoo!, create a Bing Ads data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Bing Ads Data Stream in Marketing Cloud Intelligence Data Pipelines

To track and view your Pay-Per-Click advertising on Bing and Yahoo!, create a Bing Ads data stream.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49654e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49654e38 ">To create an API data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49654e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

To create a Bing Ads API data stream, you need a valid Bing username and password.

1. On the **Import** tab, expand **Data Streams**.
2. Click **Add New**.
3. Select the **Bing Ads** connector.
4. In the **General** section, enter your credentials and select the profile that you want to pull data for.
5. To add a data source authentication, click **Add New** and enter your credentials.
6. Set the time period for the initial data fetch. You can process data for up to the past 180 days.
7. In the **Extended Properties** section, you can set these properties:
    
    - To add breakdowns for increased granularity, from the Location Breakdown dropdown, select the breakdown. You can select only one type of location breakdown for each Google Ads API data stream. Each selection pulls the previous listed dataset. For example, if you select **Region**, the data stream retrieves Country and Region, and if you select DMA/Metro, the data stream retrieves Country, Region, and DMA/Metro. If you select a location breakdown, Ad and Keyword data isn’t pulled.
    - To retrieve keyword data, select **Get Keyword Level Data**. These fields are added and mapped to the Search Keywords data stream type:
        - Search Keyword Quality Score
        - Search Keyword Match Type
        - Search Keyword Key
        - Search Keyword
    - To retrieve conversion data select **Get Conversions Data**. These fields are added and mapped to the Conversion Tag data stream type:
        
        - Total Conversions
        - Revenue
        - Post Click Revenue
        - Post Click Conversions
        - Conversion Tag Name
        
        If you select **Get Keyword Level Data** and **Get Conversion Data**, a report with conversion tag and keywords data are retrieved by default. The report is mapped to the conversion tag with keywords data stream type.
    - To retrieve conversion data, select **Get Impression Share Metrics**. These fields are added when selecting **Get Keyword Level Data** and are mapped to the Search Keyword data stream type:
        - Search Lost IS (rank)
        - Search Lost IS (budget)
        - Search Impression Share
8. To change the mapping, click **Mapping**. To access the mapping at any stage, from the **Create New Stream** page, click **Map to Model**.
9. To define advanced settings, click **Advanced Settings**.
10. Click **Create**.
11. Check your data:
    1. Create a report in Bing Ads for the selected date range.
    2. Process the relevant data stream in Marketing Cloud Intelligence Data Pipelines for the same date range.
    3. Create an identical report or pivot table in Marketing Cloud Intelligence Data Pipelines with the same date range, dimensions, and measurements.
    4. Compare and make sure that the measurement totals are aligned.