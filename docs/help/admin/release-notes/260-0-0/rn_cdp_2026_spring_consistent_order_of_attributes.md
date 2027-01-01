---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63bc7b9d88eb9a8ffef4e6927768e777366f26eee791c14eaef96c6120cd6e88
title: Activate Segments with Consistent Order of Attributes or Columns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_cdp_2026_spring_consistent_order_of_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_consistent_order_of_attributes.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f8a0218dce554776c5fb2d843a7e7020a8499b90243b1d3dbdb3a78711a535d
description: If an activation is run multiple times, the order of attributes or columns in the activated file is now consistent, when activating to file storage targets like Amazon S3, SFTP, GCS, or Azure. Consistent order of attributes or columns helps in easy consumption of the activation output by a downstream system.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Activate Segments with Consistent Order of Attributes or Columns

If an activation is run multiple times, the order of attributes or columns in the activated file is now consistent, when activating to file storage targets like Amazon S3, SFTP, GCS, or Azure. Consistent order of attributes or columns helps in easy consumption of the activation output by a downstream system.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note For activations created prior to January 2026, you must edit and save your activation to ensure its future runs have consistent order of attributes or columns.

**Where:** This change applies to Data 360 in the Developer, Enterprise, Performance, and Unlimited editions.

**When:** This change is available starting in January 2026.

#### See Also

- [_Salesforce Help_: Create an Activation for File Storage Target](https://help.salesforce.com/s/articleView?id=data.c360_a_add_activation_target.htm&language=en_US)