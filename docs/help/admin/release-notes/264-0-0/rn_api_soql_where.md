---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21fc325e06578a59fac178513911a1117800be9a742b399d631ed398ec95a237
title: Compare Values Between Fields in SOQL (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_api_soql_where.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_soql_where.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69816e00efeac3eb0e627a4400252365d38a5c4f7970945df8926f4696e8b60a
description: Perform arithmetic calculations directly in a SOQL WHERE clause with the FORMULA() function. Use this functionality to compare values between fields without adding a formula field or post-processing logic, and write more efficient and expressive queries.
products:
  - Cross Cloud
release: "264"
---
# Compare Values Between Fields in SOQL (Beta)

Perform arithmetic calculations directly in a SOQL `WHERE` clause with the `FORMULA()` function. Use this functionality to compare values between fields without adding a formula field or post-processing logic, and write more efficient and expressive queries.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Group, Professional, Enterprise, Performance, Unlimited, Developer, and Database.com editions. The beta is available in sandbox, Developer Edition, and scratch orgs in API version 68.0 and later. It isn't available in production orgs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Arithmetic formulas in a SOQL WHERE clause is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Beta Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

#### See Also

- [_SOQL and SOSL Reference_: FORMULA()](https://developer.salesforce.com/docs/atlas.en-us.264.0.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_formula.htm)