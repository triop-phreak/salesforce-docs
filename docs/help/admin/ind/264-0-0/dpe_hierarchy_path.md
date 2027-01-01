---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6b1428e1734b8ee49a3202eb322589711d9c77aa8d213599ebf8050ddc4b794
title: Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_hierarchy_path.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_hierarchy_path.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37e938bb6c278474b590146a37aad19801b232076bcb6fd12c005b8dcf4159f8
description: Find out the hierarchy path of a field. Hierarchy Start Position identifies the record, and Parent Field identifies its parent. You can even include the field itself within the hierarchy path.
products:
  - Cross Cloud
release: "264"
---
# Hierarchies

Find out the hierarchy path of a field. Hierarchy Start Position identifies the record, and Parent Field identifies its parent. You can even include the field itself within the hierarchy path.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

A hierarchy node writes each record's parent chain into a text field. The **Hierarchy Field** alias is the name of the text field. Hierarchy Start Position identifies the record, and Parent Field identifies its parent. The Hierarchy path lists **Hierarchy Start Position** values from the record up through each parent. With **Include hierarchy start position field** selected, each path starts with the record's own Hierarchy Start Position value.

The result of a hierarchy node includes all the fields from the source node and the text field containing the hierarchy path. Use the hierarchy path that’s stored in this field to transform data in subsequent nodes.

![Hierarchy node with Source Node set to User, Hierarchy Start Position set to Id, Parent Field set to ManagerId, Include hierarchy start position field selected, and Hierarchy Field set to UserHierarchyPath.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/data_processing_engine_hierarchy.png)

![Employee Manager Chain](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_example.png)

Employee Manager Chain

This example finds each employee's manager chain from the User source node. **Hierarchy Start Position** is Id which is the employee's own identifier, **Parent Field** is ManagerId that stores the Id of the employee's manager, **Include hierarchy start position field** is selected, and the **Hierarchy Field** alias is UserHierarchyPath, which is the text field that stores the hierarchy path.

Roberto Alvarez's Id is 1. His ManagerId is 3, which is Lance Park's Id. Lance's ManagerId is 4, Erin Donaghue's Id. Erin's ManagerId is 5, Ada Balewa's Id. Ada has no manager. Because Include hierarchy start position field is selected, Roberto's UserHierarchyPath starts with his own Id: 1 / 3 / 4 / 5.

    
| Employee Name | Id (Hierarchy Start Position) | Manager Name | ManagerId (Parent Field) | UserHierarchyPath |
| --- | --- | --- | --- | --- |
| Roberto Alvarez | 1 | Lance Park | 3 | 1 / 3 / 4 / 5 |
| Gabriela Livingston | 2 | Erin Donaghue | 4 | 2 / 4 / 5 |
| Lance Park | 3 | Erin Donaghue | 4 | 3 / 4 / 5 |
| Erin Donaghue | 4 | Ada Balewa | 5 | 4 / 5 |
| Ada Balewa | 5 | \- | \- | 5 |

Gabriela Livingston's path is 2 / 4 / 5. Her ManagerId is 4, Erin Donaghue, and Erin's manager is Ada Balewa. Lance Park's path is 3 / 4 / 5. Erin Donaghue's path is 4 / 5. Ada Balewa's path is 5, her own Id, because she has no manager.

To total a value up the same parent chain, use [hierarchical aggregation](https://help.salesforce.com/s/articleView?id=ind.dpe_hierarchical_aggregation.htm&language=en_US).

- **[Aggregate Data Across Multilevel Hierarchies in Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_hierarchical_aggregation.htm&release=264.0.0&type=5)**  
    Perform multilevel rollups of measures for parent-child relationships. Aggregate values from leaf nodes upward through all levels of a hierarchy, such as Child Accounts to Accounts. Hierarchical aggregation is available only for CRMA and on-demand runtime definitions.