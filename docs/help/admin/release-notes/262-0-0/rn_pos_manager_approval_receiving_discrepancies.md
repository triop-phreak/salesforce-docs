---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 878bdff928dbc2e8bb8e49b3b891a448e6a779705518104dc312b09c291b9409
title: Strengthen Inventory Accuracy and Compliance with Manager Approval for Receiving Discrepancies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_pos_manager_approval_receiving_discrepancies.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_manager_approval_receiving_discrepancies.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e58868f98fd486b4d813adb271a517faeef6eb72b2511a201ddbebcc2adea869
description: Improve inventory accuracy and accountability by requiring manager authentication and approval for all Advanced Shipping Notice (ASN) receiving discrepancies. Managers can review, approve, or audit quantity variances before finalization, with all actions logged in an event file for complete traceability. This controlled workflow reduces receiving errors, enhances loss prevention visibility, and strengthens compliance controls.
products:
  - Cross Cloud
release: "262"
---
# Strengthen Inventory Accuracy and Compliance with Manager Approval for Receiving Discrepancies

Improve inventory accuracy and accountability by requiring manager authentication and approval for all Advanced Shipping Notice (ASN) receiving discrepancies. Managers can review, approve, or audit quantity variances before finalization, with all actions logged in an event file for complete traceability. This controlled workflow reduces receiving errors, enhances loss prevention visibility, and strengthens compliance controls.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Store Management | Associates | Approval Policy Configuration**. Configure the ASN Discrepancy Approval policy.

![Create Associate Approval Policy dialog showing ASN Discrepancy Approval configuration in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_12.2_pos_asnapproval.png)

#### See Also

- [_Salesforce Help:_ Configure Advanced Shipping Notice (ASN) Receiving (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_asn_receiving.htm&language=en_US)
- [_Salesforce Help:_ Policy Features (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_approval_policy_features.htm&language=en_US)