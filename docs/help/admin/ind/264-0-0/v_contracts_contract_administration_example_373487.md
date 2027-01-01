---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fbddaf9eead701f6a8b0e672f94c09c24db1da9a5465c25f1341f3e4194096e
title: Contract Administration Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_contract_administration_example_373487.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_contract_administration_example_373487.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 779af82ccbbffde3b864b2b82799c392b84175296534b7da70e244018d961b5d
description: In the example in the procedure, you want to create a new contract type named Nondisclosure Agreement that allows the Salesperson profile to create Nondisclosure Agreements and allows the Legal Analyst profile to create clauses and document templates that are applicable only to the Nondisclosure Agreement Contract Type.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Contract Administration Example

In the example in the procedure, you want to create a new contract type named Nondisclosure Agreement that allows the Salesperson profile to create Nondisclosure Agreements and allows the Legal Analyst profile to create clauses and document templates that are applicable only to the Nondisclosure Agreement Contract Type.

To create the new contract type and access privileges:

1. Log into Salesforce as a System Administrator.
2. Create a new Contract Type named Nondisclosure Agreement.
    
    For more information, see [Defining a Contract Type](https://help.salesforce.com/s/articleView?id=ind.v_contracts_defining_a_contract_type_370259.htm&release=264.0.0&type=5 "When you define a contract type, you configure it. When you create a contract that uses that contract type, the contract document inherits the configuration. You can configure the following options on the Contract Type object:").
3. Enable the contract record type for the Salesperson and Legal Analyst profiles.
    
    For more information, see [Enabling the Contract Record Type for Profiles](https://help.salesforce.com/s/articleView?id=ind.v_contracts_enabling_the_contract_record_type_for_profiles_369555.htm&release=264.0.0&type=5 "You can enable contract record types for profiles.").
4. For the Salesperson profile, set the Nondisclosure Agreement as the default contract record type.
    
    For more information, see [Setting a Default Contract Record Type](https://help.salesforce.com/s/articleView?id=ind.v_contracts_setting_a_default_contract_record_type_369589.htm&release=264.0.0&type=5 "You can set a default contract record type for a profile. When a user with that profile creates a new contract, the contract is based on the default record type.").
5. Clone the default Contract Type.
    
    For more information, see [Cloning a Contract Type](https://help.salesforce.com/s/articleView?id=ind.v_contracts_cloning_a_contract_type_370298.htm&release=264.0.0&type=5 "When creating a new contract type, Vlocity recommends cloning an existing contract type to start the process.").
    
    1. Rename the cloned Contract Type Nondisclosure Agreement.
    2. In the **Record Type Names** list, in the **Available** column,, select **Nondisclosure Agreement**.
6. Change the appropriate settings.
    
    For more information, see [Vlocity CLM Custom Settings](https://help.salesforce.com/s/articleView?id=ind.v_contracts_vlocity_clm_custom_settings_368284.htm&release=264.0.0&type=5 "There are two types of custom settings—those you set for the entire org and those you set at the Contract Type level. This table summarizes the Vlocity CLM Custom Settings.").
7. Create the contract when logged into Salesforce as a Legal Analyst. To create a contract:
    
    - Create one or more clauses and associate them with the Nondisclosure Agreement Contract Type.
        
        For more information, see [Creating a Clause](https://help.salesforce.com/s/articleView?id=ind.v_contracts_creating_a_clause_370058.htm&release=264.0.0&type=5 "Typically, contract administrators, legal analysts, business analysts, or product managers create templates and clauses.").
    - Create a Nondisclosure Agreement document template. Restrict the document template so it can be used only with the Nondisclosure Agreement Contract Type.
        
        For more information, see [Creating a New Vlocity Web Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_new_vlocity_web_template_382952.htm&release=264.0.0&type=5 "Create a Vlocity web document template from scratch without using existing material.").
    - Assign the clauses you created in step 1 to the document template you created in step 2.
        
        For more information, see [Creating a Clause Section in the Document Template Designer](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_clause_section_in_the_document_template_designer_382268.htm&release=264.0.0&type=5 "Clauses are predefined and available in the Clause library. You can add a clause to Vlocity Web Templates as document template sections.")
    
    When the Salesperson creates a new contract document, Vlocity CLM associates it with the Nondisclosure Agreement record type and assigns the Nondisclosure Agreement Contract Type.