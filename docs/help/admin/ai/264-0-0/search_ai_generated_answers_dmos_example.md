---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69650a9f16fbeb59c203a0c77c1432ecbb415e71257714bdd25b0a0afe423534
title: "Use Case: Make Your Knowledge Articles Available in Einstein AI-Generated Search Answers"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_ai_generated_answers_dmos_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_ai_generated_answers_dmos_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44bb63f4c10385707dec9caf0f818a8f631f02443414b772c2dba2a740f75d4f
description: Provide relevant search results by making your knowledge articles available in Einstein AI-Generated Search Answers. Use the Service Cloud data kit to map your knowledge articles to a Data Cloud DMO. By selecting the DMO as a source object for Search Answers, service agents can quickly find answers to customer questions.
products:
  - Cross Cloud
release: "264"
---
# Use Case: Make Your Knowledge Articles Available in Einstein AI-Generated Search Answers

Provide relevant search results by making your knowledge articles available in Einstein AI-Generated Search Answers. Use the Service Cloud data kit to map your knowledge articles to a Data Cloud DMO. By selecting the DMO as a source object for Search Answers, service agents can quickly find answers to customer questions.

Ingest your organization’s knowledge articles into Data Cloud using a Service Cloud data kit and map them to a Data Cloud DMO. By selecting the DMO as a source object for Search Answers, service agents can quickly find answers to customer questions.

![Screen shot lists information about each mapped DMO and highlights the Knowledge Article Version DMO mapped to the knowledge DLO in Data Cloud.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/DMO-Mapping.png)

![The screen shot shows Einstein Search Manager in Salesforce setup where the Knowledge Article Version DMO is included for Search Answers.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/SM-IndexManagement.png)

For example, a service agent searches for how to set up Salesforce Labs Field Service dashboard. Einstein AI-Generated Search Answer generates a response from the knowledge articles stored in the knowledge DMO.

![A Service Cloud Salesforce org with an Einstein AI-Generated search answer to a service agent’s question. The top results are generated from knowledge articles stored in knowledge DMOs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/knowledge-answers.png)

Your default search scope must include the Knowledge object. If you don’t see Search Answers results, select the Knowledge object from the drop down to the left of the search bar and try again. Sometimes it takes a few interactions with the Knowledge object for it to become part of your default search scope.