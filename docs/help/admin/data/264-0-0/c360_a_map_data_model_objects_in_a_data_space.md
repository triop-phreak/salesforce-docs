---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82f7769d8ecbf637e568a7ebd3328df2172955c1ba9d766bb68cc266086a5c1a
title: Map Data Model Objects in a Data Space
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_map_data_model_objects_in_a_data_space.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_map_data_model_objects_in_a_data_space.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6731821b328446de3f5adf1c305b43cd4cf910685ed4501b193bbae5484d6285
description: Create connections between data lake objects (DLOs) in a data space and data model objects (DMOs). You can use only mapped fields and objects with relationships for segmentation and activation.
products:
  - Data 360
release: "264"
---
# Map Data Model Objects in a Data Space

Create connections between data lake objects (DLOs) in a data space and data model objects (DMOs). You can use only mapped fields and objects with relationships for segmentation and activation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with add-on license: <strong>Data Spaces</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d90252e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90252e69 ">To map data objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90252e69 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you map a data object to a data space, review [Data Mapping](https://help.salesforce.com/s/articleView?id=data.c360_a_data_mapping.htm&type=5&language=en_US) to understand the requirements and DMO relationships.

1. In Data 360, go to the Data Streams tab.
2. Open the data stream that you want to map. The Data Mapping section shows all the data spaces that a DLO is associated with.
3. Click **Start**.
    
    ![DLO Mapping](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_dlo_mapping_data_spaces.png)
4. Under Data Model entities, click **Select Objects**.
    
    On the canvas, the source DLOs are on the left, and the target DMOs are on the right. All standard DMOs are available for mapping.
5. To select a custom data model, go to the Custom Data Model tab, and click **New Custom Object**.
6. Review the object label, object API name, and fields.
7. Click **Save**.
8. To establish a mapping, select the field in the DLO, and click the related field in the DMO. A confirmation appears with an arrow connecting the fields.
9. Click **Save**.

#### See Also

- [_Salesforce Help_: Map Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_map_custom_data_model_objects.htm&release=264.0.0&type=5 "Data mapping relates Data Lake Object (DLO) fields to Data Model Object (DMO) fields, paving the way for unifying your source data into a single standardized Customer 360 data model.")