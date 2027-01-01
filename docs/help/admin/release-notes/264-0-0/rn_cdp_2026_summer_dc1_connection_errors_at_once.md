---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9594b8958f056f8abd55aeacdf1d9206723fa97fc477ad1d916450ffe3890a33
title: View All Companion Connection Eligibility Errors at Once
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_summer_dc1_connection_errors_at_once.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_dc1_connection_errors_at_once.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a54f1553d3dd25e746d70bc40792893282ead24cb92afaf69390f1cdc4e32140
description: When a companion org connection fails eligibility checks, all unmet conditions are now displayed together in one place, instead of one at a time. This lets you fix all issues before retrying.
products:
  - Cross Cloud
release: "264"
---
# View All Companion Connection Eligibility Errors at Once

When a companion org connection fails eligibility checks, all unmet conditions are now displayed together in one place, instead of one at a time. This lets you fix all issues before retrying.

**Where:** This change applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available starting in September 2026.

**Why:** Previously, eligibility conditions were validated one at a time. You'd fix an issue, retry, and only then discover the next blocking condition. This often required several retry cycles before a connection succeeded. Now, all unmet conditions are checked together and shown together in the same view, so you can address everything up front.

#### See Also

- [_Salesforce Help_: Convert a Data Cloud Home Org to a Data Cloud One Companion Org](https://help.salesforce.com/s/articleView?id=data.c360_a_prepare_home_org_for_dcone.htm&language=en_US)