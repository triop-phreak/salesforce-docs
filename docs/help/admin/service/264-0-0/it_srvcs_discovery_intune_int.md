---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b022f54517503eb64b59070c7c83f0c66705280f6301d01de0fa7c33c6497d3b
title: Discover Devices from Microsoft Intune
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_discovery_intune_int.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_intune_int.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 835973716fabd46ae39451eb0035fb7f8bcb92af434ab72bda3ef8d2b701a468
description: Discover devices managed in Microsoft Intune and synchronize key inventory data into CMDB. Keep Windows and mobile configuration items accurate and current by aligning CMDB records with Intune device data. Use Intune discovery to support reliable asset tracking and downstream IT service workflows that depend on trusted device information.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Discover Devices from Microsoft Intune

Discover devices managed in Microsoft Intune and synchronize key inventory data into CMDB. Keep Windows and mobile configuration items accurate and current by aligning CMDB records with Intune device data. Use Intune discovery to support reliable asset tracking and downstream IT service workflows that depend on trusted device information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have Discovery enabled.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_important.png)

Important CMDB integrations are powered by MuleSoft flow connectors and consume automation credits. To keep this usage unmetered, assign the required permission set before you create a discovery target. For more information, see [Create a Discovery Target for Microsoft Intune](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_create_intune_trgt.htm&release=264.0.0&type=5 "Create a Microsoft Intune discovery target to bring managed device data into CMDB and keep endpoint configuration items (CIs) accurate and up to date. Map Intune device attributes, validate the integration connection, and run discovery using Salesforce Flow. Populate CMDB with managed computer and mobile device data, and support IT operations that rely on accurate CI data.").

The Microsoft Intune integration lets you discover devices that are managed through Intune and synchronize key inventory details into CMDB. Discovery uses Intune as a trusted data source to create or update configuration items, helping you maintain a reliable view of managed endpoints across your organization. The integration supports both computer and mobile devices and keeps CMDB records aligned with changes made in Intune.

**How Intune Discovery Works**

Microsoft Intune discovery uses Salesforce Flow to synchronize device data from Intune into CMDB in a secure and controlled way.

When you configure an Intune discovery target, Salesforce uses an auto-launched flow to connect to Microsoft Intune through a registered integration connection. The flow authenticates using OAuth credentials and prepares the data exchange between Intune and CMDB.

![Intune option while creating a target](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/it_service/images/it_srvcs_discovery_intune_trgt.png)

Before discovery runs, you define how Intune device attributes map to configuration item fields in CMDB. Field mapping controls how incoming data such as device identifiers, operating system details, ownership, and status populate configuration items. The mapping ensures that Intune data aligns with your CMDB data model and supports consistent identification and updates.

During each run, the flow retrieves device records from Intune and processes them based on the configured field mappings and identification rules. If a device matches an existing configuration item, CMDB updates the record. If no match is found, CMDB creates a new configuration item. The approach keeps device data current while preventing duplicate records.

Since the Intune discovery runs through Salesforce Flow, you can monitor execution status, review failures, and manage integration behavior using standard Salesforce tools. The flow-based approach gives you visibility and control while keeping device discovery aligned with your CMDB configuration.

- **[Create a Discovery Target for Microsoft Intune](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_create_intune_trgt.htm&release=264.0.0&type=5)**  
    Create a Microsoft Intune discovery target to bring managed device data into CMDB and keep endpoint configuration items (CIs) accurate and up to date. Map Intune device attributes, validate the integration connection, and run discovery using Salesforce Flow. Populate CMDB with managed computer and mobile device data, and support IT operations that rely on accurate CI data.
- **[Considerations for Mapping Intune Fields to CMDB](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_intune_field_mapping.htm&release=264.0.0&type=5)**  
    Review these considerations before you map Intune device attributes to CMDB fields. Learn which mappings you can't change, how certain values are formatted, and how to capture more Intune data. These considerations help you avoid data issues and get accurate device data on the first scan.