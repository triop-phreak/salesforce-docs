---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 969d2e9abf91cbc3a52c42dd1b4ffd0ae18d41d23e06f1a65547ab8433bf9420
title: Guide Data Q&A with Semantic Enrichments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_semantic_enrichments_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_semantic_enrichments_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f855eab934b257da2cbad0e9d055925ea1f59a09321cc295c59e9dfc1b0adae1
description: Add semantic statements to help the Data 360 Data Q&A Agent better understand your data's business context, domain-specific terminology, and relationships.
products:
  - Data 360
release: "264"
---
# Guide Data Q&A with Semantic Enrichments

Add semantic statements to help the Data 360 Data Q&A Agent better understand your data's business context, domain-specific terminology, and relationships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

Semantic enrichments are statements you create to provide business and data context to the Data 360 Data Q&A Agent. These statements help the agent interpret your questions more accurately and generate better SQL queries by explaining domain-specific terminology, business rules, data relationships, and calculation methods.

## Why Use Semantic Enrichments

While the agent can analyze your data's schema and relationships automatically, it doesn't inherently understand your business context. Semantic enrichments bridge this gap by teaching the agent:

- **Business terminology:** What "active customer" or "qualified lead" means in your organization
- **Calculation methods:** How to compute metrics like "customer lifetime value" or "conversion rate"
- **Data quality rules:** Which fields to use, which to avoid, and why
- **Relationships:** How objects connect beyond foreign key relationships
- **Filtering conventions:** Default filters or conditions that should apply to certain queries

## How Semantic Enrichments Work

When you ask the agent a question, it considers the applicable semantic enrichments along with the data schema to generate its response. The agent finds the enrichments most relevant to your question based on:

- Object scope (specific object or all objects)
- Field scope (specific field within an object)
- The natural language content of your question
- Lookup summaries that map expected question phrases to the enrichment

Enrichments marked as Critical are always considered. To keep responses accurate, focus each enrichment on a distinct aspect of your data model and avoid contradictory guidance for the same data.

## Scope Levels

Semantic enrichments can be scoped at different levels:

Object

Applies to a specific Data Lake Object (DLO) or Data Model Object (DMO). Use for object-specific terminology or calculation methods.

Field

Applies to a specific field within an object. Use for field-level data quality guidance or interpretation rules.

## Examples of Effective Semantic Enrichments

 
| **Use Case** | **Semantic Statement Example** |
| --- | --- |
| Define business term | "Active customers are those with status = 'Active' and at least one order in the last 90 days." |
| Explain calculation | "Customer lifetime value is calculated as total\_revenue divided by months\_active, multiplied by average\_customer\_lifespan\_months." |
| Data quality guidance | "When filtering string columns, always use lowercase comparisons because some legacy data has mixed case values." |
| Field interpretation | "The amount\_usd\_\_c field represents deal size in US dollars. Use this field for revenue calculations." |
| Default filter | "For opportunity queries, exclude stage = 'Closed Lost' unless explicitly requested." |

## Best Practices

- Write statements in clear, plain language that explains context, not just definitions.
- Be specific about when and how rules should apply.
- Mark critical enrichments with the critical flag to ensure the agent prioritizes them.
- Test enrichments by asking the agent questions and reviewing the generated SQL.
- Keep enrichments up to date as your data model and business rules evolve.

## Topics

- **[Create a Semantic Enrichment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_semantic_enrichment.htm&release=264.0.0&type=5)**  
    Add business context to improve how the Data 360 Data Q&A Agent interprets and responds to questions about your data.
- **[Manage Semantic Enrichments](https://help.salesforce.com/s/articleView?id=data.c360_a_manage_semantic_enrichments.htm&release=264.0.0&type=5)**  
    Edit, deactivate, or delete semantic enrichments as your data model and business rules evolve.