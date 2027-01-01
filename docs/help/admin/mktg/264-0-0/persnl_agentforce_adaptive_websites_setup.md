---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f3b65509138746fe95ee46c0a6dba28256b19664c7d2c08c0499abb3820ae13
title: Set Up Agentforce Adaptive Websites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_agentforce_adaptive_websites_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_adaptive_websites_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40643bae4eab2df6c4bda0ac98caa0bd12a4200b30cc2d1872b55f41516d02e7
description: "Building an adaptive website involves orchestrating five key layers of technology: data, AI, conversation, web integration, and behavioral tracking. The process moves from establishing a data foundation to deploying client-side components that render the experience."
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Set Up Agentforce Adaptive Websites

Building an adaptive website involves orchestrating five key layers of technology: data, AI, conversation, web integration, and behavioral tracking. The process moves from establishing a data foundation to deploying client-side components that render the experience.

These phases guide you through the complete setup process for Agentforce Adaptive Websites.

- **Phase I: Data Foundation**
    
    - **What's involved**: Ingest business data, such as product catalogs and customer profiles, into Data 360 DMOs. Create Data 360 search indexes for fast information retrieval. Set up retrievers to fetch real-time data via Retrieval Augmented Generation (RAG). Configure prompt templates in Agent Builder to format AI responses into structured JSON that your website can read.
    - **Outcome**: A single source of truth (SSOT) that acts as the backbone for all downstream AI capabilities.
    
     
    | step | Goal |
    | --- | --- |
    | [Prepare Data for Your Agent](https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_prepare_data.htm&release=264.0.0&type=5 "Establish the single source of truth for agent-powered experiences by consolidating business-critical data into Salesforce Data 360 DMOs or data libraries. Data 360 transforms disparate information from multiple source systems into standardized, enriched data models with consistent field mappings, hierarchical relationships, and real-time sync. This consolidated repository eliminates data silos and provides the structured foundation needed for AI-powered experiences.") | Consolidate business data into Data 360 DMOs. |
    | [Configure an Einstein Retriever](https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_einstein_retriever.htm&release=264.0.0&type=5 "Create an Einstein Retriever to fetch relevant DMO data based on conversation context and inject it into prompt templates.") | Connect search indexes to prompt templates. |
    | [Leverage Data Graphs for Context-Aware AI Agents](https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_data_graphs.htm&release=264.0.0&type=5 "Data graphs bridge the gap between raw data and AI agents. By aggregating disconnected engagement data such as browsing history, cart activity, and past conversations into a single structure, data graphs provide agents with the real-time context needed to personalize interactions.") | Build unified customer profiles for personalization. |
- **Phase II: AI Intelligence**
    
    - **What's involved**: Establish the agent's core intelligence by creating a new agent and assigning actions linked to prompt templates. Configure the response structure to return JSON data that the web component renders as personalized content.
    - **Outcome**: An intelligent agent capable of understanding natural language and generating data-driven, structured responses.
    
     
    | Step | Goal |
    | --- | --- |
    | [Create an Agent](https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_create_agent.htm&release=264.0.0&type=5 "Create the foundational Agentforce Service Agent that serves as your customer-facing representative.") | Configure an agent to deploy intelligent conversational AI directly to your customers. |
    | [Create an Agent Action](https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_create_agent_action.htm&release=264.0.0&type=5 "To help your agent automatically recognize customer requests and respond with structured, data-driven suggestions, convert your prompt template into an agent action. Agent actions turn flex prompt templates into conversational building blocks that agents can invoke dynamically.") | Add prompt templates as agent capabilities. |
- **Phase III: Conversation Infrastructure**
    
    - **What's involved**: Deploy Enhanced Chat. Configure the Enhanced Chat REST API. Set up context variables to pass user IDs from the website to the agent.
    - **Outcome**: A secure channel where the agent can receive user queries and context.
    
     
    | Step | Goal |
    | --- | --- |
    | [Create an Enhanced Chat Deployment](https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_embedded_service.htm&release=264.0.0&type=5 "To integrate agent conversations into your website, create a web deployment. For adaptive website implementations, create a custom web chat deployment to use the Enhanced Chat REST API for agent conversations outside of the standard Salesforce chat widget.") | Enable agent conversations on external websites. |
- **Phase IV: Web Integration**
    
    - **What's involved**: Implement the Adaptive Web Agent Component (AWAC) on your site. Create custom React templates to render the JSON responses. For example, render a list of products as a visual carousel rather than text.
    - **Outcome**: Agent responses appear as native, integrated web elements, such as product grids or dynamic banners, rather than just chat text.
    
     
    | Step | Goal |
    | --- | --- |
    | [Set Up the Adaptive Web Agent Component](https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_awac_setup.htm&release=264.0.0&type=5 "Now that your Salesforce Agent, Data 360, and Enhanced Chat Configuration are in place, you’re ready to implement the Adaptive Web Agent Component (AWAC). This component enables you to pair conversational AI responses with dynamic content zones on your website. By using custom React templates, you can create personalized experiences that display rich content alongside the agent's chat window.") | Add the AWAC library to your website. |
- **Phase V: Behavioral Intelligence**
    
    - **What's involved**: Configure the Data 360 web connector to capture real-time signals. Build real-time data graphs to aggregate behavior. For example, "User viewed hiking boots."
    - **Outcome**: Live behavioral data flows back into the customer profile, which allows the agent to become smarter and more personalized with every click.
    
     
    | Step | Goal |
    | --- | --- |
    | [Configure a Data 360 Web Connector](https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_web_connector.htm&release=264.0.0&type=5 "To enable real-time behavioral tracking and provide the IndividualId context for personalized agent conversations, create a Data 360 web connector. The web connector captures customer engagement events and sends them to Data 360, where they enrich customer profiles for improved personalization.") | Track real-time customer behavior. |
    | [Set Up Agent Engagement Tracking](https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_engagement_tracking.htm&release=264.0.0&type=5 "To capture agent interactions and send them to Data 360 to further enrich profiles, configure event listeners. Agent engagement events track conversations, messages, and user actions. These events flow to Data 360 and update customer profiles for improved, future personalization.") | Capture agent interaction events in Data 360. |

#### See Also

- [Agentforce Adaptive Websites](https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_adaptive_websites.htm&release=264.0.0&type=5 "Agentforce Adaptive Websites transform static web pages into intelligent, personalized customer experiences. By combining real-time user behavior signals from Data 360 with Agentforce conversational AI, your website dynamically adjusts content, recommendations, images, and messaging based on individual customer preferences and behaviors.")