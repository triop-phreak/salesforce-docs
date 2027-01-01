---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c847aefb7c1b656ec31b2b6ca8326563ead33866f26481661709116dbc7a1e09
title: Example - Cumulus Financial Service Agent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-ae/getting-started/aes-cumulus-financial-service-agent.md
canonical_url: https://developer.salesforce.com/docs/ai/agentic-enterprise-get-started/guide/aes-cumulus-financial-service-agent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78e172aa41969ce700dbcf426244b5bf4c8e7b5bce83ede4ccf2e0d7301bdae2
products:
  - Agentforce
---
# Example - Cumulus Financial Service Agent

This demo shows the value of integrating Data 360, Agentforce, and Slack. By using structured and unstructured data and real-time insights, Agentforce, powered by Data 360, helps Cumulus Financial streamline processes and meet diverse customer needs.

**Business Goal:** Cumulus Financial wants to improve operational efficiency and customer experience with AI.  
**Use Case:** A Cumulus customer wants to check the status of their loan applications and asks about credit cards, mortgages, and financial advisory services.

Watch this video to see how Cumulus puts it all together.


Here's an overview of the tasks you can complete to build a similar workflow. Bookmark this page for easy reference.

## Step 1: Set Up Data 360

The most helpful AI solutions are grounded in trusted, accurate, and relevant data. Data 360 helps you consolidate disparate data sources into unified customer or account profiles that supercharge AI and Agentforce. With capabilities like zero-copy data federation and ingestion and indexing of unstructured data, Data 360 provides the foundation for a strong Agentforce implementation.

### Key Tasks

1. [Set up a Data Cloud Architect user](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_walkthrough.htm&language=en_US&type=5).
2. [Create new users and assign any needed Data 360 permission sets](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_walkthrough.htm&type=5).

## Step 2: Set Up Unstructured Data

In the Cumulus Financial demo, Agentforce pulls information from multiple single-topic documents, like one-page PDFs on fixed-rate and adjustable-rate mortgages. To make this data available, a data admin first ingests and chunks it.

Data 360 includes connectors for ingesting unstructured data from third-party applications and sources. Some connectors (such as Amazon S3, Azure, and Google Cloud Storage) require file notification pipelines.

After setting up an unstructured data connection, create a vector search index or a hybrid search index by using Data 360 defaults or the advanced builder. The search index [chunks your content](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_search_index_grounding.htm&type=5) and helps make sure the outputs match your user intent and context.

### Key Tasks

1. [Select a connector for your unstructured data](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect.htm&type=5).
2. Create a [vector](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_vector_index.htm&language=en_US&type=5) or [hybrid](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_index.htm&type=5) search index.

## Step 3: Set Up a Zero Copy Integration

Cumulus Financial stores loan applications in structured data tables in Snowflake. Data 360's zero copy data federation is a capability that gives you direct, secure and near real-time access to partner data using. You can run queries on that day without copying it into Data 360. This ensures Agentforce can access your structured data directly from Snowflake.

Read more about [zero copy data federation](https://help.salesforce.com/s/articleView?id=data.c360_a_byol_data_federation.htm&type=5) in Data 360.

### Key Task

[Set up the Snowflake connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-snowflake-connector.html).

## Step 4: Set up Agentforce and Your Financial Agent

Agentforce is the agent-driven layer of the Salesforce Platform. It helps you deploy AI agents that work alongside employees to extend your workforce and serve customers 24/7.

In the Cumulus demo, the [financial services agent](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_financial_advisor_assistance.htm&type=5) crafts responses based on queries from both structured and unstructured data sources. By synthesizing information across disparate documents, and presenting it in a clear, actionable way, Agentforce ensures that your customers receive detailed and meaningful responses that are informative and easy to understand.

### Key Tasks

1. [Turn on Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US&type=5).
2. [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5).
3. Review the [best practices](https://help.salesforce.com/s/articleView?id=ai.agent_user.htm&language=en_US&type=5) for and assign agent user permissions for your data space and objects.
4. [Set up financial advisor assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_financial_advisor_assistance_setup.htm&language=en_US&type=5).
5. [Create an agent from the Agentforce financial advisor assistance template](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_financial_advisor_assistance_create_from_template.htm&language=en_US&type=5).

## Step 5: Set Up Prompt Templates

Using prompt templates that you build in Prompt Builder, your financial services agent can use Einstein Search capabilities to navigate your unstructured data effectively.

### Key Tasks

1. [Enable Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_enable.htm&language=en_US&type=5).
2. [Create a prompt template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_build_template.htm&type=5).

## Step 6: Set Up a Lead Generation Flow

Finally, if your financial agent’s interaction creates a lead opportunity, as we saw in the demo, you can route that information to the appropriate team in your organization. A flow can take an Agentforce session summary as an input, gather additional details about the customer account from Data Cloud and create a new Lead Object in Sales Cloud. The flow can then post the lead details to a Slack group, so the team can follow.

### Key Tasks

1. [Connect Salesforce and Slack](https://help.salesforce.com/s/articleView?id=slack.slack_connections.htm&type=5).
2. [Set Up Sales Cloud for Slack](https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_cloud_parent.htm&language=en_US&type=5).
3. [Build a flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&language=en_US&type=5).
4. [Send a Slack message to a channel](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_slack_send_slack_message_channel.htm&language=en_US&type=5).

## Outcome

Data 360, Agentforce, and Slack integrate structured and unstructured data and makes critical information visible to your team and customers in near real-time, streamlining communication and keeping teams in sync. This enables faster, data-driven decisions, optimized workflows, and enhanced customer interactions, increasing operational efficiency and driving impactful business outcomes.

## See Also

- [Salesforce Help: Example: Agentic RAG with Advanced Data 360 Setup](https://help.salesforce.com/s/articleView?id=ai.generative_ai_rag_example.htm&type=5)
- [Trailhead: Become an Agentblazer Champion](https://trailhead.salesforce.com/content/learn/trails/become-an-agentblazer-champion-2026)
- [Trailhead: Unstructured Data in Data 360](https://trailhead.salesforce.com/content/learn/projects/unstructured-data-in-data-cloud)
- [Trailhead: Data 360 with Zero Copy](https://trailhead.salesforce.com/content/learn/modules/data-cloud-with-zero-copy)
