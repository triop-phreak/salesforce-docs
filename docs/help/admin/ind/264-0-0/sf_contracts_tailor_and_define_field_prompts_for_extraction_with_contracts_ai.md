---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d64661af92a91081b75de97b7656d0fcf47c0c7399cc0fdd7b5c654a16041ce5
title: Tailor Your Default and New Field Prompts for Effective Data Extraction with Contracts AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_tailor_and_define_field_prompts_for_extraction_with_contracts_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_tailor_and_define_field_prompts_for_extraction_with_contracts_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ecfe2de9e53fe3e4f3b45f001a07cf4d9f48be3f0ca744c338b7db1b4a2db925
description: Users can modify the default field descriptions by using the enhanced contracts digitization feature. Enhance the accuracy of field value extraction from a file based on predefined fields. Map and extract values for any field in the file by providing precise and clear descriptions for generative AI to extract values. Use Context Definitions to create extraction templates.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Tailor Your Default and New Field Prompts for Effective Data Extraction with Contracts AI

Users can modify the default field descriptions by using the enhanced contracts digitization feature. Enhance the accuracy of field value extraction from a file based on predefined fields. Map and extract values for any field in the file by providing precise and clear descriptions for generative AI to extract values. Use Context Definitions to create extraction templates.

**Where**: This change applies to Lightning Experience in Enterprise, Unlimited, Professional, and Developer editions. Einstein generative AI is available in Lightning Experience.

**Who**: To create extraction templates, users need the CLM Admin User and Context Service Admin permission sets.

**Why**: In previous releases, the extraction prompt, the extraction fields and their descriptions were predefined and couldn't be altered. Now, for extraction users can either customize the fields and their descriptions or can choose to use a new out-of-the-box ContractExtractionContext mapping. The mapping includes an attribute definition and context mapping for extracting data from predefined fields such as contract name, first party, third party, contract start date, and end date to facilitate contract record creation.

## See Also

[Effortlessly Digitalize Legacy Contracts and Create Contract Records with Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_effortlessly_digitalize_legacy_contracts_and_create_contract_records.htm&release=264.0.0&type=5 "Use generative AI to streamline and automate the process of digitizing PDF contracts, and significantly reduce the time and effort required to identify and extract data such as contract fields and clauses. Contracts AI helps minimize the risk of errors that occur during manual data entry. Track and review multiple extractions from a comprehensive user interface.")

[Configure Fields for Extraction With Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_fields_for_extraction_with_contracts_ai.htm&release=264.0.0&type=5 "Context Service uses extraction templates to identify and extract required field values from documents. Customizing field prompt descriptions guides generative AI to improve the accuracy of field value extraction based on predefined field mappings. These configurations apply across the Document AI, Multimodal, and Industries Einstein extraction methods.")

[Extract Contract Details and Clauses with Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf-contracts_extract_contract_details_and_clauses_with_contracts_ai.htm&release=264.0.0&type=5 "Use Contracts AI to identify and extract contract details and clauses from a PDF. You can initiate multiple extractions simultaneously. The in-app notification shows the success or failure of the contract extraction and when an extracted clause is added to the clause library.")

[Einstein Features](https://help.salesforce.com/s/articleview?id=release-notes.rn_einstein_feature_overview.htm)