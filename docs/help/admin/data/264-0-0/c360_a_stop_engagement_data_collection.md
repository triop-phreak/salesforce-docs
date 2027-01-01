---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aab253cd2cb69b11b3079ac391a0fb37048b466b2b49738a85c93d13b8b8137a
title: Stop Engagement Data Collection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_stop_engagement_data_collection.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_stop_engagement_data_collection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e72935f843fb150cea5956cf54bee3c7dba47a55da1b904c1c4eab0ca9a3a0a0
description: User engagement data is collected by default to generate valuable insights, but you can choose to stop data collection for a specific engagement data stream by deleting the engagement data stream and associated Data Lake Object (DLO).
products:
  - Data 360
release: "264"
---
# Stop Engagement Data Collection

User engagement data is collected by default to generate valuable insights, but you can choose to stop data collection for a specific engagement data stream by deleting the engagement data stream and associated Data Lake Object (DLO).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d115911e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115911e71 ">To stop engagement data collection</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115911e71 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;">Data 360 Architect permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the **Data Streams** tab, and locate the engagement data stream associated with the harmonized Unstructured Data Model Object (UDMO). Engagement data streams have the label “Engagements” indicated in their name. Open the Data Lake Object tab, and locate the telemetry DLO.
2. From the dropdown menu on the relevant data stream row, select **Delete Data Stream**.
3. Open the **Data Lake Object** tab, and locate the telemetry DLO.

Data 360 immidiately stops Content Viewer engagement data.

#### See Also

- [_Salesforce Help_: Remove Data Lake Objects from Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_remove_data_lake_objects_from_data_spaces.htm&release=264.0.0&type=5 "Before deleting a data lake object (DLO) from a data space, remove all the dependencies like mappings from the DLO.")