---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 745d97a1e351ced1cb00555891ecfd9a31ae372710f961ce97d2096d9ba244b8
title: Improved Scalability in Business Rules Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_bre_guardrails.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bre_guardrails.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3b03edf2f4005ebc0e233790281aaf731595bf314cfafedb86e2bf38d77e98d
description: Experience improved scalability with improved limits on CSV-based decision tables.
products:
  - Cross Cloud
release: "262"
---
# Improved Scalability in Business Rules Engine

Experience improved scalability with improved limits on CSV-based decision tables.

**Where:** This change applies to Lightning Experience in Enterprise, Professional, Unlimited, and Developer editions where Business Rules Engine is enabled.

**Why:** These limits for advanced decision tables have been added or changed:

| Default Limit | Old Value | New Value |
| --- | --- | --- |
| The number of rows that an advanced CSV-based decision table can process per version | N/A | 100,000 |
| The number of versions for a decision table | N/A | 10 |
| Number of CSV-based decision tables in an org | N/A | 500 |

#### See Also

- [_Salesforce Help_: Business Rules Engine Default Limits](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine_default_limits.htm&language=en_US)