---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4dff073e339d44b71a0cc9a5df13bab98ad9f98d17312752c0fe3c8536dd2e57
title: Create a YouTube Ads Custom Data Stream in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_ytcustom_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_ytcustom_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4acc9c16233720ea8833f10dc20c6a4bf50b57fc6dacfabcd99e781d5bbc8c1
description: To track and view YouTube ads, create a YouTube ads data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a YouTube Ads Custom Data Stream in Marketing Cloud Intelligence

To track and view YouTube ads, create a YouTube ads data stream.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6250e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6250e38 ">To create an API data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6250e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

To create a YouTube Ads API data stream, you need a valid user & password for a Google Ads account with API permissions for each account you want to pull data for.

1. On the **Connect and Mix** tab, expand **Data Streams**.
2. Click **Add New**.
3. Select the **YouTube Ads Custom** connector.
4. In the **General** section, select the account that you want to pull data for.
5. To add a new data source authentication, click **Add New** and enter your Google Ads credentials.
6. Select the profile you want to pull data for.
7. Set the time period for the initial data fetch. You can process data up to the past 180 days.
8. In the **Extended Properties** section, you can set these additional settings:
    1. To add dimensions associated with creative breakdown, select **Creative Breakdown**. The ‘Video Duration’ measurement is added along with these dimensions:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Ad Name (unmapped)</td></tr><tr class=""><td class="slds-cell-wrap">Ad Id (mapped to ‘Creative Key’)</td></tr><tr class=""><td class="slds-cell-wrap">Video Title (mapped to ‘Creative Name’)</td></tr><tr class=""><td class="slds-cell-wrap">VideoCannelId (mapped to ‘Creative Category’)</td></tr><tr class=""><td class="slds-cell-wrap">Video Id (mapped to ‘Creative Concept’)</td></tr><tr class=""><td class="slds-cell-wrap">Creative Name (mapped to ‘Creative to Billing Placement name’)</td></tr></tbody></table>
    2. To add dimensions associated with the device breakdown to the data stream, select **Get Device Breakdown**.
9. To change the mapping, click **Mapping**. Otherwise, you can always access mapping by selecting **Map to Model** at the bottom of the **Create New Stream** page.
10. To define advanced settings, at the bottom of the screen, select **Advanced Settings**.
11. Click **Create**.
12. Quality check your data.
    1. Create a report in the YouTube Ads platform for the required date.
    2. Process the relevant data stream in Marketing Cloud Intelligence filtered to the same date range.
    3. Create an identical report or pivot table in Marketing Cloud Intelligence with the same date range, dimensions, and measurements.
    4. Compare the measurement totals to make sure that they’re aligned.