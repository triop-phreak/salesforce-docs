---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37de11c87a5f1f83e56e5305cc6afd1a429c8fd23e7f586bf783cbc6c76d6f43
title: Edit a Data Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_edit_a_data_graph.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_edit_a_data_graph.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3261a92a94f918b86c63edbeaba13bb708f4a3c9fdd65cf574ab7950cbdf8fda
description: You can change a data graph’s name and description, associate new data model objects (DMO), and make additive changes to the existing primary and associated DMOs.
products:
  - Data 360
release: "264"
---
# Edit a Data Graph

You can change a data graph’s name and description, associate new data model objects (DMO), and make additive changes to the existing primary and associated DMOs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d217085e67">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d217085e67 ">To edit a data graph:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d217085e67 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Graphs, next to the data graph you want to change, select Edit.
    
    You can edit data graphs that aren’t in a processing state.
2. To add associated objects, click **+** or search for a DMO.
    
    If there's more than one path to a DMO, choose a path from the list of results. Longer paths add more levels to your data graph.
    
    In real-time data graphs, the relationship join must use the primary key of the parent data model object (DMO). If a relationship requires a non–primary key field from the parent DMO, it isn’t supported for real-time data graph.
3. To add fields, select them in the data graph’s DMOs.
    
    If the data graph is in draft status, you can add and remove objects and fields. If the data graph has any other status, you can add objects and fields but not remove existing ones.
    
    When you edit a real-time data graph, you can’t add DMOs that create an N:1 relationship. Real-time data graphs support only 1:1 and 1:N relationships for new associations. Existing real-time data graphs that already include N:1 relationships continue to run. However, changes to the parent DMO in an N:1 relationship aren’t immediately reflected in the data graph.
4. To change a DMO’s filters, select the DMO and go to the Filters tab.
    
    The available filter settings depend on the DMO category.
5. To edit the data graph’s properties, click **Edit Properties**.
    
    You can’t edit some properties, such as the API name and data space.
6. Save your work.
    
    - To save your changes without making the data graph active, click **Save Draft**. You can continue editing the data graph, but if you save a new draft, it overwrites the previous draft.
    - To save the data graph and process the changes, click **Save and Build**.
    
    During processing, the existing data graph remains active and shows a processing icon in its status. When processing is complete, the icon is removed, and the new data graph version is active.

If the build fails, select **Refresh Now**. In the meantime, the existing data graph remains active.