---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea39fc81fcaa23e5c4d4232b50125dd50b4604a4def569ef7074b932c1b37fd0
title: Get Instant Answers from Your Data with Data Q&A
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_qna_agent_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_qna_agent_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96269c87170e6ddbbd4aba8c67f8b1e95736176c2141493f92d173d319cc3335
description: Ask questions in natural language about your Data 360 data and get AI-powered answers, SQL queries, and visualizations instantly.
products:
  - Data 360
release: "264"
---
# Get Instant Answers from Your Data with Data Q&A

Ask questions in natural language about your Data 360 data and get AI-powered answers, SQL queries, and visualizations instantly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

Data 360 Data Q&A is an AI-powered agent that enables business users to ask natural language questions and get answers grounded in your Data 360 data. The agent generates SQL queries, executes them against your data, and returns responses with tables, charts, and explanations—all without requiring SQL knowledge.

The agent reduces time-to-insight from hours or days to seconds. Instead of waiting on data teams or learning SQL, you can explore your data conversationally through the chat interface.

## Key Capabilities

- **Natural language queries:** Ask questions in plain English about your data.
- **Automatic SQL generation:** The agent writes, executes, and explains SQL queries for you.
- **Visual insights:** Get charts and data tables alongside prose explanations.
- **Semantic enrichments:** Add business context to help the agent understand your data better.
- **Query refinement:** Ask follow-up questions to modify, fix, or explain generated queries.

## What Influences Agent Behavior

Multiple factors shape how the agent interprets your questions and generates responses:

- Data schemas such as object and field names and descriptions
- Semantic enrichment statements you've added
- Data governance policies and user access permissions
- Sample values and relationships between objects

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important Before making decisions based on the agent's answers, validate the response by clicking **View More Details** to review the generated SQL query, assumptions, and confidence score.

## Sample Questions and Requests

- What are the top 10 best performing products in Q3 in terms of revenue?
- Show the product usage levels over the last year, broken down by regions.
- Show me the top 3 opportunities by deal size.
- Generate a chart comparing customer engagement by segment.

## Topics

- **[Enable Data 360 Data Q&A Agent](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_data_qna_agent.htm&release=264.0.0&type=5)**  
    Turn on the Data 360 Data Q&A Agent, Data Q&A Indexing and Semantic Enrichments features to start asking natural language questions about your data.
- **[Use the Data Q&A Agent](https://help.salesforce.com/s/articleView?id=data.c360_a_data_qna_use.htm&release=264.0.0&type=5)**  
    Ask the Data 360 Data Q&A Agent questions in natural language to explore your data, review the responses and generated queries, and refine your analysis with follow-up questions.
- **[Data Q&A Agent Considerations and Troubleshooting](https://help.salesforce.com/s/articleView?id=data.c360_a_data_qna_considerations_troubleshooting.htm&release=264.0.0&type=5)**  
    Review key considerations for the Data 360 Data Q&A Agent, and troubleshoot common issues such as unexpected results, low confidence scores, or missing data.
- **[Deactivate or Delete Data Q&A Agent](https://help.salesforce.com/s/articleView?id=data.c360_a_disable_data_qna_agent.htm&release=264.0.0&type=5)**  
    Control whether the Data 360 Data Q&A Agent is active and accessible in your org, or remove it entirely.
- **[Guide Data Q&A with Semantic Enrichments](https://help.salesforce.com/s/articleView?id=data.c360_a_semantic_enrichments_overview.htm&release=264.0.0&type=5)**  
    Add semantic statements to help the Data 360 Data Q&A Agent better understand your data's business context, domain-specific terminology, and relationships.