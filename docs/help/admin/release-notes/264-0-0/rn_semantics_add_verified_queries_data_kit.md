---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f4837053e91fe7fc7cd37a5adf88d8bc8b96ab9011f2eccfb279a4525b10431
title: Add Verified Queries to a Tableau Next Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_semantics_add_verified_queries_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_semantics_add_verified_queries_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3bbecd3b32c4b628fdae948fd97f5c17b5cec337ea94179df4bda0def16c043
description: Add verified questions to a data kit, and Tableau Next packages them with the semantic model that they belong to. Previously, you re-verified each question after every deployment.
products:
  - Cross Cloud
release: "264"
---
# Add Verified Queries to a Tableau Next Data Kit

Add verified questions to a data kit, and Tableau Next packages them with the semantic model that they belong to. Previously, you re-verified each question after every deployment.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** From Data Kit Contents, add verified queries. Tableau Next adds the related semantic model to the kit. Save the data kit, and deploy it to the target org. In the target org, open **Q&A Calibration**, select the semantic model, and confirm the status of each question.

A query stays **Verified** when the target org uses the same Tableau Agent version and the same model as the source org. The status changes to **Needs Validation** when the agent version differs or when the target org has more than one active agent version.

#### See Also

- [_Salesforce Help_: Add and Deploy Verified Queries with a Tableau Next Data Kit](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_verified_queries_data_kit.htm&language=en_US)