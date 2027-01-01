---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bacc5a8bbea720862c6cb7d90ad167d5487827a98556a0390e2abd9549b5515c
title: Data Q&A Agent Considerations and Troubleshooting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_qna_considerations_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_qna_considerations_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3412303ed8edc6f63b4d3b67e5eb6af17f5ecb985cd3595087046591d3e0229
description: Review key considerations for the Data 360 Data Q&A Agent, and troubleshoot common issues such as unexpected results, low confidence scores, or missing data.
products:
  - Data 360
release: "264"
---
# Data Q&A Agent Considerations and Troubleshooting

Review key considerations for the Data 360 Data Q&A Agent, and troubleshoot common issues such as unexpected results, low confidence scores, or missing data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

## Considerations

- The agent is read-only. It can't modify data, create or alter objects, or execute DDL statements.
- The agent respects your data access permissions. You can only query data that you have permission to see based on your user permissions and Data 360 data access settings.
- Always validate critical business decisions by reviewing the generated SQL query and the agent's assumptions. The agent's confidence score indicates how certain it is about its interpretation of your question.
- If the agent's interpretation doesn't match your intent, rephrase your question or provide more specific details about fields, time ranges, or filters.
- Responses are influenced by Data Q&A Indexing and Semantic Enrichments Indexing status. If metadata changes haven't been indexed yet, the agent may not be aware of new fields or objects.
- Add semantic enrichments to improve the agent's understanding of your business context, terminology, and calculation methods. See [Guide Data Q&A with Semantic Enrichments](https://help.salesforce.com/s/articleView?id=data.c360_a_semantic_enrichments_overview.htm&release=264.0.0&type=5 "Add semantic statements to help the Data 360 Data Q&A Agent better understand your data's business context, domain-specific terminology, and relationships.").

## Troubleshoot Data Q&A Agent

If the agent provides unexpected results or fails to answer your question, check the following:

Check Data Q&A Indexing status

From Setup, search for Data Q&A Indexing in Feature Manager and verify it's enabled. Indexing runs every 2 hours when metadata changes. If you recently added fields or objects, the agent sometimes isn't aware of them until the next indexing run completes.

Review active semantic enrichments

Conflicting or overly broad semantic enrichments can cause the agent to misinterpret your question. Go to **Semantic Enrichments** and filter by Active status. Check if any enrichments contradict each other or apply too broadly to your data model.

Verify field mappings

If the agent can't find the data you're asking about, verify that your objects are correctly mapped and that the field names match what you're referencing in your question.

Rephrase your question

If the confidence score is low, try rephrasing your question with more specific field names, explicit time ranges, or clearer filter conditions. For example, instead of "show me revenue," try "show me total amount\_usd\_\_c from Opportunity where stage equals Closed Won." Or define a semantic enrichment that outlines API name relationships.

Check the generated SQL query

Click **View More Details** to see the SQL query the agent generated. Look for incorrect table joins, missing filters, or field name mismatches. If the SQL is wrong, the issue may be a semantic enrichment providing incorrect guidance.