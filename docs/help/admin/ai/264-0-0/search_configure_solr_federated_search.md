---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a71178c316e6aeb5b90bfd448c57fa534c96c11e80ca2b3acb5f20c8bab79e67
title: Configure a Solr Server to Support OpenSearch
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_configure_solr_federated_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_configure_solr_federated_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ea22f2240b4371b535414f972923f71d792ec9c3a266163fe5a0ad0e2da0f47
description: To show external search results in Salesforce, set up a Solr server. Configure the Solr server to support OpenSearch and Atom XML format. The OpenSearch standard is the basis for Salesforce Federated Search, which displays external search results in Salesforce. After you configure the Solr server, define the external data source providing search results.
products:
  - Cross Cloud
release: "264"
---
# Configure a Solr Server to Support OpenSearch

To show external search results in Salesforce, set up a Solr server. Configure the Solr server to support OpenSearch and Atom XML format. The OpenSearch standard is the basis for Salesforce Federated Search, which displays external search results in Salesforce. After you configure the Solr server, define the external data source providing search results.

- **[Create the Atom XSL File](https://help.salesforce.com/s/articleView?id=ai.search_configure_xsl_solr_federated_search.htm&release=264.0.0&type=5)**  
    To transform the Solr default search results from JSON to XML Atom, you create an XSL file. Solr provides example files that you can customize for your server.
- **[Edit and Test the Solr Query](https://help.salesforce.com/s/articleView?id=ai.search_configure_query_solr_federated_search.htm&release=264.0.0&type=5)**  
    Add parameters that reference the Atom XSL file to the Solr query. Then test your changes to make sure that results are appearing in XML Atom format.
- **[Publish the OpenSearch Description](https://help.salesforce.com/s/articleView?id=ai.search_configure_publish_solr_federated_search.htm&release=264.0.0&type=5)**  
    To transform the Solr default search results from JSON to XML Atom, create and publish an OpenSearch description file. This XML file defines the search query URL and supported parameters.