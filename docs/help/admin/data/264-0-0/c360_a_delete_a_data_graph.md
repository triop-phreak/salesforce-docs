---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cf8ad4217d117a16540777dcefd70921ebb7789dc356dfe637e0f11f96d2e2c
title: Delete a Data Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_delete_a_data_graph.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_delete_a_data_graph.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77f3be8d873a2827168c29ac75e99566573f00ff1e6986b3434ba1caa7bc6ded
description: In Data 360, when you delete a data graph, the record’s DMO schema structure and the queryable JSON blob are also deleted. Deleting a data graph removes it and all related data. You can’t undo this action or retrieve a deleted data graph.
products:
  - Data 360
release: "264"
---
# Delete a Data Graph

In Data 360, when you delete a data graph, the record’s DMO schema structure and the queryable JSON blob are also deleted. Deleting a data graph removes it and all related data. You can’t undo this action or retrieve a deleted data graph.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d80678e67">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80678e67 ">To delete a data graph:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80678e67 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, go to the Data Graphs.
2. Click **Delete** for the data graph you want to delete.
3. In the confirmation window, click **Delete**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note A data graph depends on data sourced from the data model objects and calculated insight objects. To ensure that data remains consistent, you can’t delete the objects, fields, or relationships that are included in a data graph. You also can’t delete calculated insights objects and calculated insight measures referenced in a data graph.