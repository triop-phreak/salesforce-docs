---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95a2dbda79304ed3951d679345434c1d41eed6960af251178df30c2ca886358a
title: Create a YouTube Ads Custom Data Stream in Marketing Cloud Intelligence Data Pipelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_ytcustom_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_ytcustom_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b56e7c047e3591dd3639abb9d2189c0f93da69e7861389ce6d89742242b0697
description: To track and view YouTube ads, create a YouTube ads data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a YouTube Ads Custom Data Stream in Marketing Cloud Intelligence Data Pipelines

To track and view YouTube ads, create a YouTube ads data stream.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8202e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8202e38 ">To create an API data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8202e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

To create a YouTube Ads API data stream, you need a valid user & password for a Google Ads account with API permissions for each account you want to pull data for.

1. On the **Import** tab, expand **Data Streams**.
2. Click **Add New**.
3. Select the **YouTube Ads Custom** connector.
4. In the **General** section, select the account that you want to pull data for.
5. To add a new data source authentication, click **Add New** and enter your Google Ads credentials.
6. Select the profile you want to pull data for.
7. Set the time period for the initial data fetch. You can process data up to the past 180 days.
8. In the **Extended Properties** section, you can set these additional settings:
    1. To add dimensions associated with creative breakdown, select **Creative Breakdown**. The ‘Video Duration’ measurement is added along with these dimensions:
        
        - Ad Name (unmapped)
        - Ad Id (mapped to ‘Creative Key’)
        - Video Title (mapped to ‘Creative Name’)
        - VideoCannelId (mapped to ‘Creative Category’)
        - Video Id (mapped to ‘Creative Concept’)
        - Creative Name (mapped to ‘Creative to Billing Placement name’)
    2. To add dimensions associated with the device breakdown to the data stream, select **Get Device Breakdown**.
9. To change the mapping, click **Mapping**. Otherwise, you can always access mapping by selecting **Map to Model** at the bottom of the **Create New Stream** page.
10. To define advanced settings, at the bottom of the screen, select **Advanced Settings**.
11. Click **Create**.
12. Quality check your data.
    1. Create a report in the YouTube Ads platform for the required date.
    2. Process the relevant data stream in Marketing Cloud Intelligence Data Pipelines filtered to the same date range.
    3. Create an identical report or pivot table in Marketing Cloud Intelligence Data Pipelines with the same date range, dimensions, and measurements.
    4. Compare the measurement totals to make sure that they’re aligned.