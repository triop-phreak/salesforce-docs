---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0647d85451211578f993a6220c3945cf23538565eb1c6a8e198f2d8f193c9053
title: Contract Lifecycle Management System Administration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_contract_lifecycle_management_system_administration_365031.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_contract_lifecycle_management_system_administration_365031.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 975def9b6b3c503b46dee8ba975c8d7464295ea797d8191fe296cd015b7e80f4
description: These topics are primarily for contract administrators, product administrators, and others who are setting up Vlocity CLM for an org.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Contract Lifecycle Management System Administration

These topics are primarily for contract administrators, product administrators, and others who are setting up Vlocity CLM for an org.

Vlocity CLM generates a contract document by merging the contract data with the document template. Variables, also known as tokens, are replaced. When you check in a contract document, you can automatically generate a Microsoft Word or PDF file and attach it to the contract document version.

You can ensure that users can edit only the appropriate contract sections or information. You can import contract documents that were modified in Microsoft Word and reconcile them with the online version in CLM. Restricted data is not changed.

- **[CLM and DocGen Permission Set Licenses and Permission Sets](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_permission_set_licenses_and_permission_sets_365036.htm&release=264.0.0&type=5)**  
    Permission set licenses incrementally provide user-level functionality for individual users. Permission sets are a collection of settings and permissions that give users access to various tools and functions.
- **[Contract Objects](https://help.salesforce.com/s/articleView?id=ind.v_contracts_contract_objects_367956.htm&release=264.0.0&type=5)**  
    Vlocity CLM is native and additive to Salesforce. Vlocity CLM uses the standard Contract object`ContractLineItem__c` and extends it to integrate with the Opportunity, Order, Quote, Product, and Account objects.
- **[Vlocity CLM Custom Settings](https://help.salesforce.com/s/articleView?id=ind.v_contracts_vlocity_clm_custom_settings_368284.htm&release=264.0.0&type=5)**  
    There are two types of custom settings—those you set for the entire org and those you set at the Contract Type level. This table summarizes the Vlocity CLM Custom Settings.
- **[Setting Up Multi-Language Support for Contract Life Cycle Management](https://help.salesforce.com/s/articleView?id=ind.v_contracts_setting_up_multi_language_support_for_contract_life_cycle_management_369778.htm&release=264.0.0&type=5)**  
    When you enable multi-language support, translated values are displayed in the generated Contract Documents. To set up multi-language support for CLM, perform the steps in the following procedures:
- **[Clauses](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clauses_370044.htm&release=264.0.0&type=5)**  
    Clauses specify a contract’s legal language and provisions, such as payment and warranty information. A clause typically contains one or more paragraphs of text, which is the clause content. For example, a payment clause may contain text that describes the terms of payment.
- **[Contract Types](https://help.salesforce.com/s/articleView?id=ind.v_contracts_contract_types_370217.htm&release=264.0.0&type=5)**  
    Contract Type is a custom object that specifies the type of the contract document. Using the Contract Type object, you can manage different types of contracts within one org. You can configure each contract type to provide access to the appropriate users, define stages and approvals for contracts, define clauses and templates specific to each contract type, and specify other parameters, such as DocuSign reminders. You can have different types of contracts with different state models, templates, clauses, DocuSign, such as nondisclosure agreements, sales contracts, and so on.
- **[Setting Up Custom File Name Formats](https://help.salesforce.com/s/articleView?id=ind.v_contracts_setting_up_custom_file_name_formats_370364.htm&release=264.0.0&type=5)**  
    For Microsoft Word and PDF documents generated in CLM, you can specify a custom file name format for the generated files. For example, you could define the format for your file names as follows:
- **[Frame Agreements](https://help.salesforce.com/s/articleView?id=ind.v_contracts_frame_agreements.htm&release=264.0.0&type=5)**  
    You can use frame agreements to set up product-level, category-level, and account-level discounts and use them to drive pricing of future sales. Frame agreements can also hold general terms (non-pricing terms such as payment period, warranty duration, and so on).
- **[Setting Up DocuSign Integration](https://help.salesforce.com/s/articleView?id=ind.v_contracts_setting_up_docusign_integration_370804.htm&release=264.0.0&type=5)**  
    Vlocity CLM uses DocuSign to support eSignatures. Using DocuSign, you can:
- **[Replacing Action Toolbars with the Vlocity Action Toolbar](https://help.salesforce.com/s/articleView?id=ind.v_contracts_replacing_action_toolbars_with_the_vlocity_action_toolbar_372680.htm&release=264.0.0&type=5)**  
    You can replace your existing action toolbars (a Visualforce page) with the Vlocity Action toolbar (a Lightning component) so that you no longer need to manually refresh the page.
- **[Setting Up Community Guest Users for Document Generation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_setting_up_community_guest_users_for_document_generation.htm&release=264.0.0&type=5)**  
    To enable community guest users for document generation, complete this series of setup tasks.
- **[Contract Administration Example](https://help.salesforce.com/s/articleView?id=ind.v_contracts_contract_administration_example_373487.htm&release=264.0.0&type=5)**  
    In the example in the procedure, you want to create a new contract type named Nondisclosure Agreement that allows the Salesperson profile to create Nondisclosure Agreements and allows the Legal Analyst profile to create clauses and document templates that are applicable only to the Nondisclosure Agreement Contract Type.
- **[Fonts for Client-Side Document Generation in CLM](https://help.salesforce.com/s/articleView?id=ind.v_contracts_fonts_for_client_side_document_generation_in_clm_373540.htm&release=264.0.0&type=5)**  
    Client-Side document generation supports default fonts, extended fonts, and additional extended fonts for Asian languages.
- **[Fonts for Server-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_fonts_for_server_side_document_generation.htm&release=264.0.0&type=5)**  
    Server-Side document generation supports a specific set of fonts for Document Templates. Custom fonts aren't supported.
- **[Partner Communities Overview](https://help.salesforce.com/s/articleView?id=ind.v_contracts_partner_communities_overview_373952.htm&release=264.0.0&type=5)**  
    You can set up your partner community user to access the same CLM functionality as your internal end users. For server-side document generation to work, the execution mode for Integration Procedure must be set to Synchronous. Otherwise, document generation will fail for digital experience users.
- **[Set Up Customer Community User for Salesforce Industries](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_customer_community_user_for_salesforce_industries_375080.htm&release=264.0.0&type=5)**  
    Perform these tasks to set up the customer community (digital experience) user in Salesforce Industries for document generation. For server-side document generation to work, the execution mode for Integration Procedure must be set to Synchronous. Otherwise, document generation will fail for digital experience users.
- **[Set Up Customer Community Plus User for Salesforce Industries](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_customer_community_plus_user_for_salesforce_industries_375456.htm&release=264.0.0&type=5)**  
    Perform these tasks to set up the customer community plus (digital experience) user in Salesforce Industries for document generation. For server-side document generation to work, the execution mode for Integration Procedure must be set to Synchronous. Otherwise, document generation will fail for digital experience users.
- **[Document Generation for Community Guest Users Overview](https://help.salesforce.com/s/articleView?id=ind.v_contracts_document_generation_for_community_guest_users_overview_375759.htm&release=264.0.0&type=5)**  
    Guest users can only use the docGenerationSample/singleDocxLwcGuestUser Omniscript to generate documents for opportunities, quotes, orders, or contracts. You must complete additional setup tasks and configuration to use the Omniscript.