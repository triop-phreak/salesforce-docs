---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11c686dfa6c9d2ebccfb2b18572680a9677d7bf308f6af053720a11ec54bace0
title: Customize Batch Sizes to Optimize Privacy Policy Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_security_privacy_center_batch_sizes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_privacy_center_batch_sizes.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1274de999b5b071fec4022fdde36587211fb213fb91e90027ed161f386fab1a7
description: Improve privacy policy job performance by manually specifying the number of records processed in each batch. By adjusting the batch size, you can help your jobs stay within governor limits and find the ideal balance between stability and speed.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Customize Batch Sizes to Optimize Privacy Policy Jobs

Improve privacy policy job performance by manually specifying the number of records processed in each batch. By adjusting the batch size, you can help your jobs stay within governor limits and find the ideal balance between stability and speed.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**How:** In Privacy Center, on the Privacy Policies tab, create or edit a policy. On the Add an Object or Edit Policy Details page, select **Set batch size manually**, and then enter a number from 1 through 2,000.

#### See Also

- [_Salesforce Help_: Manage Batch Sizes for Privacy Policy Jobs](https://help.salesforce.com/s/articleView?id=xcloud.privacy_policy_batch_sizes.htm&type=5&language=en_US)