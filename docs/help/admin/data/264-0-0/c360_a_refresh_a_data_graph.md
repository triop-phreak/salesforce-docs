---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0866dc472a5d75a96f8e4b962e8f817a54fd9a1dab9b887b1675a8e4cf14fa5
title: Schedule a Refresh for a Data Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_refresh_a_data_graph.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_refresh_a_data_graph.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7c6f8538d5a26c38ba5241bbccd1537050dec50d4c353bc3d6a170c4bf8e3e6
description: Set a refresh interval that matches how often your data changes and how fresh you need it to be.
products:
  - Data 360
release: "264"
---
# Schedule a Refresh for a Data Graph

Set a refresh interval that matches how often your data changes and how fresh you need it to be.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d147017e69">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d147017e69 ">To schedule a refresh for a data graph:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d147017e69 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Graphs, next to the data graph that you want to schedule, select **Schedule**.
2. Select a refresh interval.
3. Save your changes.

The **Schedule** column shows the interval that you set, and **Last Refreshed On** shows the time of the most recent refresh. While a refresh runs, the data graph shows a processing status, and you can still access its data.

The schedule applies to standard data graphs that use incremental or full rebuild refresh. Streaming and real-time data graphs follow their own write paths. The refresh type is fixed when you create the data graph, so to use a different type, create a new data graph.