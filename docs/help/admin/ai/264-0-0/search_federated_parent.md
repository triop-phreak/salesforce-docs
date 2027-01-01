---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8021f704a5d5abc7318e68498cfb8334954d44748e0559f9ed439efcef5292c6
title: Set Up Federated Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_federated_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_federated_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60207b6cd097c99d4c7821ce04a62eab581662c514620e09e41e81cfc86908eb
description: Do your users search for content stored outside of Salesforce? Federated search makes it easy to add external search engines (or connectors) to your org. Users look for information using Salesforce global search and see external results in a single search results page. Understand more about how federated search works, how to set it up, and how users see results.
products:
  - Cross Cloud
release: "264"
---
# Set Up Federated Search

Do your users search for content stored outside of Salesforce? Federated search makes it easy to add external search engines (or connectors) to your org. Users look for information using Salesforce global search and see external results in a single search results page. Understand more about how federated search works, how to set it up, and how users see results.

- **[How Federated Search Works](https://help.salesforce.com/s/articleView?id=ai.search_federated_search.htm&release=264.0.0&type=5)**  
    Users can search for data stored in repositories outside of Salesforce while remaining inside the Salesforce user interface. Get a high-level look at how Federated Search works.
- **[Federated Search in Lightning Experience](https://help.salesforce.com/s/articleView?id=ai.search_results_federated_search.htm&release=264.0.0&type=5)**  
    Understand how users see and interact with external search results in Lightning Experience.
- **[Federated Search Considerations](https://help.salesforce.com/s/articleView?id=ai.search_federated_considerations.htm&release=264.0.0&type=5)**  
    When setting up federated search, familiarize yourself with the nice-to-knows and limitations.
- **[Use an External Provider Data Source for Federated Search](https://help.salesforce.com/s/articleView?id=ai.search_define_federated_search.htm&release=264.0.0&type=5)**  
    Let users search in your Salesforce org and access data from an external search provider. Salesforce supports external search providers that support the OpenSearch standard.
- **[Configure a Solr Server to Support OpenSearch](https://help.salesforce.com/s/articleView?id=ai.search_configure_solr_federated_search.htm&release=264.0.0&type=5)**  
    To show external search results in Salesforce, set up a Solr server. Configure the Solr server to support OpenSearch and Atom XML format. The OpenSearch standard is the basis for Salesforce Federated Search, which displays external search results in Salesforce. After you configure the Solr server, define the external data source providing search results.
- **[Federated Search in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=ai.networks_search_federated.htm&release=264.0.0&type=5)**  
    Finding content is key for your customers. But when content is brought in using CMS Connect (JSON), it’s only displayed in Salesforce, not hosted there. Standard searches can’t find that content unless you implement federated search to include the source site.