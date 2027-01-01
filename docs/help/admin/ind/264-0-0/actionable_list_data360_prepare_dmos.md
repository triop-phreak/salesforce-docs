---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1776422e77292506a92dd88aaad86c9ade5707b423685b4235421f9cc6801fe3
title: Prepare Data 360 Data Model Objects for Actionable Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/actionable_list_data360_prepare_dmos.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.actionable_list_data360_prepare_dmos.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f449631409e1c02925670dea056cb5a1f70e0080a737709cc54736d8e4977416
description: Make sure that a data model object (DMO) with the data you want is available in Data 360 and ready to use. The data can come from a single source or be combined from multiple sources.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Prepare Data 360 Data Model Objects for Actionable Lists

Make sure that a data model object (DMO) with the data you want is available in Data 360 and ready to use. The data can come from a single source or be combined from multiple sources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Clouds that have Industry Sales Excellence and Data 360 licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4333e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4333e59 ">To manage DMOs, data streams, and data model mappings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4333e59 ">Data 360 Architect</td>

          </tr>
        </tbody>
      </table>

Before you prepare a data model object, make sure that Data 360 is connected to your Salesforce org. For more information, see [Connect Data 360 to Your Salesforce Org](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_connect_to_salesforce.htm&type=5&language=en_US).

How you prepare the DMO depends on where your data lives. If the data you want to filter on is already in a single source, verify the data lake object and map it to a DMO. If your data spans multiple sources, combine them with a batch data transform that writes to a DMO. The mapping and primary key are set differently in each path, so follow only the path that matches your data. Both paths result in a DMO that's ready for actionable lists.

1. If your data is already in a single source, verify the data lake object and map it to a DMO.
    1. In Data 360, go to **Data Lake Objects**, select the data lake object that contains your data, and verify that the records and the fields you want to filter on are present, including a field that contains the Salesforce Account ID.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_tip.png)
        
        Tip If records aren't present, verify your data stream configuration and run a manual refresh.
    2. Go to **Data Model Objects**, and select an existing data model object or create a custom one that maps to your data lake object.
        
        To create a custom DMO, see [Create a Custom Data Model Object](https://help.salesforce.com/s/articleView?id=data.c360_a_create_custom_data_model_object.htm&type=5&language=en_US).
    3. Verify that your data lake object is mapped to the DMO and that the field containing the Salesforce Account ID is designated as the primary key.
2. If you want to combine data from multiple sources, build the DMO with a batch data transform.
    1. Make sure that each data source is ingested into Data 360 as a data lake object.
        
        For more information, see [Prepare and Model Data](https://help.salesforce.com/s/articleView?id=data.c360_a_prepare_and_model_data.htm&type=5&language=en_US).
    2. Create a batch data transform to combine your sources. Filter records, join on a shared key such as the Salesforce Account ID, aggregate values, and calculate new fields.
        
        For more information, see [Batch Data Transforms](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_overview.htm&type=5&language=en_US) and [Transformations in Batch Data Transforms](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_transformation_overview.htm&type=5&language=en_US).
    3. Configure the transform's output node to write the results to a data model object. The output node sets the field mapping and the primary key, so no additional DMO mapping is needed.
        
        For more information, see [Output Node for a Data Model Object](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_output_node_dmo.htm&type=5&language=en_US).

Next, turn on the Actionable List with Data 360 data model objects setting in Setup.