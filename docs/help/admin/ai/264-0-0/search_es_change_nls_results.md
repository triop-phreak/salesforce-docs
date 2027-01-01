---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0090052c001482370f909f6350121937bfb08fb095e813a964af51e15eaa7399
title: Use Natural Language Search Filters (Pilot)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_es_change_nls_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_es_change_nls_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 650960702eb4714643ac5a545cfc72ceafffe3b9bc641e9e97bc925c80b2a591
description: Einstein Search can understand a natural language search in different ways. If Einstein doesn’t interpret your search as you intended, you can change the filters that Einstein applied to the search. After you select new values, the search results are updated in real time.
products:
  - Cross Cloud
release: "264"
---
# Use Natural Language Search Filters (Pilot)

Einstein Search can understand a natural language search in different ways. If Einstein doesn’t interpret your search as you intended, you can change the filters that Einstein applied to the search. After you select new values, the search results are updated in real time.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note This feature isn’t generally available and is being piloted with certain Customers subject to additional terms and conditions. It is not part of your purchased Services. This feature is subject to change, may be discontinued with no notice at any time in SFDC’s sole discretion, and SFDC may never make this feature generally available. Make your purchase decisions only on the basis of generally available products and features. This feature is made available on an AS IS basis and use of this feature is at your sole risk.

You can select other options for each fragment of a query, but Einstein Search can’t join, split, or edit query fragments.

![Filters that change natural language search results](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/search_nls_filter_changes.png)

For example, when you enter accounts in New York, the initial results include accounts in New York state (1). But you meant accounts in New York City. Change the filter to Billing City: New York (2). The results update to show accounts in New York City (3). For accounts, search understands the concept of location (city, state, country, or province). If New York is labeled as a city in account records, search can suggest Billing City: New York and Shipping City: New York as filter options.

In general, filter options depend on the record that matches the query and the available fields. For example, you enter a query for an account object, such as show my Acme accounts. The available filter options include all fields for the account object with the value Acme:

- Account: Acme
- Parent Account: Acme
- Account: Acme USA
- Contact: Acme

To distinguish results with similar names, the records in the filter options include secondary fields, for example, a phone shown with an account record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note To see filters for an object with picklist fields, enter the field name and value in the query. For example, to search for pending cases, enter my cases with status pending, where **status** is the field name and **pending** is the value.

You can’t change all natural language queries. Search displays filters only for objects and their associated fields that natural language search supports and that Einstein Search understands. Some searches get only one interpretation.

- **[Enable Natural Language Search Filters (Pilot)](https://help.salesforce.com/s/articleView?id=ai.search_es_enable_nls_filters.htm&release=264.0.0&type=5)**  
    To change the filters that Einstein applies to a natural language search, enable natural language filters.

#### See Also

- [Enable Natural Language Search Filters (Pilot)](https://help.salesforce.com/s/articleView?id=ai.search_es_enable_nls_filters.htm&release=264.0.0&type=5 "To change the filters that Einstein applies to a natural language search, enable natural language filters.")