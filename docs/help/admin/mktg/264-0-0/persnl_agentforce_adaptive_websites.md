---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8d074b13ebe85dbe4664464b396a4fb8522cd54bbdfd38efcef9971f11161e9
title: Agentforce Adaptive Websites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_agentforce_adaptive_websites.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_adaptive_websites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 892b73b6cb10ef0330a5bc21d84ffacf5e341b1f8b2a2ba9f590021033ecff54
description: Agentforce Adaptive Websites transform static web pages into intelligent, personalized customer experiences. By combining real-time user behavior signals from Data 360 with Agentforce conversational AI, your website dynamically adjusts content, recommendations, images, and messaging based on individual customer preferences and behaviors.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Agentforce Adaptive Websites

Agentforce Adaptive Websites transform static web pages into intelligent, personalized customer experiences. By combining real-time user behavior signals from Data 360 with Agentforce conversational AI, your website dynamically adjusts content, recommendations, images, and messaging based on individual customer preferences and behaviors.

When customers visit your website, they receive personalized product recommendations and contextual assistance through natural conversation. The AI agent understands customer preferences, purchase history, and current interests, enabling a high-touch experience that guides customers to relevant content without browsing static catalogs.

This system creates a bridge between three primary technologies:

- **Salesforce Data 360** For unified data and profiles.
- **Agentforce** For intelligent reasoning and conversation.
- **Your website** For the visual, customer-facing experience.

## Key Benefits

Customers often leave websites when they can't find information or answers quickly. Adaptive Websites reduces this friction by delivering:

- **Increased conversions** - Show relevant content, offers, and calls to action (CTAs) for specific visitors to reduce decision paralysis and drive sales.
- **Reduced bounce rates** - Engage visitors immediately with personalized browsing experiences that prevent them from leaving to search for answers elsewhere.
- **Immersive, one-to-one experiences** - Provide a unique experience tailored to the visitor's unified customer profile. Make digital interactions feel as personal as in-store assistance.
- **Continuous learning** - Learn from every interaction. The system sends behavioral data to Data 360 to improve future personalization.

## How It Works

The Adaptive Web Agent Component (AWAC) bridges Data 360, Agentforce AI, and your website. When customers interact with the agent, Einstein Prompt Templates and Retrievers query Data 360 and return structured responses. These responses include both conversational replies and curated product data from your catalog.

The component consists of these elements:

- **Initialization**: This component serves as the entry point for the user journey, launching the full adaptive web experience. It typically takes the form of a search bar or a traditional chat bubble.
- **Chat Window**: Shows the agent's conversational response and optional quick-action buttons.
- **Content Zone**: Renders personalized content by using configurable templates.

#### See Also

- [Set Up Agentforce Adaptive Websites](https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_adaptive_websites_setup.htm&release=264.0.0&type=5 "Building an adaptive website involves orchestrating five key layers of technology: data, AI, conversation, web integration, and behavioral tracking. The process moves from establishing a data foundation to deploying client-side components that render the experience.")