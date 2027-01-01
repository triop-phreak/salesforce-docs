---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31cb4d2f6142c2e57758672d9ee954928810e2ba00b764849be0431643bd1aa3
title: Verify Agent Answers Against the Exact Source Passage with Granular Citations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2027_winter_verify_agent_answers_against_the_exact_source_passage_with_granular_citations.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_verify_agent_answers_against_the_exact_source_passage_with_granular_citations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cac6a11968ee0a0ed70609f6daf5ac22aa0b3d8730f343c81a3b13ba7052c82e
description: Link agent citations to the exact passage that grounded a response. When you turn on Granular Citations, citations from retrievers, Search, and Data Explorer open Content Viewer, scroll to the relevant passage, and highlight it. Users can quickly check that a response is grounded in the right data, even in very large documents.
products:
  - Cross Cloud
release: "264"
---
# Verify Agent Answers Against the Exact Source Passage with Granular Citations

Link agent citations to the exact passage that grounded a response. When you turn on Granular Citations, citations from retrievers, Search, and Data Explorer open Content Viewer, scroll to the relevant passage, and highlight it. Users can quickly check that a response is grounded in the right data, even in very large documents.

**Where:** This change applies to Data 360 in all supported editions. Granular Citations works with citations from retrievers in Agentforce and Search, and with Data Explorer.

**When:** Granular Citations is generally available starting in December 2026.

**Why:** Admins can confirm that an agent grounds its answers in the right content. This confirmation builds trust in agent responses, especially in regulated or high-stakes work.

**How:** In Setup, turn on **Granular Citations** in **Feature Manager**. When Granular Citations is on, Data 360 prepares your content on demand so citations point to the exact passage. For the best results, harmonize your content when you create the unstructured data lake object (UDLO), build the search index on the harmonized object, and turn on citations in the retriever. When Granular Citations is off, citations link to the whole document, as before.

#### See Also

- [_Salesforce Help_: Enable and Verify Citations and Highlighting](https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_use_and_verify_citations_and_highlighting.htm&language=en_US)
- [_Salesforce Help_: Granular Citations and Highlighting](https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_citations_and_highlighting.htm&language=en_US)
- [_Salesforce Help_: Content and Knowledge Harmonization](https://help.salesforce.com/s/articleView?id=data.c360_a_harmonize_content_for_consistent_viewing.htm&type=5&language=en_US)