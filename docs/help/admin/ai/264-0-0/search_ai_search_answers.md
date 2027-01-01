---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 166cd1e505d4c89abea209b716ea9d775a5097174f0e485fb43d8b07a02648d5
title: Get Relevant Search Answers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_ai_search_answers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_ai_search_answers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0713631627827081996ac83f58f09b29b4844fa67da3104204cb5946fcf8f7ad
description: Resolve issues quickly and deflect cases with Einstein Search Answers, AI-Generated Search Answers, and AI-Generated Search Answers from Data Cloud sources. Enter a question or phrase in the global search bar, the Knowledge sidebar on the case console, or from Experience Cloud sites. Search Answers extracts the most relevant response or provides an AI-generated response from your knowledge or Data Cloud data model object (DMO) sources. Search Answers supports only English queries and searches only English language articles and DMO fields.
products:
  - Cross Cloud
release: "264"
---
# Get Relevant Search Answers

Resolve issues quickly and deflect cases with Einstein Search Answers, AI-Generated Search Answers, and AI-Generated Search Answers from Data Cloud sources. Enter a question or phrase in the global search bar, the Knowledge sidebar on the case console, or from Experience Cloud sites. Search Answers extracts the most relevant response or provides an AI-generated response from your knowledge or Data Cloud data model object (DMO) sources. Search Answers supports only English queries and searches only English language articles and DMO fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Experience Sites (LWR or Aura) with Lightning Knowledge enabled for <strong>Search Answers</strong> and <strong>AI-Generated Search Answers</strong>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience with Lightning Knowledge and Data Cloud enabled for <strong>AI-Generated Search Answers from Data Cloud sources</strong>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;type=5&amp;language=en_US" target="_blank">Data Cloud edition availability</a>.</td></tr></tbody></table>

There are three versions of Search Answers.

- Search Answers extracts the most relevant snippets from the standard Knowledge object to answer your user’s question but doesn’t generate responses.
- AI-Generated Search Answers uses large language models (LLMs) to generate responses to user questions from the standard Knowledge object.
- AI-Generated Search Answers from Data Cloud sources uses LLMs to generate responses to user questions from the DMOs and DMO fields that you select.

Here’s an example of an answer card for an AI-generated answer. You see (1) the question that was asked in the global search bar, (2) the generated answer from multiple sources, (3) the option to share feedback on the answer using the Yes or No buttons, and (4) the source articles from where the information was gathered. Users can also share additional feedback when they click the thumbs-down button. User feedback is shared only with Salesforce to improve the user experience.

![The image shows an example answer card from an experience site highlighting the various parts of the card.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/search_answers_example_card.png)

- **[Search Answers Requirements and Considerations](https://help.salesforce.com/s/articleView?id=ai.search_ai_search_answers_ref.htm&release=264.0.0&type=5)**  
    Standard Search Answers, AI-Generated Search Answers, and AI-Generated Search Answers from Data Cloud sources have different requirements and capabilities.
- **[Enable Search Answers or AI-Generated Search Answers](https://help.salesforce.com/s/articleView?id=ai.search_es_enable_search_answers.htm&release=264.0.0&type=5)**  
    Search Answers gets the most relevant snippets from your data sources, and AI-generated Search Answers uses knowledge articles and other sources to generate tailored responses to user questions. Search Answers supports only English queries and searches English-only knowledge articles or Data Cloud data model object (DMO) fields.
- **[Select Data Model Objects as Sources for Search Answers](https://help.salesforce.com/s/articleView?id=ai.search_es_search_answers_select_dmo_sources.htm&release=264.0.0&type=5)**  
    Specify Data Cloud data model objects (DMOs) and fields to use as sources for AI-generated Search Answers. Use Lightning App Builder to create a Lightning record page for each DMO so that users can see the source records for the AI-generated summaries.
- **[Give Users Access to Search Answers or AI-Generated Search Answers](https://help.salesforce.com/s/articleView?id=ai.search_es_agent_access_search_answers.htm&release=264.0.0&type=5)**  
    Use permission sets to give service reps and Knowledge users access to Search Answers, AI-Generated Search Answers, or AI-Generated Search Answers from Data Cloud sources. Only users with the Search Answers permissions can get responses from Search Answers when they search in the global search bar or Knowledge sidebar.
- **[Optimize Knowledge Articles for Search Answers](https://help.salesforce.com/s/articleView?id=ai.search_es_search_answers_optimize_sources.htm&release=264.0.0&type=5)**  
    To improve search results with AI-generated Search Answers, review your source knowledge articles or Data Cloud data model object (DMO) text fields and optimize titles and body text.
- **[AI-Generated Answer Card Examples](https://help.salesforce.com/s/articleView?id=ai.search_ai_generated_answer_card_examples.htm&release=264.0.0&type=5)**  
    Search Answers supports multiple channels such as the global search bar, service rep channels, and end-user channels with Salesforce Cloud Experience sites. See examples of AI-generated answer cards across supported channels.
- **[Use Case: Make Your Knowledge Articles Available in Einstein AI-Generated Search Answers](https://help.salesforce.com/s/articleView?id=ai.search_ai_generated_answers_dmos_example.htm&release=264.0.0&type=5)**  
    Provide relevant search results by making your knowledge articles available in Einstein AI-Generated Search Answers. Use the Service Cloud data kit to map your knowledge articles to a Data Cloud DMO. By selecting the DMO as a source object for Search Answers, service agents can quickly find answers to customer questions.
- **[Billing Considerations for Search Answers](https://help.salesforce.com/s/articleView?id=ai.search_es_search_answers_billing.htm&release=264.0.0&type=5)**  
    AI-Generated Search Answers from Data 360 sources creates a hybrid search index for source data model objects (DMOs) and uses generative AI to respond to user questions. Use of AI-Genererated Search Answers impacts the consumption credits in these usage types.

#### See Also

- [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US)
- [Einstein Generative AI & Trust](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_overview.htm&type=5&language=en_US)
- [Einstein Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&type=5&language=en_US)
- [Trailhead: Einstein Pricing: Quick Look](https://trailhead.salesforce.com/content/learn/modules/einstein-pricing-quick-look)