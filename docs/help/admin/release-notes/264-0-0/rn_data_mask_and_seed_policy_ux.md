---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2813f9c9312a50fb230ed87c8673e6a8973b6360579239857348ee55a1c07f7c
title: View Object Field API Names Directly in Masking Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_data_mask_and_seed_policy_ux.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_data_mask_and_seed_policy_ux.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64eb4298126be240747d2b61215ff498866e1c6b12b93398951a771861eeead1
description: When you view or edit a masking policy, Data Mask & Seed displays each object field's unique API name instead of its label. An associated tooltip shows both the field's API name and label for easy reference.
products:
  - Cross Cloud
release: "264"
---
# View Object Field API Names Directly in Masking Policies

When you view or edit a masking policy, Data Mask & Seed displays each object field's unique API name instead of its label. An associated tooltip shows both the field's API name and label for easy reference.

**Where:** This change applies to Lightning Experience in Essentials, Starter Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions. Data Mask & Seed is available for customer production use, including Government Cloud, in all Salesforce regions. Salesforce automatically redirects users to their closest Salesforce region.

**When:** This Data Mask & Seed feature is generally available during October 2026.

**Who:** To access and work with Data Mask & Seed, assign users the following Permission Set License and Permission Set. Make sure to assign the Permission Set License before assigning the Permission Set:

- **Data Mask And Seed User** Permission Set License
- **Data Mask and Seed User** Permission Set

**How:** Data Mask & Seed is a native Salesforce app that requires no installation. In the App Launcher, search for and select **Data Mask & Seed**.

Data Mask & Seed improved the user experience when creating and editing masking policies by incorporating the following UI update:

- **Display object field's API name.** Data Mask & Seed displays each object field's unique API name instead of displaying its label, which is not necessarily a unique value. An associated tooltip shows both the field's API name and label.