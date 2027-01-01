---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 441b4d4d2c4b1114a54c62fa9acd15ebfbc1c46134f4b266c3263dde7e6e038b
title: Single Document Extraction with Contracts AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_singleext_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_singleext_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e16a47ab00b3ab91e08fd4d5e4fa5b2b23d34e4375dfa750b1532b5e4f689617
description: Identify and extract contract fields and clauses from documents by using context definitions, prompts, and system-applied extraction methods. Use prompts and prompt templates to define the extraction logic.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Single Document Extraction with Contracts AI

Identify and extract contract fields and clauses from documents by using context definitions, prompts, and system-applied extraction methods. Use prompts and prompt templates to define the extraction logic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## What You Can Do

- Extract contract fields and clauses from documents.
- Define extraction logic by using prompts.
- Review extraction results before running extraction.
- Customize extraction by using extraction templates and Prompt Builder.

## How Contract Extraction Works

Contracts AI processes documents by using context definitions, prompts, and AI-driven extraction methods to extract structured contract data. The main components include:

- Context definitions define the structure of data to extract and determine what data to extract, not how to perform extraction. They specify:
    - Attributes (fields) to extract
    - Relationships between attributes
    - Data structure for output
- Context mapping defines where to map the extracted data.
    - Maps extracted values to Salesforce fields.
    - Mapping doesn’t influence how extraction works.
- Use AI models to process document content based on the extraction method. You don’t select extraction methods manually.
- Prompts are instructions that guide how to identify and extract values from the document. Prompts are the primary way to control extraction behavior.

## Summary

- Prompts define extraction logic.
- Context defines the extraction structure.
- Mapping defines the output destination.
- Admin configures the extraction methods.
- Extraction behavior is validated by using preview.

## Extraction Methods in Contracts AI

Contracts AI uses multiple extraction methods to process documents and extract contract data. These methods run in a predefined order based on the configurations.

- Document AI
- Industries Einstein
- Multimodal Extraction

- **[Context Definitions and Prompts for Document Contract Extraction](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_singleext_concept_one.htm&release=264.0.0&type=5)**  
    A context definition specifies which contract data to extract and how it is structured, and you map attributes to object fields so Salesforce stores the results correctly. A prompt identifies which data to extract from a document, and prompt templates let you reuse prompts and standardize that behavior.
- **[Single Document Extraction Methods and Licensing Requirements for Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_singleext_comparison.htm&release=264.0.0&type=5)**  
    Contracts AI offers three extraction methods, each with different performance characteristics, file requirements, and licensing needs. Compare the methods to determine which ones to configure for your org.
- **[Single Document Extraction Methods Fallback Behavior](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_singleext_extraction_methods.htm&release=264.0.0&type=5)**  
    Contracts AI provides different extraction methods to identify and pull data from uploaded documents. Each method has specific performance characteristics, and fallback behaviors.
- **[Turn On Document AI for Single Document Contract Extraction](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_singleext_documentai_enable.htm&release=264.0.0&type=5)**  
    Enable Document AI as the preferred extraction method for contract documents. When enabled, Document AI runs automatically and falls back to other configured methods when limits or conditions aren’t met.
- **[Turn On Multimodal Single Document Contract Extraction](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_singleext_multimodal_enable.htm&release=264.0.0&type=5)**  
    Use multimodal extraction to extract contract details and draft clauses.
- **[Turn On Industries Einstein AI Single Document Extraction](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_enable_einstein_and_contracts_ai_settings.htm&release=264.0.0&type=5)**  
    You must define the settings and enable standard action flows to enable users to draft clauses and extract contract details using Industries AI extraction method.
- **[Customize Multimodal Document Extraction with Prompt Builder](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_singleext_promptbuilder_extraction.htm&release=264.0.0&type=5)**  
    Refine extraction for complex clauses and contract fields by modifying prompts and using a different model. Use Prompt Builder to create a new version of the standard template. This step is optional and not required for standard extraction.
- **[Configure Fields for Extraction With Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_fields_for_extraction_with_contracts_ai.htm&release=264.0.0&type=5)**  
    Context Service uses extraction templates to identify and extract required field values from documents. Customizing field prompt descriptions guides generative AI to improve the accuracy of field value extraction based on predefined field mappings. These configurations apply across the Document AI, Multimodal, and Industries Einstein extraction methods.

#### See Also

- [Contract and Clause Extraction with Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_and_clause_extraction_with_contracts_ai.htm&type=5&language=en_US)
- [Compare Bulk and Single Document Extraction](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_compare.htm&type=5&language=en_US)