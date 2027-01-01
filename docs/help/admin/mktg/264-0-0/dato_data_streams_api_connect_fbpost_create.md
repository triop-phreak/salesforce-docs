---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51687d4eb7fbd43b6d47c22ff51eb898527d2faef6ecae0ae073ab5036d43718
title: Create a Facebook Post Insights Data Stream in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_fbpost_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_fbpost_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69532ebc0471661dccf574eb4c11131780346b9d3c8d0714fc6e4b7a931d914b
description: To track and view Facebook Post insights, create a Facebook Post Insights data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Facebook Post Insights Data Stream in Marketing Cloud Intelligence

To track and view Facebook Post insights, create a Facebook Post Insights data stream.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15536e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15536e38 ">To create an API data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15536e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

To create a Facebook Post Insights API data stream, you need a valid Facebook user account with permissions to manage the page.

1. On the **Connect and Mix** tab, expand **Data Streams**.
2. Click **Add New**.
3. Select the **Facebook Post Insights** connector.
4. In the **General** section, enter your credentials, and select the page that you want to pull data for. Selecting multiple pages creates a new data steam for each page selected.
5. To add a data source authentication, click **Add New** and enter your Facebook credentials.
6. In the **Extended Properties** section, you can enter the page ID. Only one ID can be used for a single data stream.
7. To change the mapping, click **Mapping**. Otherwise, you can always access mapping by selecting **Map to Model** at the bottom of the **Create New Stream** page.
8. To define advanced settings, at the bottom of the screen, select **Advanced Settings**.
9. Click **Create**.
10. Quality check your data:
    1. Create a report for Facebook Post Insights.
    2. Process the relevant data stream in Marketing Cloud Intelligence.
    3. Create an identical report or pivot table in Marketing Cloud Intelligence with the same dimensions, and measurements.
    4. Compare the measurement totals to make sure that they’re aligned.