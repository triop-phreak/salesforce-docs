---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed7e5df8ea8ce036381553620269ae4d935f7878d751de97684c5727017e2c20
title: Compute Summary Node Rollups from Externally Imported Flexible Hierarchy Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_create_node_summaries_partial_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_create_node_summaries_partial_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69dcf8c8aadecda48418145099731cf8e7890240fecdc1e5d92b91cdede718e5
description: To update flexible hierarchy node summary records, import node contribution values from an external system. Then use a Data Processing Engine (DPE) definition to calculate and roll up child and total aggregate values across the hierarchy.
products:
  - Financial Services
release: "264"
---
# Compute Summary Node Rollups from Externally Imported Flexible Hierarchy Data

To update flexible hierarchy node summary records, import node contribution values from an external system. Then use a Data Processing Engine (DPE) definition to calculate and roll up child and total aggregate values across the hierarchy.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d338537e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d338537e68 ">To import data and create Data Processing Engine definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d338537e68 ">
              <p>Modify All Data</p>
              <p>AND</p>
              <p>Customize Application and Modify All Data system
                permissions</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Flexible Hierarchy Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

- When you import external records, map each record to its corresponding node by using the Flexible Hierarchy Node ID.
- If you import flexible hierarchy node summary records that have all field values populated, the node value, child aggregate value, and total value appear in the hierarchy builder without requiring you to run a DPE definition.

Use Data Processing Engine definitions to roll up imported data across the hierarchy when the external system can't compute child aggregate values. For example, an asset management system exports fund subscriptions and redemptions for each entity but doesn't know how those entities are structured in the hierarchy. To roll up the imported data across the hierarchy when the external system can't compute child aggregate values, build a Data Processing Engine definition.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Build your own definition or clone and customize an existing predefined definition to match your data source.

1. Confirm that a flexible hierarchy with active nodes exists in Salesforce.
2. Import the node contribution values from your external system into the Flexible Hierarchy Node Summary object by using Data Loader or APIs.
    
    To compute summary rollups, make sure that the hierarchy ID in the external data matches the flexible hierarchy ID.
3. Create a Data Processing Engine definition to compute the rollup values.
4. (Optional) Clone and customize the predefined DPEs.
5. Save and activate the Data Processing Engine definition.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note If rollup values are null, make sure that the NodeMeasureType value that the Data Processing Engine definition writes matches both a picklist value in the Node Measure Type field on the flexible hierarchy node summary object and the summary rollup metric on the hierarchy type.
6. Run the definition manually, or schedule it to run automatically.
    
    To keep rollup values current as the external system provides updated data, use a schedule-triggered flow to run the definition at regular intervals. For example, if your banking system exports account balances nightly, schedule the definition to run after the import completes.
7. Verify that the rollup metrics appear correctly in the hierarchy.
    
    Open the hierarchy in the Graph or Grid view, and click a node to view its rollup metrics.

After you run the definition, the rollup metrics for each node appear in the hierarchy in Graph or Grid view. Child aggregate values and total values reflect the imported node contribution data.

#### See Also

- [_Salesforce Help:_ Create and Deploy Data Processing Engine Definitions to Compute Summary Rollups for Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_configure_summary_rollup_dpe_definitions.htm&release=264.0.0&type=5 "Compute individual, child, and total rollup metrics for all the nodes in a hierarchy. To set up these calculations, create a Data Processing Engine definition or clone and customize the predefined Data Processing Engine definitions. To make sure that any recent updates to rollup metrics are accounted for, create schedule-triggered flows and run these definitions.")
- [_Salesforce Help:_ Explore the Roll Up Account and Contact Opportunities Data Processing Engine Definition](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_example_summary_rollup.htm&release=264.0.0&type=5 "Explore a practical example of analyzing the predefined Data Processing Engine definition, Roll Up Account and Contact Opportunities With Data 360. Included with Flexible Hierarchies, this definition rolls up opportunity amounts linked to account and contact nodes.")
- [_Developer Documentation:_ Flexible Hierarchy Node Summary Object Fields](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_flexhiernodesummary.htm)
- [_Salesforce Help:_ Example: Calculate Net Fund Flow Rollups for Flexible Hierarchy Summary Records](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_example_external_rollup.htm&release=264.0.0&type=5 "An asset management firm aggregates externally imported net fund flows across a Salesforce hierarchy. Use a custom Data Processing Engine definition to automatically calculate and roll up values from individual fund nodes to parent desks and divisions.")