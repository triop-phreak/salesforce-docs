---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0c4b15177318cfb8932b5db15e157bd345f369df0ffc9e2f5b6ab546fc1ad6c
title: Context Definitions and Prompts for Document Contract Extraction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_singleext_concept_one.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_singleext_concept_one.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf2531504e681946bf614b16dbddc9e637856c7537debf6d79565a2b33e0a066
description: A context definition specifies which contract data to extract and how it is structured, and you map attributes to object fields so Salesforce stores the results correctly. A prompt identifies which data to extract from a document, and prompt templates let you reuse prompts and standardize that behavior.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Context Definitions and Prompts for Document Contract Extraction

A context definition specifies which contract data to extract and how it is structured, and you map attributes to object fields so Salesforce stores the results correctly. A prompt identifies which data to extract from a document, and prompt templates let you reuse prompts and standardize that behavior.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Context definitions and prompts work together to control how contract data is extracted and stored. Context definitions model what you extract, they describe the structure of that data, including fields, relationships, and how values are organized.

Prompts supply the field-level instructions that guide how each value is identified and interpreted from documents during extraction. Prompt templates let you reuse those instructions so behavior stays consistent where you need the same logic in more than one place. Context mapping connects attributes in the context definition to Salesforce object fields so extracted values are stored on the right records and fields.

For example, a context definition can include a field for contract start date, and the prompt for that field describes how the system should find and extract that date from the document; mapping determines which Salesforce field receives the result.