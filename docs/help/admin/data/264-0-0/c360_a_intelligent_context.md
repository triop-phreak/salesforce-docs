---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5b8ff29b0cda2d00c3df7e1c72e7694cd57842be241a794846328d1a7aff064
title: Intelligent Context in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_intelligent_context.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_intelligent_context.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3b665bed3b7366882beb23e5790500ff365b891c55020447843a152c6aee799
description: Intelligent Context is a guided setup in Data 360 that turns your structured and unstructured data into a search index configuration for your agents. It generates validation questions and scores answer quality, so you review results before you activate.
products:
  - Data 360
release: "264"
---
# Intelligent Context in Data 360

Intelligent Context is a guided setup in Data 360 that turns your structured and unstructured data into a search index configuration for your agents. It generates validation questions and scores answer quality, so you review results before you activate.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

## How Intelligent Context Helps Your Agents

- **Answer quality scores:** Intelligent Context scores each configuration against validation questions, so you see how well your agent answers before users ask.
- **Automatic configuration:** Intelligent Context selects parsing, chunking, and search settings based on your use case and your content. Review and adjust the settings before you activate.
- **Support for multiple file types:** Upload files in these formats: DOCX, HTML, JPEG, JPG, PDF, PNG, PPTX, and TXT.
- **Structured data support:** Select a data model object (DMO) as a source to build a search index from structured data without exporting files.
- **Low-code setup:** Use a guided setup to convert your data into search indexes without extensive technical expertise.

## Intelligent Context Use Cases

- **Customer chat support:** Answer customer questions with precise answers that follow your policies, grounded in sources such as product manuals and return policies.
- **Internal employee assistant:** Help employees find information across handbooks, policies, and wikis.
- **Email response drafting:** Draft replies grounded in approved templates and recent customer history.
- **Something else:** Describe your own use case, and Intelligent Context tunes from your description.

For any use case, add the requirements that matter to your business. For example, always cite the source policy, prefer the latest version of a handbook, or keep email replies under 150 words.

## Add Data to Your Intelligent Context

Add unstructured or structured content so your agent answers questions from your data.

- **Files:** Upload documents, such as product manuals, policies, and specifications. Test with a sample of up to 30 files. An intelligent context workbench holds up to 30 files, and each file is limited to 20 MB.
- **Salesforce data:** Use Knowledge articles, CRM records, and Data 360 data stored in Salesforce. To give each chunk more context, prepend related record fields to it. To narrow search results, add pre-filters on record attributes, such as plan or region.

## Before You Begin

- [Turn on Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US&type=5) and [Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US&type=5) in your org.
- You need Data 360 licenses to use Intelligent Context in Data 360. Intelligent Context isn't available with Customer Data Platform licenses.

## Create an Intelligent Context in Five Steps

A guided setup takes you through five steps. Your progress saves as a draft, so you can leave and return later. [Learn more](https://help.salesforce.com/s/articleView?id=data.c360_a_intelligent_context_create_configuration.htm&release=264.0.0&type=5 "Create an Intelligent Context that helps your agents better understand your queries and respond to them precisely. Select your use case, add sample data, review validation questions, check answer quality, and activate.").

1. **Select your use case:** Choose the use case you're building for, so Intelligent Context tailors parsing and search settings.
2. **Add data:** Add sample files, Knowledge articles, or records.
3. **Review your validation questions:** Intelligent Context generates questions and expected answers from your content. Edit them, add your own, or import up to 100 questions from a CSV file.
4. **Test and configure your intelligent context:** Intelligent Context processes your sample, runs the validation questions, and scores answer quality. Review individual answers and adjust settings.
5. **Activate your intelligent context:** Build the search index from the configuration you select.

## After You Activate an Intelligent Context

When you activate, Intelligent Context builds a search index from your configuration. An active intelligent context keeps the settings you activate. To change settings, clone it.

- **Connect to an agent:** Add the intelligent context to an agent's data library in Agentforce Builder.
- **Add more data:** Add the rest of your files, articles, or records. Process new content with the same configuration.

- **[Create an Intelligent Context](https://help.salesforce.com/s/articleView?id=data.c360_a_intelligent_context_create_configuration.htm&release=264.0.0&type=5)**  
    Create an Intelligent Context that helps your agents better understand your queries and respond to them precisely. Select your use case, add sample data, review validation questions, check answer quality, and activate.
- **[Billing Considerations for Intelligent Context](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_intelligent_context.htm&release=264.0.0&type=5)**  
    Use of Intelligent Context impacts the consumption of credits in these usage types.

#### See Also

- [Create an Intelligent Context](https://help.salesforce.com/s/articleView?id=data.c360_a_intelligent_context_create_configuration.htm&release=264.0.0&type=5 "Create an Intelligent Context that helps your agents better understand your queries and respond to them precisely. Select your use case, add sample data, review validation questions, check answer quality, and activate.")
- [Billing Considerations for Intelligent Context](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_intelligent_context.htm&release=264.0.0&type=5 "Use of Intelligent Context impacts the consumption of credits in these usage types.")