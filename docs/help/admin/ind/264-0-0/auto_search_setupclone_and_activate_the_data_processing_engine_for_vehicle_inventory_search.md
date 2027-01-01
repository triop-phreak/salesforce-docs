---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db7333ae7a811b9904bc98c7e2467f10176cad5545df9e923e9c4dc5f22652fa
title: Clone and Activate the Data Processing Engine for Vehicle Inventory Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_search_setupclone_and_activate_the_data_processing_engine_for_vehicle_inventory_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_search_setupclone_and_activate_the_data_processing_engine_for_vehicle_inventory_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c37064bc9056c28f40f4d8ae08d03771944c297be45339d220834767984b2a91
description: Use a Data Processing Engine definition to transform data from multiple objects and fields into a single source of truth for vehicle inventory search. The Update Vehicle Searchable Field Values (DPE) template combines fields from multiple objects and applies filters, formulas, and aggregation logic to write back data into the Vehicle Searchable Field object. Clone the DPE template to create your own copy and add it to the searchable object configuration for Vehicle Searchable Field.
products:
  - Automotive
release: "264"
---
# Clone and Activate the Data Processing Engine for Vehicle Inventory Search

Use a Data Processing Engine definition to transform data from multiple objects and fields into a single source of truth for vehicle inventory search. The Update Vehicle Searchable Field Values (DPE) template combines fields from multiple objects and applies filters, formulas, and aggregation logic to write back data into the Vehicle Searchable Field object. Clone the DPE template to create your own copy and add it to the searchable object configuration for Vehicle Searchable Field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d137629e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137629e63 ">To create a Data Processing Engine definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137629e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Turn on Automotive, Data Pipelines, and Criteria-Based Search and Filter settings in your org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note In Spring '25, we updated the data processing engine (DPE) template to support images for the card-based display format for vehicle inventory search. If you used the **Update Vehicle Searchable Field Values** DPE template to create a definition before Spring '25, we recommend that you create a definition using the updated template or modify your existing definitions based on the updated template.

1. From Setup, enter Data Processing Engine in the Quick Find box, and then select **Data Processing Engine** under Workflow Services.
2. Click the **Update Vehicle Searchable Field Values** definition.
3. Click **Save As** on the definition header and enter a name for the new definition.
4. Click **Save**.

To use this cloned definition in the searchable object configuration, click **Activate** on the definition header. You can create a scheduled flow to run the DPE definition at regular intervals.

#### See Also

- [_Salesforce Help_: Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter.htm&language=en_US)