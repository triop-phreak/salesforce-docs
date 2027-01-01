---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a30998cb3860ee4ed769e1ba8b2a9ba895f89f3bdd68535c9f269cba1d5c253d
title: Create a Google Analytics GA4 Data Stream in Marketing Cloud Intelligence Data Pipelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_ganal_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_ganal_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6b1d2cb9348bfd76ceb31849fc37bced01a05048bfe4c90fed66788a4bbd307
description: Create a Google Analytics GA4 data stream to track and view reports on website traffic.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Google Analytics GA4 Data Stream in Marketing Cloud Intelligence Data Pipelines

Create a Google Analytics GA4 data stream to track and view reports on website traffic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18938e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18938e38 ">To create an API data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18938e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

To create a Google Analytics GA4 API data stream requires a valid username and password with access to at least one Google Analytics profile.

1. On the **Import** tab, click **Add New**.
2. Select the **Google Analytics** connector.
3. Select the **Google Analytics** connector.
4. In the **General** section, click **Add New** and enter your credentials.
5. Next to **Website** select the GA4 Property that you want to retrieve data for. This API only pulls in data at the website or App level by default.
6. Set more properties by using **Extended Properties**:
    1. **Location Breakdown**: Select this breakdown to add the Country dimension.
    2. To pull page-level data, from the **Get Page Levels** dropdown, select the level. For example, if you select two levels, the first two sections of the page path are extracted to two columns in your report. Selecting all levels causes longer query times.
    3. **Get Events Data**: Select to add the Web Analytics Events data stream type. These fields are added.
        
        1. Event Name
        2. Total Events
        3. Events Value
    4. **Get Device Category**Select to add the Web Analytics data stream type. These fields are added.
        
        1. Device Browser
        2. Device Category
    5. **Get Pages**: Select to add the Web Analytics Pages data stream type. These fields are added.
        
        1. Web Analytics Page Hostname
        2. Web Analytics Page Path
        3. Web Analytics Page Path Level 1
        4. Web Analytics Page Path Level 2
    6. **Get Keywords**: Select to add the Web Analytics Data Stream Type. These fields are added.
        
        1. Web Analytics Keyword
        2. Key Web Analytics Keyword
    7. **Get Campaigns**: Select to add the Web Analytics Data Stream Type. This field is added.
        
        1. Web Analytics Site Campaign
    8. **Map as delivery entities**: This checkbox is available when **Get Keywords** or **Get Campaigns** are selected. This selection enables data to be connected to your workspace’s delivery data. If selected, these fields are added to the Web Analytics Data Stream Type.
        
        1. Web Analytics Site Campaign
        2. Search Keyword Key
        3. Search Keyword
    9. **Get nonsampled data**: Select to retrieve nonsampled data from Google Analytics. This capability applies only to GA360.
    10. **Traffic Source Dimension**: Use this dropdown to determine the scope in which the traffic-source dimensions are pulled into the data set. You can select **Session-scoped dimensions** or **User-scoped dimensions**. For example, if you select Session-scoped, the web analytics source field is populated with Session Source. If you select User-scoped the web analytics source field is populated with First User. Use the Map to Model screen to check the display name and ensure your selection is correct.
7. To view or change the mapping, click **Mapping**. Or you can access mapping by selecting **Map to Model** at the bottom of the Create New Stream page.
8. To define advanced settings, at the bottom of the screen, select **Advanced Settings**.
9. Save your work.
10. Quality check your data:
    1. Create a report in the Google Ads platform for the required date.
    2. Process the relevant data stream in Marketing Cloud Intelligence filtered to the same date range.
    3. Create an identical report or pivot table in Marketing Cloud Intelligence with the same date range, dimensions, and measurements.
    4. Compare the measurement totals to make sure that they’re aligned.

- **[Add Commerce Fields to Google Analytics Connector in Marketing Cloud Intelligence Data Pipelines](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_ganal_create_fields.htm&release=264.0.0&type=5)**  
    Add commerce fields to your Google Analytics connector to view Product and Order level data—displaying engagement and performance data alongside analytics data. With this view you can learn more about your commerce marketing spend and generated revenue.