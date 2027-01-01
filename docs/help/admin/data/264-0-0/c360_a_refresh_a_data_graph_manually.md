---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46fa1b7fbfd8a73c1c06898ea7ba0e81c5e08b54b6a5583d3faaeae4060da666
title: Refresh a Data Graph Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_refresh_a_data_graph_manually.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_refresh_a_data_graph_manually.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f418ca983fcd9a3f9e9612ecd53c2c64a59ac056b9fc7cfde0daa5898f13a61f
description: Refresh Now runs a full rebuild on demand, so you can catch up on changes without waiting for the next scheduled run.
products:
  - Data 360
release: "264"
---
# Refresh a Data Graph Manually

**Refresh Now** runs a full rebuild on demand, so you can catch up on changes without waiting for the next scheduled run.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d57432e71">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57432e71 ">To refresh a data graph:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57432e71 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Graphs, find the data graph that you want to refresh.
2. Select **Refresh Now**.

Your data stays accessible while the rebuild runs. Because Refresh Now is a full rebuild, it consumes full-rebuild credits. See Refresh Now Behavior in [Data Graph Refresh Process](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graph_refresh_process.htm&release=264.0.0&type=5 "Refresh writes data into a data graph. Learn what each write path writes, when new records and deletes appear, and why temporary differences occur.") for what each write path does.