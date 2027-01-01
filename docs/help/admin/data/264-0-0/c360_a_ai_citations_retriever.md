---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ad6d5e17eebc24b2d620b5e6dbdd33b1bfb7e1fdaa041413b88aa9eb625371d
title: Get Trusted AI Responses with Retriever Citations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_citations_retriever.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_citations_retriever.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d66529aa1aff1d12d23509de8fc9f07471bda2a5695ed3dd162158f2fb799d92
description: Citations link AI-generated responses to the source content relevant to each response. Citations allow users to compare the LLM response with the source data to verify the validity of the response and identify any potential inaccuracies or hallucinations. Enable citations in AI Models (formerly Einstein Studio) at the individual retriever level to give access to citations to solution components that call the retriever, such as a prompt template.
products:
  - Data 360
release: "264"
---
# Get Trusted AI Responses with Retriever Citations

Citations link AI-generated responses to the source content relevant to each response. Citations allow users to compare the LLM response with the source data to verify the validity of the response and identify any potential inaccuracies or hallucinations. Enable citations in AI Models (formerly Einstein Studio) at the individual retriever level to give access to citations to solution components that call the retriever, such as a prompt template.

Standard citations automatically generate citations that include a source URL and a header text. Custom citations allow you to define a base URL, a URL path, and a label from the source data model object (DMO) fields. Citation headings and links may be surfaced to end-users in downstream applications like Agentforce agents and prompt templates. Make sure that these fields are populated appropriately and that end-users have access to the source links.

![The Retriever builder in AI Models shows custom citations settings in the configure retriever results option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_custom_citations.png)

You can also configure citations in Einstein Platform with custom actions and Answer Questions with Knowledge standard action. For more information see, [Build Trust in AI Responses with Citations](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_citations.htm&type=5&language=en_US).

## Use Case: Ground Agent Responses with Citations to Image Sources

Consider a scenario where a financial planner is preparing for meeting with a client and would like to provide investment recommendations. The financial plan document for the client includes various charts and graphs such as a graph for the total portfolio value.

With ‌advanced search index setup, you can process both text and images in the plan document and ask questions about the client’s portfolio. Graphs and charts are processed by generating structured descriptions of the image using LLMs and providing a URL link to the image. Use this general flow to process your document.

- Connect and ingest documents that include images, and other visuals such as graphs or charts.
- Transform and index the documents using Data 360 search advanced setup. Enable image processing and select the appropriate embedding model to process images as part of your chunking strategy.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note Enriched indexing is not supported for image files.
- Create an individual retriever for the search index.
- To test the retriever, embed it in a prompt template.
- Use the retriever in a custom agent or other client applications.

So when a financial planner asks the agent a question about the portfolio allocation, the LLM retrieves the text description of the graph with a link to the image. The agent response includes the answer with a source citation. Image citations appear as external links.

#### See Also

- [Create an Individual Retriever](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_create.htm&release=264.0.0&type=5 "To improve the relevancy of the content returned to a prompt for a particular use case, create a custom individual retriever in AI Models (formerly Einstein Studio). To customize the retriever, select its search index, define filters, and specify what information it returns.")
- [Create a Hybrid Search Index with Advanced Setup](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_index_create.htm&release=264.0.0&type=5 "Configure a hybrid search index for a data model object (DMO) or an unstructured data model object (UDMO) to provide relevant information to generative AI applications. Data 360 breaks up the referenced data into semantically related chunks and generates searchable vectors, and then generates a vector index and a keyword index.")
- [Create a Vector Search Index with Advanced Setup](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_create_vector_index_config.htm&release=264.0.0&type=5 "When you create a vector search index configuration for a data model object, Data 360 breaks up the referenced data into semantically related chunks and generates searchable vectors. Your RAG and agent workflows use these vectors to find and return semantically similar items when they run queries. To get more granular control over your search index configuration, use the advanced setup, which guides you through each step of the process.")
- [_Salesforce Help_: Add Citations to Prompt Template Responses](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_retriever_citations.htm&language=en_US)