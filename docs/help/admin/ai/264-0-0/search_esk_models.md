---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff5759acdd430c158c131c1080b9b25268731fff33b7318db2af2232d74002fa
title: How Article Results Are Ranked
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_esk_models.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_esk_models.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e0da055bf4f00345c24a07b4be66542900d0ea12284805f4b18b03e859355a0
description: Agents get relevant results with the latest AI models in Einstein Search for Knowledge. Your models can learn complex relationships between your articles and provide you with the most relevant articles in your top results.
products:
  - Cross Cloud
release: "264"
---
# How Article Results Are Ranked

Agents get relevant results with the latest AI models in Einstein Search for Knowledge. Your models can learn complex relationships between your articles and provide you with the most relevant articles in your top results.

The AI models analyze these factors to provide you the best-ranking search results.

- The article fields that match your term, which include metadata and matching query terms. The AI algorithm learns which fields are the most relevant to have matches on.
- The article field metadata, which includes the number of views, votes, references, and how recently the article was created.
- The most relevant relationships between the different article fields and metadata and how they match the query terms. The AI algorithm learns the combination of matches in article fields and metadata that matters most in ranking.

![How Einstein Search for Knowledge works on the Admins org.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/esk_image.png)