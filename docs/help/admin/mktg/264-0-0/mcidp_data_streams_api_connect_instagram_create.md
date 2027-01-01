---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7e32c1aa9cf878e33983415b8e939660a6ac15fe75eedf8c6c3d0634abbdd94
title: Create an Instagram by Facebook Data Stream in Marketing Cloud Intelligence Data Pipelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_instagram_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_instagram_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81149b0be77cc60004f21eb5a4e3eaa3c69651f9365aebd7cca22c0b6ce214a6
description: To create and manage Instagram reports, create an Instagram by Facebook data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create an Instagram by Facebook Data Stream in Marketing Cloud Intelligence Data Pipelines

To create and manage Instagram reports, create an Instagram by Facebook data stream.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52946e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52946e38 ">To create an API data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52946e38 ">ADMIN</td>

          </tr>
        </tbody>
      </table>

To create an Instagram by Facebook data stream you need a valid Facebook username and password and Instagram and Facebook accounts linked to each other.

1. On the **Import** tab, expand **Data Streams**.
2. Click **Add New**.
3. Select the **Instagram by Facebook** connector.
4. In the **General** section, select the account that you want to pull data for.
5. To add a new data source authentication, click **Add New**, and enter your Instagram credentials.
6. In the **Extended Properties** set these properties.
    1. To pull data for a specific page, enter the page ID.
    2. To retrieve social interaction metrics for Instagram Stories select **Get Stories** Insights. This checkbox adds story data to your Instagram by Facebook data stream. You may need to re-authenticate your Instagram credentials to see the stories.
        
        - The API only reports organic interaction metrics—interactions on ads containing a media object are not counted.
        - Data becomes available only after you check the checkbox. Historical story data is not available.
        - Insight stories are collected by webhook notifications. Story data is sent to your data stream after the story expires. It may take up to 48 hours from the first set up until you see story insights in your stream.
7. If you must change the mapping, click **Mapping**. You can always access mapping by selecting **Map to Model** at the bottom of the **Create New Stream** page.
8. To define advanced settings, at the bottom of the screen, select **Advanced Settings**.
9. Click **Create**.
10. Quality check your data.
    1. Create a report in Facebook for the required date.
    2. Process the relevant data stream in Marketing Cloud Intelligence Data Pipelines, filtered to the same date range.
    3. Create an identical report or pivot table in Marketing Cloud Intelligence Data Pipelines with the same date range, dimensions, and measurements.
    4. Compare and make sure that the measurement totals are aligned.