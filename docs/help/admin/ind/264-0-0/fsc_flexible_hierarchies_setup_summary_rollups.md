---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7221fece7da3b0068ad9b1523529d66ec5cc7c9d011446e465616e4fe0144d6f
title: Setup and Configuration of Summary Rollups in Flexible Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_setup_summary_rollups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_setup_summary_rollups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb17be9a904a38c2f26558618cee977fad30961709ef555c86b74b2acd114a3e
description: Turn on the org preference, and configure hierarchy types to establish your metric types. Then, customize Data Processing Engine definitions, and create a flow to orchestrate the calculations.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of Summary Rollups in Flexible Hierarchies

Turn on the org preference, and configure hierarchy types to establish your metric types. Then, customize Data Processing Engine definitions, and create a flow to orchestrate the calculations.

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
    </table>

To plan and implement summary rollup metrics correctly, follow a sequential workflow to set up, configure, compute, and show rollup data.

 
| Step | Where to Learn More |
| --- | --- |
| Learn the basics of summary rollup metrics in Flexible Hierarchies. | [Summary Rollup Metrics in Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_summary_rollup.htm&language=en_US) |
| Review the predefined Data Processing Engine definitions and the key nodes to consider for customization. | [Predefined Data Processing Engine Definitions for Summary Rollups in Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_explore_prebuilt_definitions.htm&language=en_US) |
| Explore the node-by-node explanation of the predefined Data Processing Engine definition. | [Explore the Predefined Data Processing Engine definition, Roll Up Account and Contact Opportunities with Data Cloud](https://help.salesforce.com/s/articleView?id=https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_example_summary_rollup.htm&language=en_US) |
| Turn on Flexible Hierarchies Summary Rollup to configure rollup metrics that aggregate values across a nested hierarchy to compute individual, child, and total values. | [Enable Summary Rollups in Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_enable_summary_rollup.htm&language=en_US) |
| To compute summary rollups with Data Processing Engine definitions via Data Cloud Runtime, assign the required object permissions to the Customer 360 Data Platform Integration permission set. | [Assign Object Permissions to Update Node Summaries](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_summary_rollup_object_permissions.htm&language=en_US) |
| To configure summary rollup metrics, add picklist values to the Node Measure Type field on the Flexible Hierarchy Node Summary object according to your business requirements. | [Add Picklist Values to Node Measure Type](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_configure_rollup_picklist_values.htm&language=en_US) |
| Create summary rollup metrics for a hierarchy type by using relevant node measure types. This node measure type determines the category that you want to summarize, such as total account balance or total opportunities. | [Configure Summary Rollup Metrics for Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_configure_rollup_metrics.htm&language=en_US) |
| To set up summary rollup calculations, create a Data Processing Engine definition or clone and customize the predefined Data Processing Engine definitions. To make sure that any recent updates to rollup metrics are accounted for, create schedule-triggered flows and run these definitions. | [Create and Deploy Data Processing Engine Definitions to Compute Summary Rollups for Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_configure_summary_rollup_dpe_definitions.htm&language=en_US) |

- **[Summary Rollup Metrics in Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_summary_rollup.htm&release=264.0.0&type=5)**  
    Understand how summary rollup metrics aggregate data across nodes in a flexible hierarchy so that your business users can make faster, data-backed decisions during live business reviews.
- **[Predefined Data Processing Engine Definitions for Summary Rollups in Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_explore_prebuilt_definitions.htm&release=264.0.0&type=5)**  
    Explore the predefined Data Processing Engine definitions provided to roll up account and contact opportunities with Data 360 or CRM Analytics. Understand how each definition functions and when to use it.
- **[Enable Summary Rollup in Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_enable_summary_rollup.htm&release=264.0.0&type=5)**  
    Turn on Flexible Hierarchies Summary Rollup to configure rollup metrics that aggregate values across a nested hierarchy to compute individual, child, and total values.
- **[Assign Object Permissions to Update Node Summaries](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_summary_rollup_object_permissions.htm&release=264.0.0&type=5)**  
    To compute summary rollups by using Data Processing Engine definitions via Data Cloud runtime and update these values in the node summary records, assign the required object permissions to the Customer 360 Data Platform Integration permission set.
- **[Add Picklist Values to Node Measure Type](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_configure_rollup_picklist_values.htm&release=264.0.0&type=5)**  
    To configure summary rollup metrics, add picklist values to the Node Measure Type field on the Flexible Hierarchy Node Summary object according to your business requirements. A node measure type indicates the categories that your hierarchy summarizes, such as total account balance or total opportunities.
- **[Configure Summary Rollup Metrics for Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_configure_rollup_metrics.htm&release=264.0.0&type=5)**  
    Create summary rollup metrics for a hierarchy type by using relevant node measure types. This node measure type determines the category that you want to summarize, such as total account balance or total opportunities.
- **[Create and Deploy Data Processing Engine Definitions to Compute Summary Rollups for Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_configure_summary_rollup_dpe_definitions.htm&release=264.0.0&type=5)**  
    Compute individual, child, and total rollup metrics for all the nodes in a hierarchy. To set up these calculations, create a Data Processing Engine definition or clone and customize the predefined Data Processing Engine definitions. To make sure that any recent updates to rollup metrics are accounted for, create schedule-triggered flows and run these definitions.
- **[Compute Summary Node Rollups from Externally Imported Flexible Hierarchy Data](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_create_node_summaries_partial_import.htm&release=264.0.0&type=5)**  
    To update flexible hierarchy node summary records, import node contribution values from an external system. Then use a Data Processing Engine (DPE) definition to calculate and roll up child and total aggregate values across the hierarchy.
- **[Example: Calculate Net Fund Flow Rollups for Flexible Hierarchy Summary Records](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_example_external_rollup.htm&release=264.0.0&type=5)**  
    An asset management firm aggregates externally imported net fund flows across a Salesforce hierarchy. Use a custom Data Processing Engine definition to automatically calculate and roll up values from individual fund nodes to parent desks and divisions.