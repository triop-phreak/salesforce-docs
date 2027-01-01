---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48d3bc6ca24d06a2ede1da4aa0383cd65cc2a6e4145ceb39c17cb0df6227d5e6
title: Keep Manual Shares When Transferring Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sharing_retain_manual.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sharing_retain_manual.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17fb72a3a5d5a0495610079eaedb204a8417979a6fe7fb25517b3c3f834f4871
description: Previously, when a record owner changed, Salesforce deleted the manual shares on the record, which can cause users to lose record access. You can now choose whether to retain these manual shares when the record is transferred to a new owner. You control this behavior by using an org-level setting on the Sharing Settings page, which is disabled by default to preserve the prior behavior.
products:
  - Cross Cloud
release: "264"
---
# Keep Manual Shares When Transferring Records

Previously, when a record owner changed, Salesforce deleted the manual shares on the record, which can cause users to lose record access. You can now choose whether to retain these manual shares when the record is transferred to a new owner. You control this behavior by using an org-level setting on the Sharing Settings page, which is disabled by default to preserve the prior behavior.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Professional, Enterprise, Performance, Unlimited, and Developer editions.

**How:** Go to Sharing Settings in Setup. Click **Edit**, turn on **Keep manual shares when transferring records**, and then click **Save**.

#### See Also

- [_IdeaExchange_: Keep Sharing During Change Owner](https://ideas.salesforce.com/s/idea/a0B8W00000Gdj26UAB/keep-sharing-during-change-owner)
- [_Salesforce Help_: Manual Sharing](https://help.salesforce.com/s/articleView?id=platform.granting_access_to_records.htm&language=en_US)
- [_Salesforce Help_: Transfer Records](https://help.salesforce.com/s/articleView?id=xcloud.data_about_transfer.htm&language=en_US)