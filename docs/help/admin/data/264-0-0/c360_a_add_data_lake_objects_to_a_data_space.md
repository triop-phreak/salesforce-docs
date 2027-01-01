---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc52bb7fb737e0440710658f6acf9bee72c276c200daf57beafd878918a2dab0
title: Add Data to a Data Space Using Data Lake Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_add_data_lake_objects_to_a_data_space.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_add_data_lake_objects_to_a_data_space.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0e2c5c7f61ed2d2221d918aaa44c798ce270aaa3ceaff8e2275c1e28cae0be6
description: You can associate a data lake object (DLO) to a data space with or without filters when you bring in data from any source to Data Cloud. You can add data by assigning the DLOs to specific data spaces. You can add a DLO to more than one data space.
products:
  - Data 360
release: "264"
---
# Add Data to a Data Space Using Data Lake Objects

You can associate a data lake object (DLO) to a data space with or without filters when you bring in data from any source to Data Cloud. You can add data by assigning the DLOs to specific data spaces. You can add a DLO to more than one data space.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with add-on license: <strong>Data Spaces</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d229730e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d229730e69 ">To add data to data spaces:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d229730e69 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note The data space record count filter does not impact DLOs. With the filter on, DLOs still display their total number of records that are ingested from the data stream.

1. In Data 360, go to the Data Spaces tab.
2. Select the data space.
3. Click **Add Data**, and select the DLOs that you want to add.
    
    ![Add Data to Data Space](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_add_data_to_data_spaces.png)
4. Click **Next**.
5. Set filters, or select **Add objects without filters**.
6. Click **Save**.

- **[Add Filters to a Data Lake Object](https://help.salesforce.com/s/articleView?id=data.c360_a_add_filters_to_a_data_object.htm&release=264.0.0&type=5)**  
    Use filters on the data lake object (DLO) field attributes to view region-specific or brand-specific data. Add the same DLO to multiple data spaces with different filters to segregate data.
- **[Data Space Mapping Filter Operators](https://help.salesforce.com/s/articleView?id=data.c360_a_data_space_filter_operators.htm&release=264.0.0&type=5)**  
    Use these operators to define filters when mapping Data Lake Objects (DLOs) to a data space. These filters make sure that only the relevant subset of your data is accessible within a specific data space.
- **[Remove Data Lake Objects from Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_remove_data_lake_objects_from_data_spaces.htm&release=264.0.0&type=5)**  
    Before deleting a data lake object (DLO) from a data space, remove all the dependencies like mappings from the DLO.