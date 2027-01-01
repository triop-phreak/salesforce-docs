---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0e6281590ff9cb44649ba2cdf62149748d77d080066460a5b42b17a2600867b
title: Post-Install Steps for Contract Lifecycle Management for Vlocity Insurance Winter '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_post_install_steps_for_contract_lifecycle_management_for_vlocity_insurancewinter22_359607.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_post_install_steps_for_contract_lifecycle_management_for_vlocity_insurancewinter22_359607.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c22f12d0b464464d07c1d1d21e77c4efec614a13c5db58bb42453e1f504e13b
description: To complete the installation for Vlocity CLM, complete these set of procedures.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Post-Install Steps for Contract Lifecycle Management for Vlocity Insurance Winter '22

To complete the installation for Vlocity CLM, complete these set of procedures.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

You can use the Vlocity Installation Assistant to guide you through all the required post-install steps. You must select the following filters:

1. Frequency: First Install
2. Feature: CLM, \[Optional\] CLM
3. Status: Not Started, In Progress, Complete, Failed

If you don't choose to use the Vlocity Installation Assistant, you can follow the steps in the following procedure to configure your installation manually. However, Vlocity recommends that you use the Installation Assistant.

1. **[Create the Vlocity Document Template Library for HINS Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_the_vlocity_document_template_library_for_hins_winter22_359693.htm&release=264.0.0&type=5)**  
    You must create a Vlocity Document Template library to store the document templates that you create.
2. **[Install and Activate Vlocity Templates for HINS Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_install_and_activate_vlocity_templates_for_hins_winter22_359738.htm&release=264.0.0&type=5)**  
    You must install the necessary Vlocity templates, if they haven't been installed already in order to generate documents.
3. **[Import and Activate the DocumentTemplateTest DataPack for HINS Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_import_and_activate_the_documenttemplatetest_datapack_for_hins_winter22_359760.htm&release=264.0.0&type=5)**  
    Install and activate the Generic Document Generation Omniscript, and the Omnistudio Data Mappers and Vlocity Action used in the Omniscript.
4. **[Activate the Latest Generic Document Generation Omniscript for HINS Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_activate_the_latest_generic_document_generation_omniscript_for_hins_winter22_359820.htm&release=264.0.0&type=5)**  
    You activate the latest Generic Document Generation Omniscript by deactivating and then reactivating it.
5. **[Install and Activate Other Sample Omniscripts for HINS Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_install_and_activate_other_sample_omniscripts_for_hins_winter22_359834.htm&release=264.0.0&type=5)**  
    Install and activate other sample Omniscript datapacks, DocGenerationSample, and DocGenerationSampleLwc.
6. **[Verify the Document Template Picklist for HINS Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_verify_the_document_template_picklist_for_hins_winter22_359864.htm&release=264.0.0&type=5)**  
    Most likely you already have document template picklist set up with these values. From the type column check to make sure that you do have the appropriate picklist values configured, and if not add them.
7. **[Create the Default Contract Type for HINS Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_the_default_contract_type_for_hins_winter22_359891.htm&release=264.0.0&type=5)**  
    Use this statement in the developer console to create a default contract type.
8. **[Verify the Correct Settings in the Default Contract Type for HINS Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_verify_the_correct_settings_in_the_default_contract_type_for_hins_winter22_359915.htm&release=264.0.0&type=5)**  
    You probably have these settings already available, but verify that the default contract type have the correct settings using this procedure.
9. **[Install Vlocity CLM Contract Cards for HINS Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_install_vlocity_clm_contract_cards_for_hins_winter22_360001.htm&release=264.0.0&type=5)**  
    Import and activate the cards you use for Vlocity CLM.
10. **[Import Vlocity Actions for Vlocity CLM for HINS Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_import_vlocity_actions_for_vlocity_clm_for_hins_winter22_360020.htm&release=264.0.0&type=5)**  
    Import and activate the Vlocity actions you use for Vlocity CLM.
11. **[Add Contract Status Picklist Values for HINS Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_contract_status_picklist_values_for_hins_winter22_360109.htm&release=264.0.0&type=5)**  
    You probably have these picklist values already added, but verify the contract status picklist values using this procedure.
12. **[Add VisualForce Page to Contract Type for HINS Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_visualforce_page_to_contract_type_for_hins_winter22_360236.htm&release=264.0.0&type=5)**  
    Add a contract terms section to the Default contract type by editing the layout.
13. **[Map Fields for General Terms for HINS Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_map_fields_for_general_terms_for_hins_winter__22.htm&release=264.0.0&type=5)**  
    To select general terms in contracts, you must set up the field mapping.
14. **[Create the Main Font Resource for HINS Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_the_main_font_resource_for_hins_winter22_360322.htm&release=264.0.0&type=5)**  
    When you create PDF files from documents, you must set up the fonts for the conversion.
15. **[Optional: Set Up the Contract State Model for HINS Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional_set_up_the_contract_state_model_for_hins_winter22_360344.htm&release=264.0.0&type=5)**  
    If you want to use the contract state model, you must enable the state model trigger and import the contract state model static resources.
16. **[Optional: Set Up DocuSign Functionality for HINS Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalset_up_docusign_functionality_for_hins_winter22_360396.htm&release=264.0.0&type=5)**  
    To use DocuSign functionality for documents generated from the contracts object, you must complete these steps to set up DocuSign functionality.
17. **[Optional: Configure DocuSign Values for Setup Tab using Named Credentials for HINS Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalconfigure_docusign_values_for_setup_tab_using_named_credentials_forhins_winter22_360528.htm&release=264.0.0&type=5)**  
    If Omnistudio Perm is enabled in your org, configure DocuSign values for setup tab using named credentials.
18. **[Optional: Group Sales Terms in Attribute Category for HINS Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalgroup_sales_terms_in_attribute_category_for_hins_winter22_360618.htm&release=264.0.0&type=5)**  
    You can group all your Sales Terms under one attribute category. This procedure is recommended if you want to keep all your sales contract terms under one attribute category for reporting purposes.
19. **[Optional: Set the Contract Line Item Trigger for HINS Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalset_the_contract_line_item_trigger_for_hins_winter22_360652.htm&release=264.0.0&type=5)**  
    If the contract line item trigger is off, contract line items can have different Start date and End date values than the contract. If the contract line item trigger is on, contract line items automatically have the same Start Date and End date as the contract.