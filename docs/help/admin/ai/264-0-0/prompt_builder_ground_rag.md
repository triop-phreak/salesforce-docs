---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1297a3f572a986a1f4f829435019ce6bd6bdc67cd0003c648217d2038f2e2c4b
title: Ground with Knowledge Using Retrieval Augmented Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_ground_rag.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_ground_rag.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7aa6ecd5e0c9bf826fac5d6f7126d08eabeb8e4eaad7c595c3de23c08350aad
description: Retrieval augmented generation (RAG) in Data 360 improves the quality, accuracy, and relevance of your LLM-generated responses. Enhance your prompt templates using retrievers with Einstein Search. Add relevant knowledge from unstructured text sources into your LLM prompts. Retrieve knowledge from articles, emails, chat transcripts, and other sources.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Ground with Knowledge Using Retrieval Augmented Generation

Retrieval augmented generation (RAG) in Data 360 improves the quality, accuracy, and relevance of your LLM-generated responses. Enhance your prompt templates using retrievers with Einstein Search. Add relevant knowledge from unstructured text sources into your LLM prompts. Retrieve knowledge from articles, emails, chat transcripts, and other sources.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note

- Einstein Search has recently been renamed to Retriever. In the Prompt Template Workspace, type **@** or click **Insert Resource** and click **Retrievers**.
- In the resource picker, retrievers don't show up automatically. To find an available retriever, click **Configure Retrievers +**, select and configure it, then apply changes and insert it.

- **[About Retrievers in Prompt Templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_ground_rag_about.htm&release=264.0.0&type=5)**  
    Use retrievers in prompt templates to search for and return relevant information from knowledge that's indexed in Data 360. Retrievers augment prompt templates by providing relevant, specialized grounding information for prompts. Retrievers are created in AI Models (formerly Einstein Studio).
- **[Add an Individual Retriever to a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_retriever_individual.htm&release=264.0.0&type=5)**  
    Use individual retrievers in prompt templates to ground your LLM prompts with relevant knowledge. Individual retrievers include retrievers created in AI Models (formerly Einstein Studio) and legacy default retrievers created previously in Data 360.
- **[Add an Ensemble Retriever to a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_retriever_ensemble.htm&release=264.0.0&type=5)**  
    Use ensemble retrievers in prompt templates to ground your LLM prompts with relevant knowledge. An ensemble retriever is a collection of individual retrievers. When you run an ensemble retriever, it executes the individual retrievers, combines their search results into a single list, reranks the list according to relevance to the search request, and returns just the most relevant information to the prompt or agent. Ensemble retrievers conduct searches from multiple sources in parallel.
- **[Add a Web Retriever to a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_retriever_web.htm&release=264.0.0&type=5)**  
    Use web retrievers in prompt templates to ground your LLM prompts with relevant knowledge from web sites. Web retrievers are created when a data library that uses web search is created in Agentforce Data Library.
- **[Customize Retriever Output with Prefilters](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_prefilters.htm&release=264.0.0&type=5)**  
    Get more relevant search results using prefilters in your prompt templates. Prefilters define the conditions that limit the scope of a retriever’s search so that only the most relevant information is returned. For example, you can use prefilters to retrieve content associated with only a particular country or product. The filter value, such as the country code or product Id, is specified in the prompt template at run time.
- **[Add Citations to Prompt Template Responses](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_retriever_citations.htm&release=264.0.0&type=5)**  
    Add citations to your prompt templates so that your users can compare and verify the generated information with the source information. Sources include content used by agent actions, knowledge articles, and web pages.

#### See Also

- [Add a Retriever to a Field Generation Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_add_retriever_field_gen.htm&release=264.0.0&type=5 "Add a retriever to a field generation prompt template by selecting it from the Resource field.")
- [_Trailhead_: Retrieval Augmented Generation: Quick Look](https://trailhead.salesforce.com/content/learn/modules/retrieval-augmented-generation-quick-look)