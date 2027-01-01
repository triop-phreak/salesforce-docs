---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b29c2c656e89cd4aa583ef61278310fdde99c8b6b26a9198e095593ff2f83a7
title: Web Search with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_search_the_web.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_search_the_web.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cca074e170ea8544b640b5bb378a622350c414733eb565a7f7f9cc0549aa651c
description: Use Agentforce's collection of web search subagent and actions to retrieve information from the internet for your agents and prompt templates. This lets you ground agents with current data like news, market trends, and competitor details that aren't available in Salesforce. These tools query a search provider, retrieve relevant results, and summarize them for use in the generated response.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Web Search with Agentforce

Use Agentforce's collection of web search subagent and actions to retrieve information from the internet for your agents and prompt templates. This lets you ground agents with current data like news, market trends, and competitor details that aren't available in Salesforce. These tools query a search provider, retrieve relevant results, and summarize them for use in the generated response.

Web search complements Salesforce data instead of replacing it. For example, an agent can retrieve account information from Salesforce and combine it with current industry news from the web to generate more relevant responses.

Select the right search tool for your agent based on how frequently the information is updated and how broadly you need to search.

- Use the **Search Knowledge From Web subagent** and it's actions if you need recent, full-page content from targeted specific trusted domains that updates every 24-48 hours. This subagent is built for deep research, product comparisons, regulatory content, and intelligence when freshness and precision matter more than breadth.
- Use the**General Web Search subagent and Search the Web action** if you need a quick overview from multiple web sources, page snippets are enough to answer the question, and the data doesn't change frequently. This action works best for general knowledge, company facts, historical knowledge, quick overviews of a new market, or general industry trends.
- Alternatively, use **data libraries** when you need to ground responses in proprietary knowledge, product documentation, or internal content that isn't publicly available. This indexed data library information can be combined with Salesforce and web data to provide more valuable agent responses.

## Use Search the Web

You can use the Search the Web action in both agents and prompt templates to retrieve current information from the internet.

To add Search the Web to your agent, you can:

- [Add the out-of-the-box General Web Search subagent from the asset library](https://help.salesforce.com/s/articleView?id=ai.agent_topics_add_asset.htm&release=264.0.0&type=5 "Add a standard subagent to your agent to start from an example built to handle a common business use case. Or add a custom subagent that you built yourself. When you add a subagent to your agent from the asset library, a copy of the subagent is added to your agent."). This subagent comes preconfigured with the Search the Web action and instructions optimized for web search queries.
- [Add the Search the Web action from the asset library to any existing subagent](https://help.salesforce.com/s/articleView?id=ai.agent_actions_add_asset_library.htm&release=264.0.0&type=5 "Add standard actions to your agent to start handling common business use cases quickly, or create custom actions tailored to your business needs. When you add these actions to an agent, the agent gets its own, independent copy. Changes to template actions within the asset library aren't automatically synced to subagents and actions within your agent. Changes made to one agent's actions don't affect another agent's subagents or actions."). You'll need to update the subagent's instructions to guide when and how the agent should use web search.

In agents, the action runs during conversations when the agent determines that web information is needed. See [Agentforce Platform | Search the Web](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_search_the_web.htm&release=264.0.0&type=5 "Retrieves real-time or external information that isn’t available in Salesforce CRM. Use it for questions about news, market trends, competitor details, and product comparisons, or when Salesforce answers need added context from the web."). In prompt templates, the action runs when the prompt template is executed, allowing generated responses to combine Salesforce record data with current web information. See [Add the Search the Web Action to a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.copilot_add_search_the_web_to_prompt_template.htm&language=en_US&type=5).

## Control Search Results

Control which websites Search the Web uses by configuring allowed domains or excluded domains for each action. Configure either allowed domains or excluded domains for an action. Using both can significantly limit the available search results.

Allowed domains restrict searches to up to 10 trusted websites. Use allowed domains when you want responses only from specific, authoritative sources. For example, if you're building an agent that answers questions about federal regulations, you might restrict web search to government websites like fda.gov, sec.gov, and irs.gov. See [Customize Allowed Domains for the Search the Web Agent Action](https://help.salesforce.com/s/articleView?id=ai.copilot_configure_web_search_action.htm&release=264.0.0&type=5 "Customize your Search the Web agent action, part of the General Web Search subagent, by setting the search provider, specifying allowed domains, and excluding unwanted domains to control web search results and retrieve information from trusted sources.").

Excluded domains search the open web while excluding up to 10 websites. Use excluded domains when you want broad search coverage but need to avoid specific sites. For example, you might exclude competitor websites or user-generated content sites that don't meet your quality standards. See [Customize Excluded Domains for the Search the Web Agent Action](https://help.salesforce.com/s/articleView?id=ai.copilot_configure_web_search_action.htm&release=264.0.0&type=5 "Customize your Search the Web agent action, part of the General Web Search subagent, by setting the search provider, specifying allowed domains, and excluding unwanted domains to control web search results and retrieve information from trusted sources.").

- **[Configure the Search the Web Agent Action](https://help.salesforce.com/s/articleView?id=ai.copilot_configure_web_search_action.htm&release=264.0.0&type=5)**  
    Customize your Search the Web agent action, part of the General Web Search subagent, by setting the search provider, specifying allowed domains, and excluding unwanted domains to control web search results and retrieve information from trusted sources.
- **[Add the Search the Web Action to a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.copilot_add_search_the_web_to_prompt_template.htm&release=264.0.0&type=5)**  
    Add the Search the Web data action to a prompt template so your prompt can include current information from the web, such as current events, industry trends, and product information.