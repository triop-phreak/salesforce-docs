---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b4d1a7d6f8eee1fe1e8db8e535a65f8429e21992781db11d267aca0c66a0ffc
title: Increase Flexibility with Relaxed Locking Rules for Inventory Import
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_8_locking_rules_inventory_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_8_locking_rules_inventory_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e3f8c869f1844549697ebee22d751767b085b89a1c3a67716991155cb1f97cc
description: Previously, inventory imports locked inventory globally for the duration of the import. Now, only the inventory list that’s currently being imported gets locked. The attempt to lock the inventory import has a timeout of ten seconds. After ten seconds, the import attempt is aborted if a different process locks the inventory list. This change enhances system flexibility and efficiency by minimizing locking contention when updating inventory imports and Data API concurrently.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Increase Flexibility with Relaxed Locking Rules for Inventory Import

Previously, inventory imports locked inventory globally for the duration of the import. Now, only the inventory list that’s currently being imported gets locked. The attempt to lock the inventory import has a timeout of ten seconds. After ten seconds, the import attempt is aborted if a different process locks the inventory list. This change enhances system flexibility and efficiency by minimizing locking contention when updating inventory imports and Data API concurrently.

**Where:** This change applies to B2C Commerce.

**When:** These features are available in stages from July 22, 2025, through August 31, 2025.

#### See Also

- [Import/Export Error Handling in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_import_export_error_handling.htm&language=en_US)