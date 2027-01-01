---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b189cce45a41b64b61d4147554a44535de56f065359ff75cc6139a30296d635
title: Create a LinkedIn Ads Data Stream in Marketing Cloud Intelligence Data Pipelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_liads_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_liads_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d484e2ad98d35afefca9214eb58da9417f54bbbb5c8b623823887302cebe7f96
description: To view LinkedIn ads, create a LinkedIn Ads data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a LinkedIn Ads Data Stream in Marketing Cloud Intelligence Data Pipelines

To view LinkedIn ads, create a LinkedIn Ads data stream.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30212e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30212e38 ">To create an API data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30212e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

To create a LinkedIn Ads API data stream, you need:

- A valid Linkedin Ads username and password.
- Access to LinkedIn Ads manager with permissions to at least one ad account.

1. On the **Import** tab, expand **Data Streams**.
2. Click **Add New**.
3. Select the **LinkedIn Ads** connector.
4. In the **General** section, enter your credentials, and select the profile that you want to pull data for.
5. To add a data source authentication, click **Add New** and enter your **LinkedIn Ads** credentials.
6. Set the time period for the initial data fetch. You can process data up to the past 180 days.
7. In the **Extended Properties** section, you can set these properties:
    1. To retrieve data from deleted or archived campaigns, select **Get Archived Campaigns**.
    2. To apply a demographic view, select the breakdown from the dropdown. The retrieved data is on the account level.
    3. To pull data with no impressions, select **Get Data With 0 Impressions**.
8. To change the mapping, click **Mapping**. Otherwise, you can always access mapping by selecting **Map to Model** at the bottom of the **Create New Stream** page.
9. To define advanced settings, at the bottom of the screen, select **Advanced Settings**.
10. Click **Create**.
11. Quality check your data:
    1. Create a report in the LinkedIn Ads platform for the required date range.
    2. Process the relevant data stream in Marketing Cloud Intelligence Data Pipelines, filtered to the same date range.
    3. Create an identical report or pivot table in Marketing Cloud Intelligence Data Pipelines with the same date range, dimensions, and measurements.
    4. Compare the measurement totals to make sure that they’re aligned.