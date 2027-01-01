---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5056ee760c0e65fc726f1cd5887bd61a48df4607c0561784113c40350f11b9d2
title: Update Business Manager Cartridges to a More Secure Format
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_update_business_manager_cartridges.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_update_business_manager_cartridges.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d388ac703c404a3fb4ec5b559869870d475a39369322be4cc90ccae24dff5ee2
description: Business Manager cartridges that use the deprecated pre-2.6 extension format no longer load. Update your cartridges to the current format to maintain functionality.
products:
  - Cross Cloud
release: "264"
---
# Update Business Manager Cartridges to a More Secure Format

Business Manager cartridges that use the deprecated pre-2.6 extension format no longer load. Update your cartridges to the current format to maintain functionality.

**Where:** This change applies to Business Manager on B2C Commerce on-demand sandboxes and development, staging, and production instances.

**How:** Each instance checks the cartridges assigned to its Business Manager site. If it detects a cartridge that uses the pre-2.6 extension format, a notice appears on the Code Deployment screen and an alert appears on the Admin dashboard.

![Code Deployment Screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/commerce/b2c_cartridges_warning.png)

![Admin Dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/commerce/b2c_cartridges_alert.png)