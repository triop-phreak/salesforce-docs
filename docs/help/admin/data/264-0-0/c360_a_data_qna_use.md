---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 662914e8487d7c09014f1c1b6b25cedf016a3d04f5978da855e314fd80afc81c
title: Use the Data Q&A Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_qna_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_qna_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca3614861a204e95784db5a1bd29e7ab34a0946e77e3af1b467a51b04e9b7e9d
description: Ask the Data 360 Data Q&A Agent questions in natural language to explore your data, review the responses and generated queries, and refine your analysis with follow-up questions.
products:
  - Data 360
release: "264"
---
# Use the Data Q&A Agent

Ask the Data 360 Data Q&A Agent questions in natural language to explore your data, review the responses and generated queries, and refine your analysis with follow-up questions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;language=en_US" target="_blank">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

## Ask Questions

1. In Data 360, open the Data 360 Data Q&A Agent chat panel.
2. In the chat input field, type your question or request in natural language. Examples:
    - What are the top 10 best performing products in Q3 in terms of revenue?
    - Show me customer engagement trends by segment over the last 6 months.
    - Generate a chart comparing deal sizes by region.
3. Press Enter or click **Send**.

The agent processes your question, generates a SQL query, executes it, and returns a response with explanations, data tables, and charts as appropriate.

## Review Responses

The response can include:

- An explanation of the findings
- Data table with query results
- Charts or visualizations
- Notes about how the agent interpreted your question

Click **View More Details** to see how the agent processed your question. The details section shows:

- **Objects Used:** Which data objects the query accessed
- **Steps Performed:** How the agent broke down and processed your request
- **Assumptions:** Any assumptions the agent made about your question
- **Generated Query:** The actual SQL query that was executed
- **Confidence Score:** How confident the agent is in its response

## Refine Your Analysis

Ask follow-up questions to refine, modify, or get more detail about the results. Examples:

- Show me the same data for Q4.
- Filter that to only include active accounts.
- Explain how you calculated that metric.
- Fix the query to use amount\_usd instead.

Provide feedback using the thumbs up or thumbs down buttons to help improve the agent's responses.

## Example Conversation Flow

**You:** Show me the top 3 opportunities by deal size.

**Agent:** The top 3 opportunities are all clustered just under $200K, led by Perez Homes - Q1 Renewal at $199.7K.

\[Agent displays a data table with the 3 opportunities and a bar chart\]

**Note from Agent:** I interpreted deal size as amount\_usd\_\_c. This ranking was across all opportunities in the dataset, with no extra filters for stage, owner, or date.

**You:** Filter that to only show closed-won opportunities.

**Agent:** \[Generates new query with stage filter and returns updated results\]