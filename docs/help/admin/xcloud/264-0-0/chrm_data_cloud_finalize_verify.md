---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7155d5f8fae74015431eae6a3cec56edde38a16a1cc743bba6b8040bff54f4db
title: Finalize and Verify the Migration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_data_cloud_finalize_verify.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_finalize_verify.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d65c53e12b53a796a6cc82b2626b213e208f0a8e0a397fa4382590402eed0c5
description: Confirm that the migrated Data Processing Engine (DPE) definition maps to Data Cloud objects, verify the Data Cloud execution badge, and activate the definition to finalize the migration.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Finalize and Verify the Migration

Confirm that the migrated Data Processing Engine (DPE) definition maps to Data Cloud objects, verify the Data Cloud execution badge, and activate the definition to finalize the migration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Import the structural overrides. See [Import the Structural Overrides](https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_import_structural_overrides.htm&release=264.0.0&type=5 "Upload the modified JSON file to the new engine container. The ingestion process parses the configuration and structures the Data Processing Engine (DPE) nodes automatically.").

1. After the upload completes, navigate back to the primary Data Processing Engine definition index screen.
2. Open your newly imported Data Cloud DPE definition from the list view.
3. Observe the canvas workspace layout. All data sources, node transforms, joins, formula fields, and target writeback pathways from the original CRMA model are now mapped to Data Cloud objects.
4. Verify that the top execution badge displays **Data Cloud** along with its default parameters (Default Data Lake Object).
5. Click **Activate** in the upper-right corner of the workspace to finalize the migration.
    
    The engine is now active and ready to be orchestrated or run directly on Data Cloud.