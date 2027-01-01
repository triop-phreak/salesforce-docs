---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f93f37fe9647b0a0b58b9064256de11454d07c6762d0079238110d9104304e5
title: Identification Rules in CMDB
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmdb_iden_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_iden_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3c55ee6dacb53d465ae340bdee1613daca68e870f97368b876ae540af23ad03
description: Maintain clean and reliable asset records in Configuration Management Database (CMDB) by using identification rules. Determine how the system identifies configuration items (CIs) when new data is added, either manually or through discovery. By matching key attributes like serial number or MAC address, identification rules prevent duplicates, reduce confusion, and ensure the right CI record gets updated.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Identification Rules in CMDB

Maintain clean and reliable asset records in Configuration Management Database (CMDB) by using identification rules. Determine how the system identifies configuration items (CIs) when new data is added, either manually or through discovery. By matching key attributes like serial number or MAC address, identification rules prevent duplicates, reduce confusion, and ensure the right CI record gets updated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have CMDB and Service Graph enabled.</td></tr></tbody></table>

Identification rules define how CMDB recognizes a configuration item based on specific attributes. When new asset data is added to CMDB, these rules help match it to an existing CI or create a new CI when no match exists. Admins configure these rules at the CI type level, selecting one or more attributes that uniquely identify a CI of that type.

![Identification rules in configuration item type record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/it_service/images/it_srvcs_cmdb_iden_rule.png)

Identification rules are essential for environments where data is collected from multiple sources. If identification rules are not defined, CMDB could create duplicate records or update the wrong asset, leading to broken relationships and inaccurate reporting.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example Identify Workstations by Serial Number and MAC Address

An organization uses discovery to scan workstations across multiple offices. Each scan collects data such as serial number, MAC address, hostname, and operating system. To avoid creating duplicate CIs every time a scan runs, the admin sets up an identification rule for the workstation CI type.

The rule specifies serial number and MAC address as the identifying attributes. When discovery sends data, CMDB uses this rule to compare new records with existing ones. If a match is found, the existing CI is updated. If no match is found, a new CI is created. This process ensures each workstation appears once in the system, with the latest information.

How Identification Rules Affect CI Import

Identification rules makes sure that Configuration Item (CI) imports update the correct records and prevent duplicate CIs by controlling how CMDB matches imported data to existing CIs.

When you import CIs, CMDB applies identification rules to determine whether to update an existing CI or create a new CI. If the imported data matches an existing CI based on the active identification rules, CMDB updates the existing record. If no match is found, CMDB creates a new configuration item.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example An administrator imports a CSV file that includes asset ID and configuration item type. If the imported asset ID matches an existing configuration item based on the active identification rules, CMDB updates that CI. If the asset ID does not match any existing CI, CMDB creates a new CI. If the imported file does not include attributes used in identification rules, CMDB cannot match records and creates new CIs.

- **[Edit an Identification Rule](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_iden_rule_create.htm&release=264.0.0&type=5)**  
    Use identification rules to define how configuration items (CIs) are uniquely identified during discovery or import. Accurate matching helps prevent duplicate records and improves CMDB data quality.