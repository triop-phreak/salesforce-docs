---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fa886cc0f52bc4de8280bf717de6cf0db17de11bcd3b2a9c344a6aeafd511e7
title: Add a Map Layer in Salesforce Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_marker_layers_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_marker_layers_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ecf58679081de287a2d8e1614e187ddae094191df4afe2af2041a567e87fb83
description: Add a layer to display records or geographic information on the map. Create marker, shape, and data layers to visualize your Salesforce data, define territories, and add third-party context for your field users. Save a layer in a private folder, or share it by saving it in the Corporate folder.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Add a Map Layer in Salesforce Maps

Add a layer to display records or geographic information on the map. Create marker, shape, and data layers to visualize your Salesforce data, define territories, and add third-party context for your field users. Save a layer in a private folder, or share it by saving it in the Corporate folder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong> and <strong>Salesforce Classic</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d18256e78">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18256e78 ">To configure Maps features:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18256e78 ">Customize Application</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18256e78 ">To use the Corporate folder:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18256e78 ">Folder Permissions</td>

        </tr>
      </tbody>
    </table>

1. Click **Layers** in Salesforce Maps.
2. Select which folder to save the layer in. To keep the layer private, select **Saved** | **Personal**. To share it with other users based on folder permissions, select **Saved** | **Corporate**.
3. Enter a name and description.
4. Configure the layer for the type that you want to create.
    - **Marker layer** (display object records on the map)—select the object whose records you want to show, plus the filter and style options.
    - **Shape layer** (draw geographic boundaries to define territories)—define the shape, and click **Display** to configure the appearance. Boundary data comes from an external provider, such as the US government. If the provider updates their data, your shape layer reflects the changes.
    - **Data layer** (show proprietary or third-party data)—select the data source, filters, and style. Before you can use an ArcGIS layer, enable Cross-Origin Resource Sharing (CORS) on the Esri Portal. See [Configure the ArcGIS Connector for Salesforce Maps](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_arcgis_connector.htm&release=264.0.0&type=5 "Connect Salesforce Maps to ArcGIS layers and data sources from your company's Esri Portal.").
5. Save.

To change a layer after you create it, see [Edit a Salesforce Maps Layer](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_layer_edit.htm&release=264.0.0&type=5 "Change a layer's name, description, filters, style, or data source after you create it.").

- **[Edit a Salesforce Maps Layer](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_layer_edit.htm&release=264.0.0&type=5)**  
    Change a layer's name, description, filters, style, or data source after you create it.