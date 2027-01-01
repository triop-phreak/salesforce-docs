---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 206c153923ffe8b1787c7e373c7b471b3cc28adb98e27457acc318f17a8268b5
title: Apply Multi-Language Knowledge Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_esk_multi_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_esk_multi_support.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9d12df3356641337123857cf751d441d5a8585cbfba4e82d428f2973750cdee
description: Multinational companies have service centers around the globe, and their knowledge base reflects that geographic diversity. Service agents can get knowledge article results in different languages.
products:
  - Cross Cloud
release: "264"
---
# Apply Multi-Language Knowledge Search

Multinational companies have service centers around the globe, and their knowledge base reflects that geographic diversity. Service agents can get knowledge article results in different languages.

When an agent enters text in the knowledge search bar, search looks for articles that match the keywords and also applies synonyms. The articles returned match the agent’s personal profile language and the knowledge base default language. No translation of words occur. For example, an agent is working at a phone center in Madrid. The agent’s default language is Spanish and the knowledge base default language is English. In the search bar, the agent enters Dónde reparar un teléfono Acme Flip1. Einstein Search returns an article in Spanish and an article in English that contain the term Acme Flip1.

Agents can search for articles using terms that aren’t specific to a language, such as a product name. Also, an agent familiar with the default Knowledge language can enter words in that language to get to the correct article.

To change or add languages, a user can select other languages under the **Language** filter. Search returns all articles that match the selected language the user specifies.

![Natural Language Search default filters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/search_nls_default_search_behavior_filters.png)

![User changes the default filters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/search_nls_user_changes_filters.png)

- The search default behavior returns results in both the user default language and in the knowledge base default language (1).
- Users can override the default behavior and specify which languages they want (2).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note Multi-Language knowledge search also applies to the global search bar.