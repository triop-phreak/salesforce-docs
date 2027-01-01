---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21b4b1dab541374d5118a4d6d8d3eaab5496b63d036b649e87445becafc13940
title: Create a Facebook Page Insights Data Stream in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_fbpage_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_fbpage_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0d87420a0288029fd6589207ca11a5e767cae0617dc3fbfecf5488199e58ac2
description: To track and view Facebook Page insights, create a Facebook Page Insights data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Facebook Page Insights Data Stream in Marketing Cloud Intelligence

To track and view Facebook Page insights, create a Facebook Page Insights data stream.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94741e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94741e38 ">To create an API data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94741e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

To create a Facebook Page Insights API data stream, you need a Valid Facebook user account with permissions to manage the page.

1. On the **Connect and Mix** tab, expand **Data Streams**.
2. Click **Add New**.
3. Select the **Facebook Page Insights** connector.
4. In the **General** section, enter your credentials, and select the page that you want to pull data for. Selecting multiple pages results in a new data steam for each page selected.
5. To add a data source authentication, click **Add New** and enter your Facebook credentials.
6. Set the time period for the initial data fetch. You can process data up to the past 180 days.
7. In the **Extended Properties** section, you can set these properties:
    
    If the page requires manual page ID input, insert the page ID here. Only one ID can be entered at a time.
    
    1. To add a breakdown, select one from the dropdown. Adding a breakdown adds granularity to your data allowing you to gain deeper insights. (Age & Gender breakdown dimensions must be mapped manually.)
    2. To retrieve metrics collected over the course of 28 days select **Get 28 Days Metrics**.
    3. To retrieve all the location pages you manage, as separate pages, select **Get main page and additional locations pages**. The main page is labeled **Main Page**.
8. To change the mapping, click **Mapping**. Otherwise, you can always access mapping by selecting **Map to Model** at the bottom of the **Create New Stream** page.
9. To define advanced settings, at the bottom of the screen, select **Advanced Settings**.
10. Click **Create**.
11. Quality check your data:
    1. Create a report on the Facebook Page Insights platform for the required date range.
    2. Process the relevant data stream in Marketing Cloud Intelligence, filtered to the same date range.
    3. Create an identical report or pivot table in Marketing Cloud Intelligence with the same date range, dimensions, and measurements.
    4. Compare the measurement totals to make sure that they’re aligned.