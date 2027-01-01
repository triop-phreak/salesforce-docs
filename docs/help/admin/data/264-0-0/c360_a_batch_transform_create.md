---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52f0fff1a4dd4a97780f0c70fc503e6144e80db4bb29391f66b4e36bbede5b4a
title: Create a Batch Data Transform
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23b189e2e686ad214fe029a3ac5e0ae4351dd88cb0deb1844d1352bf2ed39402
description: Create a batch data transform with data lake objects or data model objects by using the in-app builder.
products:
  - Data 360
release: "264"
---
# Create a Batch Data Transform

Create a batch data transform with data lake objects or data model objects by using the in-app builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d179866e65">User Permission Sets
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179866e65 ">To create batch data transforms</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179866e65 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, on the Data Transforms tab, click **New**.
    
    If the Data Transforms tab isn’t visible, click **More** and select **Data Transforms**.
2. Select **Batch Data Transform**, and then click **Next**.
3. Select the object type.
4. Select the data source.
    
    If you selected data model objects as the source, select a data space from the dropdown menu. The data transform output applies only to the specified data space.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note A data transform that runs on data model objects is restricted to a data space. You can't associate a data transform that runs on data lake objects with a data space.
5. Select the initial input data for the batch data transform.
    1. Click **Add Input Data**, and select the objects that you want to add.
    2. In the columns list, choose which of the object’s columns to include in your input data, or select **Name** to select all columns.
        
        ![Add Input Data screen with Selected Columns area highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_batch_transform_add_input_data_DLO_modal_selected.png)
        
        If you added multiple source objects, select each object one at a time and then choose its columns. The columns list shows only the columns for the selected object.
    3. Click **Next**.
        
        An input node for each input data selection is added to the canvas.
6. To set a currency for the transform, in the builder header, open **Settings**. In the **Settings** panel, select a currency.
    
    Use this same action while you edit an existing transform.
7. Add a node to the batch data transform by clicking the Add Node button (![Add Node button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_button_add_node.png)) between two nodes or at the end of the batch data transform. Then, select the node type.
    
    To show the Add Node button between two nodes, hover the cursor on the connecting line.
8. Preview the results of each node and transformation that you added by selecting the node or transformation in the canvas.
    
    To edit or delete a node, select the node, open Node Actions, and then select the appropriate action. To edit or delete a transformation in a Transform node, select the Transform node, select the transformation step, and then click Edit Transformation or Delete Transformation.
9. To connect, join, or append nodes in the canvas, drag the Add Node button (![Add Node button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_button_add_node.png)) next to a node or Branch button (![Branch Recipe icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_button_branchRecipe.png)) on top of another node in the canvas. Select one of the Connect Nodes options.
    
    ![The Connect Nodes menu displays Join, Append, and Update nodes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_batch_transform_connect_nodes.png)
10. End the data transform with one or more output nodes.
11. Select either **Replace** or **Upsert** for the output Write Mode.
    
    Upsert loads all input data in every run, merging it into the output. Replace attempts incremental transforms, loading only changes from previous runs into the output.
12. Select the object to write the results to.
    - If your data source is a data lake object, select the object to write the results to, and then click **Apply**.
    - If your data source is a data model object, select the object to write the results to or create a new object.
13. From the Batch Transform canvas, click **Save**.
14. Enter a descriptive name that indicates the specific manipulation or operation being performed on the data. A definition name is auto-populated in the Definition Name field. One transform can be associated with up to five transform definitions and are combined into a single composite transform. Each definition distinguishes the particular manipulation that definition applies to the transform.
15. Click **Save**.

#### See Also

- [_Salesforce Help_: Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&release=264.0.0&type=5 "A data space is a logical partition to organize your data for profile unification, insights, and marketing in Data 360. You can segregate your data, metadata, and processes into categories, such as brand, region, or department, and then enable users to see and work on data only in the context of their category. You can also merge and analyze data in data spaces.")