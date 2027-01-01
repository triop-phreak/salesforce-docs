---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d4cddb75e11ce9d6011f90914725c2c49e15ce4f896a1cdb27444a9bbc36357
title: Federated Search in Experience Cloud Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/networks_search_federated.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.networks_search_federated.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd9b4051f5557d1ae1866005d5febe0e70501d39a621960736df0ec16ff1a705
description: Finding content is key for your customers. But when content is brought in using CMS Connect (JSON), it’s only displayed in Salesforce, not hosted there. Standard searches can’t find that content unless you implement federated search to include the source site.
products:
  - Cross Cloud
release: "264"
---
# Federated Search in Experience Cloud Sites

Finding content is key for your customers. But when content is brought in using CMS Connect (JSON), it’s only displayed in Salesforce, not hosted there. Standard searches can’t find that content unless you implement federated search to include the source site.

Fortunately, Salesforce has an easy way to do that already built in. Before you begin, make sure that you have an External Authentication Provider set up for your source site.

- **[Create the External Object](https://help.salesforce.com/s/articleView?id=ai.search_experience_create_obj.htm&release=264.0.0&type=5)**  
    Enabling federated search is a two-phase process. First include the external site in the search engine scope, and then expose the results to your customers.
- **[Configure the External Object](https://help.salesforce.com/s/articleView?id=ai.search_experience_config_obj.htm&release=264.0.0&type=5)**  
    Now that the search information is identified and the data available, you can make it available to the Community User Profile.
- **[Enable the Object in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=ai.search_experience_enable_obj.htm&release=264.0.0&type=5)**  
    Now that you’ve added the connection and set all the permissions, expose the results to the customers in your community. To display the results, add them to the Global Search Results component of Experience Builder.

#### See Also

- [Create a Custom External Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_plugin_custom.htm&language=en_US)
- [Access External Data with OData Adapters for Salesforce Connect](https://help.salesforce.com/s/articleView?id=platform.salesforce_connect_odata.htm&language=en_US)
- [SEO for Experience Builder Sites](https://help.salesforce.com/s/articleView?id=experience.networks_seo.htm&language=en_US)