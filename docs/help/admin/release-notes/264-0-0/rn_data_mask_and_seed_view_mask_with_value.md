---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a49c090087f5a4096eb337198472938568651e853315c9f4da0d41f0dbde8f32
title: View the Actual Mask With Field Value in Masking Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_data_mask_and_seed_view_mask_with_value.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_data_mask_and_seed_view_mask_with_value.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30afdfba595d6f0f4a32b891b0c4fe7eecfec3aed7a52db7ee5f2b1fc9beffe5
description: When you view or edit a masking policy, Data Mask & Seed shows the actual configured value in the Mask With field for the Date, Date Range, Number Range, Currency, Percent, Geolocation Range, Pattern, and Custom Library Mask With options. Previously, the Mask With field displayed only the selected option name.
products:
  - Cross Cloud
release: "264"
---
# View the Actual Mask With Field Value in Masking Policies

When you view or edit a masking policy, Data Mask & Seed shows the actual configured value in the **Mask With** field for the **Date**, **Date Range**, **Number Range**, **Currency**, **Percent**, **Geolocation Range**, **Pattern**, and **Custom Library** Mask With options. Previously, the **Mask With** field displayed only the selected option name.

**Where:** This change applies to Lightning Experience in Essentials, Starter Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions. Data Mask & Seed is available for customer production use, including Government Cloud, in all Salesforce regions. Salesforce automatically redirects users to their closest Salesforce region.

**When:** This Data Mask & Seed feature is generally available during November 2026.

**Who:** To access and work with Data Mask & Seed, assign users the following Permission Set License and Permission Set. Make sure to assign the Permission Set License before assigning the Permission Set:

- **Data Mask And Seed User** Permission Set License
- **Data Mask and Seed User** Permission Set

**How:** Data Mask & Seed is a native Salesforce app that requires no installation. In the App Launcher, search for and select **Data Mask & Seed**.

Here are **Mask With** field examples showing their actual configured Mask With option values:

- For the **Pattern** option, the **Mask With** field shows FX-%4d-%4d-%4d, the character pattern you defined.
- For the **Custom Library** option, the **Mask With** field shows Highest Mountain Peaks, the specific custom library you selected.