---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b46c88851560360149878eb2c8b572ec5caa8dfffd42341d4c3eb1e614050df
title: How Federated Search Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_federated_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_federated_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64633b2117097e20c9692d8022c55ac552d234647511cf710994092369488207
description: Users can search for data stored in repositories outside of Salesforce while remaining inside the Salesforce user interface. Get a high-level look at how Federated Search works.
products:
  - Cross Cloud
release: "264"
---
# How Federated Search Works

Users can search for data stored in repositories outside of Salesforce while remaining inside the Salesforce user interface. Get a high-level look at how Federated Search works.

The federated search connector runs search requests in Salesforce and connects to an external provider with the Salesforce Federated Search API. The API is based on the OpenSearch standard. The search results are then displayed to users in Salesforce.

- In the Salesforce user interface, an end user searches for a record that is stored outside of Salesforce. (1)
- Salesforce search sends the request to the federated search connector. (2)
- The federated search connector sends a request to the external search provider conforming to the Salesforce Federated Search API. (3)
- The external search provider searches the external data repository index (like DropBox). (4)
- The external search provider gets results from the external data repository index. (5)
- The external search provider returns the results to the federated search connector. (6)
- The federated search connector returns the results in a Salesforce search results page. (7)

![Federated search process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/federated_search.png)