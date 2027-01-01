---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 654e699e82b6f8aa1e1f0b8f6403de7313cf00089325d8b11ab116200b8d23e3
title: Post-Install Steps for Vlocity Contract Lifecycle Management for ​Salesforce Industries Communications, Media, and Energy Winter '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_post_install_clm_cme_winter_22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_post_install_clm_cme_winter_22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfc80c22fd51a773bd9840aca31713a55d93c1621d163a07ce6c66319f3f3d4f
description: Before you begin the post-install steps for Vlocity Contract Lifecycle Management, you must install the Vlocity Communications, Media, and Energy (CME) managed package and complete the CME post-install steps.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Post-Install Steps for Vlocity Contract Lifecycle Management for ​Salesforce Industries Communications, Media, and Energy Winter '22

Before you begin the post-install steps for Vlocity Contract Lifecycle Management, you must install the Vlocity Communications, Media, and Energy (CME) managed package and complete the CME post-install steps.

Here's detailed information on each post-install step for Vlocity Contract Lifecycle Management.

1. **[Install and Activate Vlocity Templates for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_install_and_activate_vlocity_templates_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    You must install the necessary Vlocity templates, if they haven't been installed already in order to generate documents.
2. **[Verify the Document Template Picklist for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_verify_the_document_template_picklist_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    Most likely you already have document template picklist set up with these values. From the type column check to make sure that you do have the appropriate picklist values configured, and if not add them.
3. **[Create the Main Font Resource for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_the_main_font_resource_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    When you create PDF files from documents, you must set up the fonts for the conversion.
4. **[Import and Activate DocumentTemplateTest for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_import_and_activate_documenttemplatetest_for_cme_winter__22_2.htm&release=264.0.0&type=5)**  
    Install and activate the Generic Document Generation Omniscript, and the Omnistudio Data Mappers and Vlocity Action used in the Omniscript.
5. **[Install and Activate Other Sample Omniscripts for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_install_and_activate_other_sample_omniscripts_for_cme_winter__22_2.htm&release=264.0.0&type=5)**  
    Install and activate other sample Omniscript datapacks, DocGenerationSample, DocGenerationSampleLwc, AsyncQuoteToContractSample, and UpdateDeleteContractSample.
6. **[Set Up the Salesforce Remote Site Setting for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_the_salesforce_remote_site_setting_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    You must complete this procedure to add these SFDC remote sites for your org: domain.my.salesforce.com, domain.visualforce.com, and domain.lightning.force.com.
7. **[Add Setting to CPQ Configuration Setup for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_setting_to_cpq_configuration_setup_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    You must add the custom setting SaveProductAttribMetadataCache to the CPQ configuration and set the value to true.
8. **[Run the Interface Implementation Maintenance Job for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_run_the_interface_implementation_maintenance_job_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    You must run the Interface Implementation Maintenance job and verify that the Active Implementation Class is TelcoUpdateFrameContract.
9. **[Assign Vlocity Layouts to the System Administrator Profile for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_assign_vlocity_layouts_to_the_system_administrator_profile_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    Assign the Sample Contract With Action Bar (Vlocity Telecommunication Service) Layout to your system administrator profile.
10. **[Optional: Group Sales Terms in Attribute Category for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__group_sales_terms_in_attribute_category_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    You can group all your sales terms under one attribute category. This procedure is recommended if you want to keep all your sales contract terms under one attribute category for reporting purposes.
11. **[Create the Default Contract Type for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_the_default_contract_type_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    Use this statement in the developer console to create a default contract type.
12. **[Verify the Correct Settings in the Default Contract Type for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_verify_the_correct_settings_in_the_default_contract_type_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    You probably have these settings already available, but verify that the default contract type have the correct settings using this procedure.
13. **[Add Visualforce Page to Contract Type for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_visualforce_page_to_contract_type_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    Add a contract terms section to the Default contract type by editing the layout.
14. **[Install Vlocity CLM Contract Cards for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_install_vlocity_clm_contract_cards_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    Import and activate the cards you use for Vlocity CLM.
15. **[Import Vlocity Actions for Vlocity CLM for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_import_vlocity_actions_for_vlocity_clm_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    Import and activate the Vlocity actions you use for Vlocity CLM.
16. **[Import Vlocity Actions for Contract Discounts for Frame Agreements for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_import_vlocity_actions_for_contract_discounts_for_frame_agreements_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    Import and activate the Vlocity actions you use for frame agreements.
17. **[Add Contract Status Picklist Values for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_contract_status_picklist_values_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    You probably have these picklist values already added, but verify the contract status picklist values using this procedure.
18. **[Verify Global Auto Number Settings Values for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_verify_global_auto_number_settings_values_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    You probably have this custom setting already set up, but verify the global auto number setting values using this procedure.
19. **[Map Fields for General Terms for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_map_fields_for_general_terms_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    Use the field mapper to set up fields for general terms.
20. **[Optional: Set Up the Contract State Model for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__set_up_the_contract_state_model_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    If you want to use the contract state model, you must enable the state model trigger and import the contract state model static resources.
21. **[Optional: Set the Contract Line Item Trigger for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__set_the_contract_line_item_trigger_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    If the contract line item trigger is off, contract line items can have different start date and end date values than the contract. If the contract line item trigger is on, contract line items automatically have the same Start Date and End date as the contract.
22. **[Optional: Set Up DocuSign Functionality for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__set_up_docusign_functionality_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    To use DocuSign functionality for documents generated from the contracts object, you must complete these steps to set up DocuSign functionality.
23. **[Optional: Set Up Partner Communities for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__set_up_partner_communities_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    You can set up your partner community user to access the same CLM functionality as your internal end users.
24. **[Optional: Set Up Guest Users for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__set_up_guest_users_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    For guest users to use an Omniscript that generates documents for opportunities, quotes, orders, or contracts, you must complete additional setup tasks and configuration of the Omniscript.