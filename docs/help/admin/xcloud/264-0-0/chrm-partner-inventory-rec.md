---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 009205e2d75e1846fe96155eb1e992a733baa70c91df5612cc609588a35d9d1c
title: Reconcile Partner Unsold Inventory and Partner Reported Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm-partner-inventory-rec.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm-partner-inventory-rec.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccd22e345dad7b67ab2b133b1077a14c6f85ba4234649eaa930ba826d6fdc030
description: Track, process, and reconcile partner-reported inventory to ensure accurate inventory visibility. Use Partner Staged Data to capture inventory, and run data processing engine (DPE) definitions to generate and update reconciliation records based on reported and unsold inventory.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Reconcile Partner Unsold Inventory and Partner Reported Inventory

Track, process, and reconcile partner-reported inventory to ensure accurate inventory visibility. Use Partner Staged Data to capture inventory, and run data processing engine (DPE) definitions to generate and update reconciliation records based on reported and unsold inventory.

- **[Capture Partner Reported Inventory](https://help.salesforce.com/s/articleView?id=xcloud.chrm-capture-partner-reported-inventory.htm&release=264.0.0&type=5)**  
    Capture inventory reported by partners using Partner Staged Data records. Partners can create these records through the Experience Cloud site, while a Channel Inventory Manager can create them directly in the core system. This allows for efficient tracking and management of partner inventory.
- **[Create Partner Inventory Reconciliations Based on Partner Reported Inventory Data](https://help.salesforce.com/s/articleView?id=xcloud.chrm-create-partner-inventory-rec.htm&release=264.0.0&type=5)**  
    The Create Partner Inventory Reconciliations data processing engine (DPE) definition creates partner inventory reconciliation and partner inventory item reconciliation records based on valid partner reported inventory in partner staged data records. After you capture partner reported inventory data in the partner staged data object, run this DPE definition to create the reconciliation records.
- **[Upsert Partner Inventory Reconciliation Based on Partner Unsold Inventory Data](https://help.salesforce.com/s/articleView?id=xcloud.chrm-upsert-partner-inventory-rec.htm&release=264.0.0&type=5)**  
    The Upsert Partner Inventory Reconciliations Based on Unsold Inventory data processing engine (DPE) definition matches partner unsold inventories with partner inventory reconciliations. It creates and updates partner inventory reconciliations, partner inventory item reconciliations, and partner inventory item reconciliation traceabilities based on unsold inventory details in partner unsold inventory and partner unsold inventory ledgers. For valid partner staged data records used in the process, the status is updated to Processed.