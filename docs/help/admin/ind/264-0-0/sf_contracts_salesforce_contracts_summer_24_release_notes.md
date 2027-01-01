---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adc992c1601c5b0cf8d5d3fe54ed486164b53b53afa30359a098dabaed6149a4
title: Salesforce Contracts Summer '24 Release Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_salesforce_contracts_summer_24_release_notes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_salesforce_contracts_summer_24_release_notes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2edeb78fae7a50ca3397edf7ab3fa6bc7b23548917c4e3bd42165fe43f72f583
description: Added functionality for Customer Community Plus users, DocGen Designers, Contract authors, and Contract Administrators.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Salesforce Contracts Summer '24 Release Notes

Added functionality for Customer Community Plus users, DocGen Designers, Contract authors, and Contract Administrators.

Customer Community Plus users can collaborate on document review, track e-signature status, and access signed documents. DocGen Designers can import and export document templates from one Salesforce org to another. Contract authors and admins can facilitate various functions within contract lifecycle management by using the new invocable actions. Contract Admins can swiftly define field mappings for creating and updating contracts from sObjects with an user-friendly interface. Add non-standard clauses to the clause library for reuse. Use the enhanced contracts digitalization process to tailor extraction prompts for improved accuracy. Use the enhanced Design Document Template page to filter templates and and access all template versions.

- **[Add Non-Standard Clauses to the Clause Library To Ensure Reusability](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_add_non_standard_clauses_to_the_clause_library_to_ensure_enhanced_reusability.htm&release=264.0.0&type=5)**  
    Clause users can use the intensive review process to submit non-standard clauses, such as clauses drafted by Contracts AI or marked as clauses for the designer's review. Once clauses are added to the library, contract users can then reuse them anytime, across various contract documents and templates.
- **[Collaborate with External Users in the Contract Management Process](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_collaborate_with_external_users_in_the_contract_management_process_.htm&release=264.0.0&type=5)**  
    Collaborate on contract management with a wide range of B2B and B2C external users through an interactive portal. External users can review documents, track e-signature status, and access the signed contract documents.
- **[Define Field Mappings to Create and Update Contracts from sObjects with an Intuitive UI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_define_field_mappings_to_create_and_update_contracts.htm&release=264.0.0&type=5)**  
    Contract Admins can now use the new user-friendly mapping interface to easily create and update contracts from sObjects. Streamline operations across various use cases by using context service as an integrated method to create and update contracts from any sObject. Users can also benefit from the ContractsContextDefinition mapping that's shipped, which includes mappings for extracting data from Opportunity, Order, and Quote to facilitate contract creation and updates.
- **[Access Versions of a Template and Filter Templates More Intuitively](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_enhanced_design_document_template_management.htm&release=264.0.0&type=5)**  
    The enhanced Design Document Template page lets you view the latest template versions, filter by Template Type, Usage Type, or Clone Only, and access full version history. Click Show All Versions to see all versions in descending order.
- **[Export and Import Document Templates Between Salesforce Orgs](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_import_and_export_document_templates_between_salesforce_orgs.htm&release=264.0.0&type=5)**  
    Deploy document templates across multiple customer orgs through a managed package. The managed package stores the exported document templates from the source org, such as sandbox. You can import the managed package containing document templates into the target org, such as your production org.
- **[New Invocable Actions in Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_new_invocable_actions.htm&release=264.0.0&type=5)**  
    Use the ten new invocable actions in Salesforce Flows to perform actions such as the creation of document versions, contract creation and updates, dynamic contract actions, and e-signature functionalities to manage contract lifecycle.
- **[Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contractscontracts_ai_summer24.htm&release=264.0.0&type=5)**  
    To customize, and streamline the process of digitizing PDF contracts, leverage the enhanced Einstein generative AI feature. Now, you can significantly reduce the time and effort required to identify and extract the required contract field values.