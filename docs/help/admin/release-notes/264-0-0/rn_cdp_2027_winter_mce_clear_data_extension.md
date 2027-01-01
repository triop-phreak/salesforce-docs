---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b548b8a551e22b1f69f0241b96819376a9481fa29f96ba504a129561eed2d19
title: Control Data Extension Clearing for Marketing Cloud Engagement Activation Targets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2027_winter_mce_clear_data_extension.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_mce_clear_data_extension.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28d40b98007b4d0bf5b0680ef8cc3977261e063830f883b2e663386ef7865bf4
description: Set whether Data 360 empties the target data extension when an activation runs with zero records. Use the new Clear Data Extension checkbox on the New Activation Target window to manage this behavior yourself, without filing a support ticket. This self-service control gives you faster iteration when you fine-tune Marketing Cloud Engagement activations.
products:
  - Cross Cloud
release: "264"
---
# Control Data Extension Clearing for Marketing Cloud Engagement Activation Targets

Set whether Data 360 empties the target data extension when an activation runs with zero records. Use the new Clear Data Extension checkbox on the New Activation Target window to manage this behavior yourself, without filing a support ticket. This self-service control gives you faster iteration when you fine-tune Marketing Cloud Engagement activations.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available starting in November 2026.

**Why:** For example, an airline wants to send a message to all passengers that had a flight delay yesterday. Yesterday, there were 1,000 individuals in a segment that had a flight delay, so the airline sent a coupon to all 1,000 customers. The next day, the segment runs again and there are zero individuals delayed. With the Clear Data Extension checkbox selected, the data extension is cleared out to reflect the zero count. If it isn’t selected, the data extension won’t be updated, and the airline accidentally sends an email to the 1,000 individuals from the previous day.

**How:** When you create a Marketing Cloud Engagement activation target, select **Clear data when the activation record count is zero** under **Clear Data Extension**. When selected, Data 360 empties the target data extension whenever an activation publishes zero records. Leave this option unselected to retain the existing records.

#### See Also

- [_Salesforce Help_: Create a Marketing Cloud Engagement Activation Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_marketing_cloud_activation_target.htm&type=5&language=en_US)