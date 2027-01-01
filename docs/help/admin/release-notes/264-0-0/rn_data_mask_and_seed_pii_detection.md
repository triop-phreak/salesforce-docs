---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ddc1b6e946e2756ca7d8be2833d3296d62b4b4cb78b829a03ce9758d413fa4f
title: Detect PII Proactively in Your Masking Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_data_mask_and_seed_pii_detection.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_data_mask_and_seed_pii_detection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6f7c3c6341e4897f277befc0d6fcd26304a277f4ed2ea15c65ed70c4441e62e
description: When configuring masking policies, Data Mask & Seed evaluates each object field's Sensitivity value—in addition to its Categories value—to proactively detect personally identifiable information (PII). Data Mask & Seed identifies object fields assigned a non-public Sensitivity level, such as Internal, Confidential, or Restricted, and automatically assigns the appropriate masking option for each field. The Sensitivity column in the Data Mask & Seed UI shows each field's assigned sensitivity value when you view or edit a policy object.
products:
  - Cross Cloud
release: "264"
---
# Detect PII Proactively in Your Masking Policies

When configuring masking policies, Data Mask & Seed evaluates each object field's Sensitivity value—in addition to its Categories value—to proactively detect personally identifiable information (PII). Data Mask & Seed identifies object fields assigned a non-public Sensitivity level, such as Internal, Confidential, or Restricted, and automatically assigns the appropriate masking option for each field. The Sensitivity column in the Data Mask & Seed UI shows each field's assigned sensitivity value when you view or edit a policy object.

**Where:** This change applies to Lightning Experience in Essentials, Starter Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions. Data Mask & Seed is available for customer production use, including Government Cloud, in all Salesforce regions. Salesforce automatically redirects users to their closest Salesforce region.

**When:** This Data Mask & Seed feature is generally available during October 2026.

**Who:** To access and work with Data Mask & Seed, assign users the following Permission Set License and Permission Set. Make sure to assign the Permission Set License before assigning the Permission Set:

- **Data Mask And Seed User** Permission Set License
- **Data Mask and Seed User** Permission Set

**How:** Data Mask & Seed is a native Salesforce app that requires no installation. In the App Launcher, search for and select **Data Mask & Seed**.

In a masking policy, Data Mask & Seed expedites policy creation by proactively identifying object fields assigned a non-public Sensitivity level, such as Internal, Confidential, or Restricted, as containing PII and automatically assigning these object fields with the appropriate masking (Mask With) option.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note

You can always assign your own choice of masking option for any policy object field.

Additionally, the Data Mask & Seed UI displays the Sensitivity column when viewing or editing a policy object. The column provides each object field's assigned sensitivity value.