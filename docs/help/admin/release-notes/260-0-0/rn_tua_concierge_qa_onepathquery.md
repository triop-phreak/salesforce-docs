---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9ac1e1f5c732e2eb46ca1fb7a49bd037c71fa0af60050333b56c89d2dfbb2d3
title: "Concierge: Analytics Q&A Enhanced to Use Single Path for Questions"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_tua_concierge_qa_onepathquery.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_concierge_qa_onepathquery.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 458b0d42cb67f6d5179ce2d602033d45404b9c4c53fd72989f358f6d2ce3e44a
description: When you ask a question using Concierge anywhere in Tableau Next, the analytics agent will now route all questions through the semantic query path to provide a single, consistent decision engine. This change enables higher accuracy and reliability for all Concierge responses.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Concierge: Analytics Q&A Enhanced to Use Single Path for Questions

When you ask a question using Concierge anywhere in Tableau Next, the analytics agent will now route all questions through the semantic query path to provide a single, consistent decision engine. This change enables higher accuracy and reliability for all Concierge responses.

The semantic query path interacts with the underlying semantic model dynamically, allowing for custom breakdowns, entity comparisons, and deeper exploration. Concierge generates and runs a semantic query against the underlying semantic model. It synthesizes the query output data to create a textual answer and creates a visualization based on the semantic query.

**Why:** Using a single, semantic query path improves how the analytics agent handles questions in Concierge:

- Improves accuracy and consistency through a single, consistent decision engine.
- Boosts reliability with predictable behavior across all question types.
- Reduces latency for faster responses.

**Where**: This change applies to Lightning Experience with Data Cloud. Tableau Next is available in Enterprise, Performance, and Unlimited editions.

**How**: To get started with the Analytics and Visualization Agentforce template, contact your Salesforce representative.