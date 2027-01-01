---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 856723ff2d6e8a8d52fde89e3a9ab8f32f48526dcf2bd8ec608b22283a123562
title: Create a Searchable Object Configuration for Vehicle Definition Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_search_setupconfigure_a_searchable_object_configuration_for_vehicle_def_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_search_setupconfigure_a_searchable_object_configuration_for_vehicle_def_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 354199f800ff31d4e8074105250c42881a42b2d774e433da8b62980bd2b46e1a
description: To define how data is updated in the Vehicle Definition Searchable Field object, which is used as the basis of vehicle definition search, create a searchable object configuration. To create and update Vehicle Definition Searchable Field records, select the Data Processing Engine definition that transforms data from multiple source objects.
products:
  - Automotive
release: "264"
---
# Create a Searchable Object Configuration for Vehicle Definition Search

To define how data is updated in the Vehicle Definition Searchable Field object, which is used as the basis of vehicle definition search, create a searchable object configuration. To create and update Vehicle Definition Searchable Field records, select the Data Processing Engine definition that transforms data from multiple source objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d137756e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137756e63 ">To create a searchable object configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137756e63 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

Enable the Criteria-Based Search and Filter feature in your org.

1. From Setup, enter Criteria in the Quick Find box, then select **Criteria-Based Search and Filter**.
2. On the Searchable Object Configuration tab, click **New**.
3. Enter a name for the configuration.
    
    The API Name field is automatically populated.
4. For Searchable Object, search for and select **Vehicle Definition Searchable Field**.
5. Enter a description.
6. For Data Synchronization Job, search for and select a Data Processing Engine definition.
    
    Activate the definition when you clone the Update Vehicle Definition Searchable Field Values template so that you can select it.