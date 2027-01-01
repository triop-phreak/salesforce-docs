---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1943fcc5485a8a3c0d9241339a4c044c2df056caf7d28e3bd6513a211283369a
title: Viewing Data Relationships with Unified Lineage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_viewing_data_lineage.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_viewing_data_lineage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 473ecb3d54317659102ab5ce579295346fad5d4686e565c16d4990a7b487386c
description: Unified lineage gives you a complete view of how your data objects are connected. Use it to understand data journeys, dependencies, and the downstream impact of changes such as applying tags or updating objects
products:
  - Data 360
release: "264"
---
# Viewing Data Relationships with Unified Lineage

Unified lineage gives you a complete view of how your data objects are connected. Use it to understand data journeys, dependencies, and the downstream impact of changes such as applying tags or updating objects

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

Unified lineage is a visual relationship graph that shows how your data objects are connected. It provides visibility into how data moves across sources, transformations, and activations so you can trace dependencies, audit governance, and assess impact before making changes.

Unified lineage is automatically available in all customer orgs and no setup is required. When enabled, a background job collects lineage for all existing objects. Subsequent updates are captured incrementally as new objects are created or modified.

## Supported Object Types

Object-level lineage is available for:

- Data streams and their connection info
- Data lake objects and unstructured data lake objects
- Data transforms
- Data model objects and unstructured data model objects
- Calculated Insights
- Segments
- Activations
- Identity Resolutions
- Semantic Data Models
- Data Graphs
- Data Shares

Field-level lineage is available for a subset of these objects:

- Data Lake Objects
- Data Transforms
- Data Model Objects
- Calculated Insights
- Segments
- Activations
- Data Graphs
- Identity Resolutions
- Data Shares

- **[Data Lineage Best Practices](https://help.salesforce.com/s/articleView?id=data.c360_a_data_lineage_best_practices.htm&release=264.0.0&type=5)**  
    Applying these best practices helps maintain consistent data visibility and governance alignment across your organization.
- **[Use Unified Lineage](https://help.salesforce.com/s/articleView?id=data.c360_a_use_unified_lineage.htm&release=264.0.0&type=5)**  
    Explore and interact with the lineage graph to view how your data objects connect. Search for objects, trace upstream and downstream dependencies, and use side-panel details, field-level views, and tag overlays to understand your data flow and governance context.
- **[Unified Lineage Limitations](https://help.salesforce.com/s/articleView?id=data.c360_a_lineage_limitations.htm&release=264.0.0&type=5)**  
    Unified lineage has the following limitations.

#### See Also

- [_Salesforce Help_: Unified Lineage Limitations](https://help.salesforce.com/s/articleView?id=data.c360_a_lineage_limitations.htm&release=264.0.0&type=5 "Unified lineage has the following limitations.")