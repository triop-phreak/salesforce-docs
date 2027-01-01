---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9caf8bc958f7c1dbd0c7612b3e50db3e08f93c6579d53367bc80cff5803eba14
title: Create a Searchable Object Configuration for Vehicle Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_search_setupconfigure_a_searchable_object_configuration_for_vehicle_inventory_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_search_setupconfigure_a_searchable_object_configuration_for_vehicle_inventory_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34841c928127f3d89b1a16333afe0d7234b858798647cd7ed4a68f88ba39325e
description: To define how data is updated in the Vehicle Searchable Field object, which is used as the basis of vehicle inventory search, create a searchable object configuration. To create and update Vehicle Searchable Field records, select the Data Processing Engine definition that transforms data from multiple source objects. If you use Vehicle as the searchable object, you don’t need to use a Data Processing Engine definition to transform data.
products:
  - Automotive
release: "264"
---
# Create a Searchable Object Configuration for Vehicle Inventory

To define how data is updated in the Vehicle Searchable Field object, which is used as the basis of vehicle inventory search, create a searchable object configuration. To create and update Vehicle Searchable Field records, select the Data Processing Engine definition that transforms data from multiple source objects. If you use Vehicle as the searchable object, you don’t need to use a Data Processing Engine definition to transform data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37073e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37073e63 ">To create a searchable object configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37073e63 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

Enable the Criteria-Based Search and Filter feature in your org.

1. From Setup, enter Criteria in the Quick Find box, then select **Criteria-Based Search and Filter**.
2. On the Searchable Object Configuration tab, click **New**.
3. Enter a name for the configuration.
    
    The API Name field is automatically populated.
4. For Searchable Object, search for and select **Vehicle Searchable Field**.
5. Enter a description.
6. For Data Synchronization Job, search for and select a Data Processing Engine definition.
    
    Activate the definition when you clone the Update Vehicle Searchable Field Values template so that you can select it.

You can create a scheduled flow to run the definition at defined intervals so that the data is synchronized regularly.

#### See Also

- [_Salesforce Help_: Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter.htm&language=en_US)