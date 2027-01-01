---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c604d2f98dc68d18ef0f8c5a662a25a3037bef7b986f91f0ec17474f830df916
title: How Einstein Search Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_how_search_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_how_search_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce734e9de2fd1490dac91ab5d4078668414f4f7d5c6d026090581a70f2f65b4a
description: From the moment you create a record in Salesforce, the search engine works to make your information easy to find. Get a high-level look at how Einstein Search works.
products:
  - Cross Cloud
release: "264"
---
# How Einstein Search Works

From the moment you create a record in Salesforce, the search engine works to make your information easy to find. Get a high-level look at how Einstein Search works.

When you create a record (1), the search engine breaks up the searchable content into smaller pieces, called _tokens_ (2). It stores the tokens in a search index (3). The search index is much like a book index—each token in the index has a link back to the record it came from. Indexing content helps the search engine quickly find relevant results when you search.

![Illustrates how search stores information in an index.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/search_indexing.png)

When you search (1), the search engine breaks up your search term into tokens as well (2). It matches those tokens against the index to find matching records (3), ranks the records by relevance (4), and returns the results you have access to (5). Access permissions are based on users' profiles. If an object isn’t available in your user profile, you can't see results for that object.

![Illustrates how search finds your information when you search for it.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/search_querying.png)

- After a record is created or updated, it can take a few minutes for the new text to be indexed and become searchable. A record doesn’t show in the search results until it’s in the index. Wait a few minutes and search again. If the record still isn’t searchable after 15 minutes, contact your admin.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)
    
    Note If a record is created or updated using bulk API, it may take more than 15 minutes for the record to be searchable. If such a record doesn’t show in the search results, wait for a few hours for it to be indexed before contacting your admin.
- For small development orgs, the search index can be deleted after a period of no activity. When search activity is detected again, the search index is restored quickly. If you experience issues, such as search returning records where only the Name field matches the search term, or you get a "Search Unavailable" error, wait a few minutes and try again.
- To enhance Einstein Search performance, searchability is disabled for custom objects that haven't been searched for more than 120 days. To enable object and field searchability, contact your admin.
- Not all objects and fields are searchable.
- The search engine only returns results you have permission to view. Tab settings and visibility affect which objects are in search results for custom objects and standard objects in Lightning Experience.
- Search is available for Fully Supported Languages. However, not all features, including lemmatization and synonym groups, are available in all languages and for all objects. Only exact matches are returned for searches in End-User Languages. For more information about languages, see [Supported Languages](https://help.salesforce.com/s/articleView?id=xcloud.faq_getstart_what_languages_does.htm&type=5&language=en_US) in Salesforce Help.
- To broaden a search, perform a full search. Enter your term, press **Enter** (Windows) or **Return** (Mac) or choose the first option in the list. View the list of all search results and filter only when necessary.

- **[How Search Breaks Up Information](https://help.salesforce.com/s/articleView?id=ai.search_terms.htm&release=264.0.0&type=5)**  
    To efficiently store and find information, the search engine breaks up record content into smaller pieces, called tokens. The tokens are stored in the search index. See how common types of information, including emails, websites, and phone numbers are tokenized.
- **[How Search Results are Ordered](https://help.salesforce.com/s/articleView?id=ai.search_relevancy.htm&release=264.0.0&type=5)**  
    The search engine sorts results most relevant to the user based on search term frequency, order, uniqueness, record activity, and access permissions. Search result relevance can vary for each user. Search returns only the records that you have access to view.
- **[How Does Einstein Search Use My Data](https://help.salesforce.com/s/articleView?id=ai.search_es_data_use.htm&release=264.0.0&type=5)**  
    Get answers to your questions about how Einstein Search uses your data for global models. Rest assured that nothing changes in terms of security, privacy, or data residency.