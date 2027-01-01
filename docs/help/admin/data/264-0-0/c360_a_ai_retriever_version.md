---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c560670c0ba5f080bc4df7940d72b3f2c9d4c860ab63fb20366620a728a4d30e
title: Manage Retrievers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_retriever_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_version.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1a8bf49634d7623bb0f3f25d80e089c24f0b08449cd83f6d8d7c52d8c7b74ee
description: Create and customize retrievers for Retrieval Augmented Generation (RAG) in Data 360. To see the list of retrievers, navigate to the Retrievers tab in AI Models (formerly Einstein Studio). To learn about a retriever, select View Details from the dropdown menu. Each time you edit a custom retriever and save the changes, a new version is created. You can create multiple versions, but you can have only one version active at a time.
products:
  - Data 360
release: "264"
---
# Manage Retrievers

Create and customize retrievers for Retrieval Augmented Generation (RAG) in Data 360. To see the list of retrievers, navigate to the Retrievers tab in AI Models (formerly Einstein Studio). To learn about a retriever, select View Details from the dropdown menu. Each time you edit a custom retriever and save the changes, a new version is created. You can create multiple versions, but you can have only one version active at a time.

Retrievers adhere to the data governance policies set up for your data. Access checks on the results make sure that the user can securely access the standard object and records. If the AI agent or user calling the retriever doesn’t have access to the source record, it doesn’t appear in the retriever results. For more information see, [Best Practices for Agent User Permissions](https://help.salesforce.com/s/articleView?id=ai.agent_user.htm&type=5&language=en_US). To manage retrievers using Data 360 Connect API see, [Data 360 Connect REST API: Retrievers Reference](https://developer.salesforce.com/docs/data/connectapi/references/spec#tag/Machine-Learning).

- **[Create an Individual Retriever](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_create.htm&release=264.0.0&type=5)**  
    To improve the relevancy of the content returned to a prompt for a particular use case, create a custom individual retriever in AI Models (formerly Einstein Studio). To customize the retriever, select its search index, define filters, and specify what information it returns.
- **[Create an Ensemble Retriever](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_ensemble_create.htm&release=264.0.0&type=5)**  
    Use ensemble retrievers to get the most relevant information from multiple searches or data sources. In AI Models (formerly Einstein Studio), an ensemble retriever is a collection of individual retrievers. When you run an ensemble retriever, it runs all the individual retrievers, combines their results into a single list, reranks the list according to relevance to the search request, and returns just the most relevant information to the prompt or agent.
- **[Create a Custom SQL Retriever](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_customsql_retriever_create.htm&release=264.0.0&type=5)**  
    Use a custom SQL retriever to query Data 360 objects using a SQL statement. To build your query, select an object, write a SQL query, specify parameter values, and configure citations. Review and run your query to validate accurate results before you save and activate the retriever.
- **[Activate or Deactivate a Retriever Version](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_version_activate.htm&release=264.0.0&type=5)**  
    Activate a retriever version in AI Models (formerly Einstein Studio) and use it in prompt templates. Only one retriever version can be active at a time. Activating a new version deactivates the current one. Deactivate a version only if no prompt templates depend on it.
- **[Edit or Delete a Retriever Version](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_version_edit.htm&release=264.0.0&type=5)**  
    Edit retriever versions in AI Models (formerly Einstein Studio) to create versions for testing different configurations and responses within a prompt. You can edit only custom individual retrievers. If no prompt templates depend on a retriever, you can delete it.