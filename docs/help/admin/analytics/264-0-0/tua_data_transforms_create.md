---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc82ccff2f0f51fa6ee1e81b3be85d1030c51564705e61f39edd5b9d73e56d13
title: Add a Batch Data Transform
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_transforms_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_transforms_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b57ef59698cc9f54d0d4b3f2ffaa9dae69e5804ef58b4fa69895263326c5a926
description: Create a batch data transform with data objects by using the in-app builder.
products:
  - Tableau Next
release: "264"
---
# Add a Batch Data Transform

Create a batch data transform with data objects by using the in-app builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59438e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59438e56 ">To create batch data transforms</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59438e56 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. On your Tableau Next home page, click **Add**, and then select **Data Transform**.
2. Select an existing workspace or create a workspace.
3. Click **Continue**.
4. Add an existing transform or create a transform on the data objects.
    
    - To start with an existing transform, select the transform, click **Add**, and then go to the **Data Transforms** section to open the added data transform in the canvas.
    - To start with a data object, select the data object and the specific columns that you want to include. Click **Add** to open the canvas.
5. When the canvas is open, click **Add Data** to add more input data objects.
6. Add a node to the batch data transform by clicking the Add Node button (![Add Node button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/analytics/images/bi_button_add_node.png)) between two nodes or at the end of the batch data transform. Then, select the node type. To show the Add Node button between two nodes, hover on the connecting line.
7. Preview the results of each node and transformation that you added by selecting the node or transformation in the canvas.
    
    To edit or delete a node, select the node, click the ![Open Node Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/analytics/images/bi_button_openNodeActions.png), and then select the appropriate action. To edit or delete a transformation in a transform node, select the transform node, click the ![Open Node Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/analytics/images/bi_button_openNodeActions.png), and then select the appropriate action.
8. To connect, join, or append nodes in the canvas, drag the Add Node button (![Add Node button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/analytics/images/bi_button_add_node.png)) next to a node or Branch button (![Branch Recipe icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/analytics/images/bi_button_branchRecipe.png)) on top of another node in the canvas. Select one of the Connect Nodes options.
    
    ![Add a Batch Data Transform](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_add_batch_data_transform.png)
9. End the data transform with 1 or more output nodes.
10. Select either **Replace** or **Upsert** for the output Write Mode.
    
    Upsert loads all input data in every run, merging it into the output. Replace attempts incremental transforms, loading only changes from previous runs into the output. For more information, see [Write the Batch Data Transform Results to a Data Lake Object Output Node](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_output_node_dlo.htm&language=en_US) and [Write the Batch Data Transform Results to a Data Model Object Output Node](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_output_node_dmo.htm&language=en_US).
11. Select an existing data lake or data model object to write the results to, or create a new object, and then click **Apply**.
12. On the Batch Transform canvas, click **Save**.
13. Enter a descriptive name that indicates the specific manipulation or operation being performed on the data. A definition name is auto-populated in the Definition Name field.
14. **Save** your work.