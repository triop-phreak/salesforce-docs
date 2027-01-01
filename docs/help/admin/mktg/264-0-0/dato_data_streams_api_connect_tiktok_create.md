---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 282166ea3a5ae41a3172b1a2c43a9ab2202b7a3573802d2d24e48ea3208665d4
title: Create a TikTok Ads Data Stream in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_tiktok_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_tiktok_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6182001eab448a861d959072f6a65497bc4a3b48d2459595ec4bed462df64526
description: To create and manage TikTok reports, create a TikTok data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a TikTok Ads Data Stream in Marketing Cloud Intelligence

To create and manage TikTok reports, create a TikTok data stream.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76838e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76838e38 ">To create an API data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76838e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

To connect to TikTok ads, you need a valid username and password for TikTok Business.

1. On the Connect & Mix tab, under Data Streams, click **Add New**.
2. Select **TikTok Ads**.
3. In the General section, select the account that you want to pull data for. To add a data source authentication, click **Add New** and enter your TikTok credentials.
4. Set the time period for the initial data fetch.
    
    You can process data up to the past 180 days.
5. In the Extended Properties section, choose which properties you want to set.
    - To retrieve in-app event stats, select **Get in-App Conversion Data**.
        
        For an in-app event, the type is mapped to the Conversion Tag Name field, and the value is mapped to the Total Conversions field. The connector pulls both unique and total in-app event metrics. A unique in-app event is mapped to the total conversion Marketing Cloud Intelligence field. Unique counts are available only for in-app events. Metrics for page events are empty. Values from the total in-app events are unmapped, and the `app_install` and `real_time_app_install` metrics are empty because they aren’t supported in TikTok.
    - When you select **Get In-App Conversion Data**, you can also select **Get SKAN In-app events** to retrieve data from SKAN in-app event metrics. The data is on the ad-group level.
    - To retrieve information about your top-viewed campaigns, select **Get Top View Campaigns Data**. The data is on the ad-group level.
    - To retrieve website page event stats, select **Get Page Conversions Data**.
        
        The total event count isn't mapped by default. The unique metric, which is mapped to Total Conversions by default, is empty for page events.
6. To change the mapping, click **Mapping**.
7. To define advanced settings for the data stream, click **Advanced**.
8. To add the data stream, click **Create**.
9. Check that the data stream is working.
    
    - In the TikTok Ads platform, create a report for the selected date range.
    - In Marketing Cloud Intelligence, process the data stream filtered to the same date range.
    - In Marketing Cloud Intelligence, create a report or pivot table with the same date range, dimensions, and measurements.
    - Compare the reports to make sure that the measurement totals are aligned.