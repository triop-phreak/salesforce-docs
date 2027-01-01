---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c30d79181202c50b13e36a145b801f45bb793597e0ff2e358442b1f2e24d46a
title: Create a Google Ads Data Stream in Marketing Cloud Intelligence Data Pipelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_gads_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_gads_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e23fa6a6dec87cdfcd43c0e297aa91dd6c458b1a1e1b1b7e38d4bcc55297e5b3
description: To manage ads on Google Ads, create a Google ads data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Google Ads Data Stream in Marketing Cloud Intelligence Data Pipelines

To manage ads on Google Ads, create a Google ads data stream.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15554e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15554e38 ">To create an API data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15554e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

To create a Google Ads API data stream, you need:

- A valid username and password with API permissions for each account you want to pull data for.

1. On the **Import** tab, expand **Data Streams**.
2. Click **Add New**.
3. Select the **Google Ads** connector.
4. In the **General** section, select the account that you want to pull data for.
5. To add a data source authentication, click **Add New** and enter your Google Ads credentials.
6. Set the time period for the initial data fetch. You can process data up to the past 180 days.
7. In the **Extended Properties** section, you can set these properties:
    1. To add breakdowns for a higher level of granularity, from the **Location Breakdown** dropdown, select the breakdown.
        
        - You can select only one type of location breakdown per Google Ads API data stream. Each selection pulls the previous listed dataset. For example, if you select **Region**, the data stream retrieves both Country and Region, and if you select **DMA/Metro**, the data stream retrieves Country, Region, and DMA/Metro.
        - If you select a location breakdown, AdWords Gmail measurements and impression share measurements (Search Impr. share, Search Lost IS (rank), and Search Exact match IS) aren’t pulled.
    2. To retrieve keyword data, select **Get Keyword Level Data**. These fields are added:
        
        - Keyword ID
        - Keyword
        - Match type
        - Search exact match IS
        - Final URLs
        - Quality score
        - Ad relevance
        - Expected clickthrough rate
        - Landing page experience
    3. To retrieve conversion data, select **Get Conversions Data**. These fields are added and mapped to the Conversion Tag data stream type:
        
        - Conversion tracking purpose
        - Conversion action name Conversions
        - Total conv.
        - Value View-through conv.
    4. To retrieve ad data, select **Get Creative Level Data**. (This measurement isn’t available if you select a location breakdown.) The following fields are added:
        
        - Ad ID
        - Ad Name
        - Ad Type
        - Destination Url
        - Description Line 1
        - Description Line 2
        - Display Url
        - Creative Final Urls
        - Labels
        - Expanded or responsive ad description
        - HeadlinePart1
        - HeadlinePart2
        - Creative\_displayurl\_path1 (Path1)
        - Creative\_displayurl\_path2 (Path2)
    5. To pull device data and add the Device dimension, select **Get Device Level Data**.
    6. To pull universal app campaign data, select **Get Universal App Campaigns**. Universal app campaign data is retrieved only at the campaign level. The UACadgroup\_CAMPAIGN KEY/NAME is created for the Media Buy Key field, and the Creative Key field is given a Default value.
8. To change the mapping, click **Mapping**. Otherwise, you can always access mapping by selecting **Map to Model** at the bottom of the **Create New Stream** page.
9. To define advanced settings, at the bottom of the screen, select **Advanced Settings**.
10. Click **Create**.
11. Quality check your data:
    1. Create a report in the Google Ads platform for the required date.
    2. Process the relevant data stream in Marketing Cloud Intelligence Data Pipelines filtered to the same date range.
    3. Create an identical report or pivot table in Marketing Cloud Intelligence Data Pipelines with the same date range, dimensions, and measurements.
    4. Compare the measurement totals to make sure that they’re aligned.