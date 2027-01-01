---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 522703f0572ec6c973d726f56f77ec9f166bbc3312705dc71bcb7ae99114ff20
title: Use Persistent Knowledge Search Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_esk_knowledge_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_esk_knowledge_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49992779c0c28295366ccf1271a5b5e15adcde316932e92f7e7a2f858aa9ae8d
description: Agents can narrow their knowledge article base with the help of sticky filters.
products:
  - Cross Cloud
release: "264"
---
# Use Persistent Knowledge Search Filters

Agents can narrow their knowledge article base with the help of sticky filters.

When you apply knowledge filters from the global search bar or from the Case Console Knowledge search sidebar, the filters stay applied as long as you stay in the same browser tab and session. The filters also stay synchronized between the global search bar and the search sidebar. If you refresh the browser, open a new browser tab, or end the session, search resets the filters to the defaults.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_example.png)

Example

- In the knowledge search sidebar of the case, select **Filters**.
- Apply the Validation Status, Not Validated and Record Type, FAQ filters, and then search for articles.
- If you go to the global search bar, scope it to Knowledge, and then open the Filters panel. The Validation Status and Record Type filters are applied with the same values as the ones defined in the knowledge search sidebar.

![pre\_selected\_filters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/search_nls_pre_selected_filters.png)

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_warning.png)

Warning When you close or refresh the window, your selected filters won’t save and will go back to default.