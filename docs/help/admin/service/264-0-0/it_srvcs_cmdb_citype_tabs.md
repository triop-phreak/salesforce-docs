---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b84dc3f5c76288859df44a4e6dc35db9bf933fbb334f4d154e38fb76c9c953b
title: Configuration Item Type Record and Tabs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmdb_citype_tabs.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_citype_tabs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f73916b77a4c091eb14bca03548b4e2eb6568dfb8bcd091d75b3d00052302cb3
description: Each configuration item (CI) type record defines how related CIs behave in Configuration Management Database (CMDB). The record acts as a template and includes all required fields, rules, and supported relationships for the CI type. You can use the record to verify the structure, hierarchy, and logic that apply to CIs of this type.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Configuration Item Type Record and Tabs

Each configuration item (CI) type record defines how related CIs behave in Configuration Management Database (CMDB). The record acts as a template and includes all required fields, rules, and supported relationships for the CI type. You can use the record to verify the structure, hierarchy, and logic that apply to CIs of this type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have CMDB and Service Graph enabled.</td></tr></tbody></table>

The CI type record includes tabs that help you define structure, enforce rules, and track associated configuration items.

![Configuration item type record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/it_service/images/it_srvcs_cmdb_citype_details.png)

The tabs in a CI type record help you manage how CIs are defined, categorized, and matched during discovery and import.

 
| Tab Name | Description |
| --- | --- |
| Details | Displays the name, description, parent CI type, and whether the type is marked as a component. The tab also shows metadata like created date and hierarchy. This tab helps you understand the role of the CI type and how it fits in the type hierarchy. |
| Attributes | Lists all attributes defined or inherited by the CI type. The attributes represent the data fields available in CI records. You can view attributes like application name or server IP address and use the **Manage Attributes** button to modify them. For more information, see [Configuration Item Attributes and Attribute Sets in CMDB](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_ci_attribute.htm&release=264.0.0&type=5 "Configuration item (CI) attributes define which details are tracked for each asset in your CMDB, such as the technical properties, ownership, and location. You can group related attributes into attribute sets to maintain consistency across similar CI types and streamline data entry."). |
| Rules | Shows identification rules that help match incoming asset data with existing CIs. Identification rules prevent duplicates by using key attributes like serial number or MAC address. For more information, see [Identification Rules in CMDB](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_iden_rules.htm&release=264.0.0&type=5 "Maintain clean and reliable asset records in Configuration Management Database (CMDB) by using identification rules. Determine how the system identifies configuration items (CIs) when new data is added, either manually or through discovery. By matching key attributes like serial number or MAC address, identification rules prevent duplicates, reduce confusion, and ensure the right CI record gets updated."). |
| Configuration Items | Lists all configuration items created using this CI type. You can use this tab to assess usage and navigate to individual CIs for further review. For more information, see[Configuration Items in CMDB](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_ci_overview.htm&release=264.0.0&type=5 "Configuration items (CIs) represent the individual assets in your IT environment. Each CI stores key details about a specific hardware or software component, helping your teams track, manage, and understand the infrastructure that supports your business. CIs provide the foundation for service management, impact analysis, and discovery."). |