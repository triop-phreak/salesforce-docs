---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77ddecdd79d738bc1fcdf8251ea033e3f6932396fdb07ea230a47fb779ba35ce
title: Create and Deploy Data Processing Engine Definitions to Compute Summary Rollups for Flexible Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_configure_summary_rollup_dpe_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_configure_summary_rollup_dpe_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e57043e7cf4268d17694d84fe53f237cee2e72eb29bda2eec32ebfcb94a6924
description: Compute individual, child, and total rollup metrics for all the nodes in a hierarchy. To set up these calculations, create a Data Processing Engine definition or clone and customize the predefined Data Processing Engine definitions. To make sure that any recent updates to rollup metrics are accounted for, create schedule-triggered flows and run these definitions.
products:
  - Financial Services
release: "264"
---
# Create and Deploy Data Processing Engine Definitions to Compute Summary Rollups for Flexible Hierarchies

Compute individual, child, and total rollup metrics for all the nodes in a hierarchy. To set up these calculations, create a Data Processing Engine definition or clone and customize the predefined Data Processing Engine definitions. To make sure that any recent updates to rollup metrics are accounted for, create schedule-triggered flows and run these definitions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Unlimited</strong> and <strong>Agentforce</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d286649e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d286649e66 ">To create or clone and customize Data Processing Engine definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d286649e66 ">
              <p>Modify All Data</p>
              <p>AND</p>
              <p>Customize Application and Modify All Data system permissions</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Flexible Hierarchy Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Assign users the required permissions for Data Processing Engine, and configure Data Cloud Runtime or CRM Analytics Runtime for your definitions. See [Data Processing Engine Setup](https://help.salesforce.com/s/articleView?id=ind.dpe_setup_parent.htm&language=en_US).

## Clone and Customize the Predefined Data Processing Engine Definitions to Compute Summary Rollups for Flexible Hierarchies

The Flexible Hierarchies feature includes these predefined Data Processing Engine definitions that calculate metrics by using Data Cloud Runtime or CRM Analytics Runtime. Clone and customize these definitions to roll up opportunity amounts linked to account and contact nodes, or just to contact nodes.

1. From Setup, in the Quick Find box, enter Data processing Engine, and then select **Data processing Engine**.
2. Click the List View Controls button (![List View Controls](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/flexible_hierarchies/fsc_flexible_hierarchies_listview_dropdown.png)), and click **New**.
3. Give a name to the list, specify the list API name, and save the list.
4. Click **Add Filter**, and specify these values:
    - Field: Process Type
    - Operator: Equals
    - Value: Flexible Hierarchy
5. Save the filter.
6. View these predefined Data Processing Engine definitions.
    
    - Roll Up Account and Contact Opportunities with Data Cloud
    - Roll Up Contact Opportunities with Data Cloud
    - Roll Up Account and Contact Opportunities with CRM Analytics
    - Roll Up Contact Opportunities with CRM Analytics
    
    Access to these predefined definitions depends on Data Cloud Runtime and CRM Analytics Runtime availability.
7. Click a Data Processing Engine definition that you plan to clone and customize.
8. Click the arrow ![Dropdown Arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/flexible_hierarchies/fsc_flexible_hierarchies_clone_option.png) next to Save, and select **Save As**.
9. Specify the name, API name, and description, and save the definition.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note Provide meaningful names for Data Processing Engine definitions.
10. Click the Filter Nodes for Hierarchy Type node, and enter the API name of the hierarchy type in the filter condition.
11. Add picklist values to the Node Measure Type field on the Flexible Hierarchy Node Summary object.
    
    Make sure the NodeMeasureType value exactly matches the picklist value you added to the Flexible Hierarchy Node Summary object. A mismatch causes rollup values to appear as null.
12. Customize other nodes if needed.
13. Save and activate the definition.
14. [Run the definition manually](https://help.salesforce.com/s/articleView?id=ind.dpe_run_builder.htm&language=en_US), or [automate it using a schedule-triggered flow](https://help.salesforce.com/s/articleView?id=ind.dpe_run.htm&language=en_US).

## Create a Data Processing Engine Definition to Compute Summary Rollups for Flexible Hierarchies

Create a Data Processing Engine definition with Data Cloud Runtime or CRM Analytics Runtime to compute summary rollup metrics for hierarchy nodes. Activate the definition and run it.

1. [Create and activate a Data Processing Engine definition](https://help.salesforce.com/s/articleView?id=ind.dpe_create.htm&language=en_US) with Data Cloud Runtime or CRM Analytics Runtime. When creating a definition, keep these considerations in mind.
    
    - Select the process type as Flexible Hierarchy.
    - If you’ve selected Data Cloud Runtime, select the Dataspace that includes the Data Lake objects, and select the object type as Data Lake Object.
    - Make sure that you select Flexible Hierarchy Node Summary as the writeback object.
2. [Run the definition manually](https://help.salesforce.com/s/articleView?id=ind.dpe_run_builder.htm&language=en_US), or [automate it using a schedule-triggered flow](https://help.salesforce.com/s/articleView?id=ind.dpe_run.htm&language=en_US).