---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d1430f055a89cd717b5a21644d9155a9c358694942648c406a67323cebea687
title: Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_salesforce_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_salesforce_contracts.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: addd0081f236a03444b03ef4b83471ecd8cbf6edc945305f1e30782a0d76d106
description: Extract contract data at scale from external repositories by using bulk extraction pipelines designed for high-volume processing. Extract contract data from individual documents with flexible pipelines that support model selection and prompt templates. Route contract approvals through multilevel and conditional approval workflows by using Advanced Approvals. Generate localized documents that reflect user language, currency, and regional settings. Keep selected tokens unchanged in generated documents when no value is provided to support workflows such as e-signature processing.
products:
  - Cross Cloud
release: "262"
---
# Salesforce Contracts

Extract contract data at scale from external repositories by using bulk extraction pipelines designed for high-volume processing. Extract contract data from individual documents with flexible pipelines that support model selection and prompt templates. Route contract approvals through multilevel and conditional approval workflows by using Advanced Approvals. Generate localized documents that reflect user language, currency, and regional settings. Keep selected tokens unchanged in generated documents when no value is provided to support workflows such as e-signature processing.

- **[Extract Contract Data from External Repositories in Bulk](https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_contracts_bulk_data_extract_from_mutliple_contract_docs.htm&release=262.0.0&type=5)**  
    Extract contract fields and clauses from large volumes of documents stored in external repositories, such as Amazon S3 and Google Cloud Storage, without copying files to Salesforce. Submit multiple documents in a single request and process them through an extraction pipeline designed for contracts created outside of Salesforce. Define prompt-based descriptions in extraction templates to extract metadata and clauses from contract details. Select the appropriate processing pipeline, such as Document AI for smaller files or Intelligent Extraction for large documents, and review the results in bulk extraction reports.
- **[Extract Data from External Contracts with Flexible Single Extraction Pipelines](https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_contracts_extract_data_from_external_contracts.htm&release=262.0.0&type=5)**  
    Extract contract fields and clauses from external documents and import them into Salesforce as structured data. Run single extraction without an AWS Textract license by using Document AI or Multimodal APIs for smaller files, and Intelligent Extraction for large documents. Configure and test clause extraction with prompt templates, and select the model that fits your use case. Store prompts in context attributes to persist configurations across mapping changes, and review results with the improved template preview experience.
- **[Route Contract Approvals with Advanced Approvals](https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_contracts_advanced_approval_integrations.htm&release=262.0.0&type=5)**  
    Manage complex contract approval workflows by using Advanced Approvals with Salesforce Contracts. Route approvals through multilevel chains, conditional routing based on contract fields such as contract value, and approval groups such as legal or finance teams. Approvers receive notifications and approve or reject contracts directly from email.
- **[Generate Documents in User Locale](https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_contracts_user_locale_settings.htm&release=262.0.0&type=5)**  
    Generate documents that reflect user-specific language and regional settings, including translated text, locale-specific currency, and date and time formats. Control localization for document generation requests to apply consistent formatting across outputs. For more granular control, manage localization for context definitions to selectively apply translations or retain original values. Document rendering depends on the selected font, so select fonts that support the required languages or use language-specific templates when needed. If localization is turned off, document data follows the org’s default language and regional settings.
- **[Preserve Unresolved Tokens with Bypass Tokens](https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_contracts_preserve_unresolved_tokens.htm&release=262.0.0&type=5)**  
    Apply bypass tokens to keep specific tokens unchanged in generated documents when no value is provided. For example, an Adobe Sign signature token {{Sig\_es\_:signer1:signature}} now remains in the generated document when no value is provided instead of being removed and breaking the signing workflow. Define a bypass list of tokens to skip replacement during document generation. Tokens in the bypass list remain unchanged unless a value is provided, while other tokens continue to follow the default behavior and are replaced with empty values.
- **[New and Changed Objects in Document Generation and Contracts](https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_contracts_newandchanged_objects.htm&release=262.0.0&type=5)**  
    Do more with these new and changed Document Generation and Contracts objects.
- **[Changed Connect REST APIs in Salesforce Contracts](https://help.salesforce.com/s/articleView?id=release-notes.rn_contracts_changed_connect_rest_apis.htm&release=262.0.0&type=5)**  
    Configure document templates with a context transformation name and specify additional input for extraction context mappings. Use the response to verify the input used during extraction.