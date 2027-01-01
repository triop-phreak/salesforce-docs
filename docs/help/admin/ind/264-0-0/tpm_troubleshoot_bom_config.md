---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a8ead648d19bf6367d3c705a3dc9011f397674d783243ef6ed0abda283d87b6
title: Troubleshoot the Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_troubleshoot_bom_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_troubleshoot_bom_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7dbe5d1ccb9d0dd8f2a73565fd9f9af5e44cbb035a794101ce1583448da3b497
description: Check the possible causes and resolutions if the BOM component aggregation KPI wasn't detected when you updated the configuration.
products:
  - Consumer Goods
release: "264"
---
# Troubleshoot the Configuration

Check the possible causes and resolutions if the BOM component aggregation KPI wasn't detected when you updated the configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Unlimited, Einstein 1, and Agentforce 1 editions with Consumer Goods Cloud Trade Promotion Management</td></tr></tbody></table>

Use this table to find resolutions for common configuration symptoms.

  
| Symptom | Possible Cause | Resolution |
| --- | --- | --- |
| The `bomcomponentsrequired` property is missing or `false`. | The KPI set doesn't include a Read-type KPI with a BOM Scope of Component and an Object Scope of Account. | Add a Read KPI with an Object Scope of Account and a BOM Scope of Component, and then click **Update Configuration** again. See the Create a Read KPI with Account Scope task in [Configure BOM Component Aggregation KPIs for a Customer Business Plan](https://help.salesforce.com/s/articleView?id=ind.tpm_config_bom_kpi_cbp.htm&release=264.0.0&type=5 "Perform these tasks to bring BOM Component Aggregation KPIs into a Customer Business Plan."). |
| The `bomcomponentsrequired` property is `true`, but the BOM component aggregation KPI shows no values in the CBP. | The BOM component aggregation KPI is missing from the KPI set, or its BOM Component KPI Definition field doesn't reference the Read KPI. | Add a BOM component aggregation KPI with an Object Scope of Account and a BOM Scope of Product, and set its BOM Component KPI Definition to the Read KPI configured in [Configure BOM Component Aggregation KPIs for a Customer Business Plan](https://help.salesforce.com/s/articleView?id=ind.tpm_config_bom_kpi_cbp.htm&release=264.0.0&type=5 "Perform these tasks to bring BOM Component Aggregation KPIs into a Customer Business Plan."). |
| The `bomcomponentsrequired` property is `false` even though a Read KPI is in the KPI set. | The Read KPI doesn't have a BOM Scope of Component or an Object Scope of Account. | Edit the Read KPI, set Object Scope to Account and BOM Scope to Component, and then click **Update Configuration** again. |
| The `bomcomponentsrequired` property is `true`, but the CBP shows no aggregated values. | Promotion writebacks for BOM components aren't calculated yet. | To recalculate all contributing promotions, generate BOM component writebacks, and refresh the aggregated values, click **Save and Calculate** on the CBP. |
| The `bomcomponentsrequired` property is `true`, but the CBP shows no aggregated values. | BOM component relations that link components to standard products aren't maintained. | Verify that BOM headers have Product Parts records that link components to their standard products. |