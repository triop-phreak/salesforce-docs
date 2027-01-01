---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b331ef1cd62af0245cec0d460dfd45e6d0d4f38007d415395f34fe7ef38e142
title: Query Data Graphs Fields and Subgraphs with Projections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_data_graph_projections.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_data_graph_projections.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a52629f81402b73d58d6ddc44eb695b41234108d55d4037bc35c7c49944dfcfb
description: Use Data Graph projections to retrieve the specific fields and data model objects (DMOs) you need from your Data Graphs. Projections reduce data transfer sizes and enable you to tailor Data Graph responses for specific use cases like LLM grounding, agent workflows, and downstream applications.
products:
  - Cross Cloud
release: "262"
---
# Query Data Graphs Fields and Subgraphs with Projections

Use Data Graph projections to retrieve the specific fields and data model objects (DMOs) you need from your Data Graphs. Projections reduce data transfer sizes and enable you to tailor Data Graph responses for specific use cases like LLM grounding, agent workflows, and downstream applications.

**Where:** This change applies to Data 360 in Developer, Enterprise, Performance, and Unlimited editions.

**When:** This change is available in July 2026.

**Why:** With projections, you can select specific fields across the graph hierarchy, filter records within DMOs using comparison operators, and alias fields to match downstream system requirements. This optimization is valuable for reducing LLM context sizes and improving API performance.

**How:** Add the `projectionFields` and `projectionFilters` query parameters to your Data Graph lookup API requests. Specify fully qualified field paths using dot notation from the root DMO, and use comparison operators (=, >=, <=, >, <) to filter records. For example: `projectionFields=[UnifiedIndividual.ID,UnifiedIndividual.FirstName,UnifiedIndividual.Case.CaseNumber]&projectionFilters=[Case.CreatedDate>='2024-01-01']`. You can also alias fields for downstream integration using the `=` syntax: `UnifiedIndividual.ID=customer_id`.

#### See Also

- [_Salesforce Developer_: Get Data Graph Data with Lookup Keys](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-v1-data-graphs-lookup.html)