---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fd947d55e0f0af91b8ef6d4abbcbe62efaf5cb5c6e9da480a03e845a813970f
title: Applying Filters in the Data Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_apply_filters_dg.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_apply_filters_dg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6126a60f17035cb69696345e02ec8b0e5a46a980b30cdd79a412249cf218f5b6
description: You can apply filters when creating a new data graph or editing an existing one.
products:
  - Data 360
release: "264"
---
# Applying Filters in the Data Graph

You can apply filters when creating a new data graph or editing an existing one.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d42596e71">User Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42596e71 ">To edit a data graph:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42596e71 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

To apply filters:

1. From Data Graphs, click **New** to create a data graph, or next to an existing data graph, click **Edit**.
2. In the data graph editor page, select the DMOs and fields to include.
3. To add a filter condition:
    
    1. In the Conditions section, enter or update your filter condition in the text box.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
        
        Note Filter conditions in data graphs are evaluated using AND logic only.
    2. Use supported operators, and click **Add Condition**.
    
    The system validates the syntax automatically.
4. To apply sorting and limits:
    
    1. In the Sort and Limit section, choose the fields to sort by.
    2. Select the sort order (ascending or descending).
    3. Set the maximum number of related records and the time limit.
5. Review your changes and click Save and Build.