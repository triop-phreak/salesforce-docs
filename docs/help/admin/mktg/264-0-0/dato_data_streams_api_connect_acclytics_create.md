---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b00f39d0995157c9fec1a9f4410dc2ba8eeb57961bffccc9f43bd5c4b1811de2
title: Create an Account Analytics Data Stream in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_acclytics_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_acclytics_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac2cf4b01ba225762627dd46bb20168e79a4d67fadaf4663d6ceb26d21ef4f41
description: To pull user activity and measure user engagement, create a Marketing Cloud Intelligence Account Analytics data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create an Account Analytics Data Stream in Marketing Cloud Intelligence

To pull user activity and measure user engagement, create a Marketing Cloud Intelligence Account Analytics data stream.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65485e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65485e38 ">To create an API data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65485e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

To create an API data stream for Marketing Cloud Intelligence Account Analytics, you need access to the workspace that you’re requesting data for.

1. On the **Connect and Mix** tab, expand **Data Streams**.
2. Click **Add New**.
3. Select **Intelligence \[Datorama\] Account Analytics**.
4. In the General section, select the account and workspaces from the dropdown.
5. Set the time period for the initial data fetch. You can process data up to the past 180 days.
6. In Extended Properties, select the entities that you want to audit from the dropdown.
7. To change the mapping, click **Mapping**. You can also access mapping by selecting **Map to Model** at the bottom of the Create New Stream page.
8. To define advanced settings for the data stream, at the bottom of the Create New Stream page, click **Advanced Settings**.
9. Click **Create**.
10. Quality check your data. Compare the data pulled from the connector to the data in Marketing Cloud Intelligence Account Analytics.