---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74707ca138cc42ba011fd92d04562149d9f305648c8dd78e3c2da6f445947231
title: Get Related Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_data_get.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_data_get.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bdf3f0bc1db948909fde1e4998f32a02e2c4f87ab8dc85e8eb233eab8c53aaf
description: Get records and their related records in a flow, and then process parent and child records in loops. In autolaunched flows, use Hierarchical Data Structure (Beta) in one Get Records element. Or use separate Get Records elements, and then process records in a loop in any flow type.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Get Related Records

Get records and their related records in a flow, and then process parent and child records in loops. In autolaunched flows, use Hierarchical Data Structure (Beta) in one Get Records element. Or use separate Get Records elements, and then process records in a loop in any flow type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

To work with a parent record and its related records, such as an account and its contacts, your flow needs both sets of records. Depending on your flow type, you get them in one Get Records element or in separate Get Records elements.

Get both the parent and related records before you loop, not inside the loop. A query inside a loop runs for each iteration, which can use up CPU time and exceed limits.

Common scenarios for using related records:

- Email contacts related to returned accounts.
- Update open opportunities for returned accounts.
- Build a customized email with merge fields that use fields from both the parent record and the child record.

The method that you use depends on your flow type.

  
| Topic | Flow Types | How It Works |
| --- | --- | --- |
| [Get Salesforce Records as Hierarchical Data from a Flow (Beta)](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_data_get_parent_and_child_records_with_hdm.htm&release=264.0.0&type=5 "Get records from an object and its related records as hierarchical data in a single Get Records element. Hierarchical Data Structure (Beta) in the Get Records element is available in autolaunched flows. Then use loops to process the automatic output.") | Autolaunched flows | One Get Records element returns parent records with their child records. Use one loop for a single parent record. Use nested loops for a collection of parent records. |
| [Get Related Salesforce Records from a Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_data_get_related_records_with_get_records.htm&release=264.0.0&type=5 "Get parent records and their related child records in separate Get Records elements. Then process the child records in a loop, and use a Collection Filter Criteria resource to reach parent fields. This method works in all flow types.") | All flow types | One Get Records element gets the parent records. A Transform element collects their IDs. A second Get Records element gets the child records. You loop over the child records. A Collection Filter Criteria resource gives you the parent fields. |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important

Don’t call an autolaunched flow that uses Hierarchical Data Structure (Beta) from a triggered flow. When a triggered flow runs for a batch of records, Salesforce creates one flow interview for each record. The query that gets the related records isn’t bulkified, so each interview runs its own query. The queries can quickly exceed governor limits.

- **[Get Salesforce Records as Hierarchical Data from a Flow (Beta)](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_data_get_parent_and_child_records_with_hdm.htm&release=264.0.0&type=5)**  
    Get records from an object and its related records as hierarchical data in a single Get Records element. Hierarchical Data Structure (Beta) in the Get Records element is available in autolaunched flows. Then use loops to process the automatic output.
- **[Get Related Salesforce Records from a Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_data_get_related_records_with_get_records.htm&release=264.0.0&type=5)**  
    Get parent records and their related child records in separate Get Records elements. Then process the child records in a loop, and use a Collection Filter Criteria resource to reach parent fields. This method works in all flow types.