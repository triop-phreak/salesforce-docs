---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6c48f7681139550a72f8bc15ed2d9fb4fe3d20b267f38b5f92f8a277aed3122
title: View Content Viewer User Engagement Insights in Data Explorer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_view_content_viewer_user_engagement_insights_in_data_explorer.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_view_content_viewer_user_engagement_insights_in_data_explorer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 332f4a656cdb5ef9c409159597763147607cf8a2614bca5f374a985305893978
description: Data 360 automatically creates an engagement telemetry data stream and a data lake object (DLO) to track user engagement with the Content Viewer. The Content Viewer is available only for harmonized content. You can view engagement data from the Data Explorer tab.
products:
  - Data 360
release: "264"
---
# View Content Viewer User Engagement Insights in Data Explorer

Data 360 automatically creates an engagement telemetry data stream and a data lake object (DLO) to track user engagement with the Content Viewer. The Content Viewer is available only for harmonized content. You can view engagement data from the **Data Explorer** tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d156245e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d156245e74 ">To view engagement insights</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d156245e74 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;">Data 360 Architect permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, go to the **Data Explorer** tab.
2. Select a data space.
3. Select **Data Lake Object** as object type.
4. Search and select the relevant DLO associated with your harmonized Unstructured Data Model Object (UDMO) and engagement data stream. Engagement DLOs have the label “Engagements” indicated in their name.
5. The list of telemetry events that have been fired for the harmonized UDMO opens in a table view.

- You can configure the columns of this table to view file attributes you’re interested in. To add or remove columns from your table view, click **Edit Columns** on the top right. Move any column from the left to the right to add it to your view, or from the right to the left to remove it from your view. For example, to include events from a specific time in your table view, make sure the **DateTime** column is included in your view.
- You can filter the columns you’re interested in. Click the filtering icon on the top right, and click **Add Filter** to select from the **Field** list the event attribute you’re interested in. For example, to get a filtered view of user engagement with content coming from a specific source, select the **Data Source** filter under **Field**, select equals as the **Operator**, and enter the content source (for example, Google Drive) under **Value**.

With the engagement data displayed, you can analyze how your users interact with your harmonized content. For example, you can find the content source that users engage with most.

#### See Also

- [_Salesforce Help_: View Your Data in Data Explorer](https://help.salesforce.com/s/articleView?id=data.c360_a_view_your_data.htm&release=264.0.0&type=5 "In Data Explorer, you can view Data 360 data from your data lake objects (DLOs), data model objects (DMOs), calculated insight objects (CIOs), or data graphs. You can personalize your view by editing the columns and use filters to show only the most relevant data for the selected object.")