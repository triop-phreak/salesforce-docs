---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bee360cdd453d9d5c953fca809b0cc516bf2e3b60f1bd5a897db30fc3fb61d24
title: Preview and Validate Citations in Retriever Playground
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_retriever_playground_citations.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_retriever_playground_citations.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 494ed42bf8a7584ab893d4399179ca15ccc917dfa45b03ad50b018dee7213258
description: Test retriever citations in the Data 360 retriever playground to ensure accurate retrieval augmented generation (RAG) responses. Configure standard and custom citations for retrievers, select test data, and verify that citation links for retrieved chunks come from expected sources. Debug misconfigured citation setup or broken links in the playground before deploying retrievers in AI systems.
products:
  - Cross Cloud
release: "262"
---
# Preview and Validate Citations in Retriever Playground

Test retriever citations in the Data 360 retriever playground to ensure accurate retrieval augmented generation (RAG) responses. Configure standard and custom citations for retrievers, select test data, and verify that citation links for retrieved chunks come from expected sources. Debug misconfigured citation setup or broken links in the playground before deploying retrievers in AI systems.

**Where:** This change applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available starting July 2026.

**Why:** Customize the retriever in the playground to make sure that the system retrieves responses from the correct sources. For example, if a customer asks for the ideal tire pressure for a 2022 Nissan Titan, a search index retriever can pull the answer from the vehicle's owner and service manuals. You can configure filters, select test data, and verify citation links to the source. Set filter conditions such as Model Equal To Titan and ModelYear Equal To 2022, configure test data from the manual, and ask a test question to verify that the citation links point to the expected source.

**How:** From the AI Models Retrievers tab, select **Test Retriever**. You can also test a retriever from a retriever's action menu.

#### See Also

- [_Salesforce Help_: Customize, Test, and Validate Retrievers with Retriever Playground](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_test.htm&type=5&language=en_US)