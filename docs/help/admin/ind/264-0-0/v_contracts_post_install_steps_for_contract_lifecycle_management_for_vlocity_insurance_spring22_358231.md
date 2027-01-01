---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bb92f30afa311b41d7d667a6d436daa076efaf66927f371c8342c90401c241e
title: Post-Install Steps for Contract Lifecycle Management for Vlocity Insurance Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_post_install_steps_for_contract_lifecycle_management_for_vlocity_insurance_spring22_358231.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_post_install_steps_for_contract_lifecycle_management_for_vlocity_insurance_spring22_358231.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 038c0eff7bf3e0daa2485b267bc8e584d3331200877eb890f014d389add524d4
description: To complete the installation for Vlocity CLM, complete these procedures.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Post-Install Steps for Contract Lifecycle Management for Vlocity Insurance Spring '22

To complete the installation for Vlocity CLM, complete these procedures.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

You can use the Vlocity Installation Assistant to guide you through all the required post-install steps. You must select the following filters:

1. Frequency: First Install
2. Feature: CLM, \[Optional\] CLM
3. Status: Not Started, In Progress, Complete, Failed

If you don't choose to use the Vlocity Installation Assistant, you can follow the steps in the following procedure to configure your installation manually. However, Vlocity recommends that you use the Installation Assistant.

1. **[Create the Vlocity Document Template Library for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_the_vlocity_document_template_library_for_hins_spring22_358350.htm&release=264.0.0&type=5)**  
    You must create a Vlocity Document Template library to store the document templates that you create.
2. **[Optional: RollbackDRChanges Setting for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalrollbackdrchanges_setting_for_hins_spring22_358395.htm&release=264.0.0&type=5)**  
    If the Omnistudio Perm is enabled in your org, then you need to configure the RollbackDRChanges setting. With the RollbackDRChanges value set to true, while generating the document, the Omniscript pulls the Omnistudio Data Mapper Transform values and maps the tokens with actual data in the document template.
3. **[Optional: EnableLegacyOmniscriptDesignerForLWC Setting for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalenablelegacyomniscriptdesignerforlwc_setting_for_hins_spring22_358425.htm&release=264.0.0&type=5)**  
    If the Omnistudio Perm is enabled in your org, then you need to configure the EnableLegacyOmniscriptDesignerForLWC setting to activate the latest Generic Document Generation Omniscript.
4. **[Optional: ShowLegacyOmniStudioUi Setting for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalshowlegacyomnistudioui_setting_for_hins_spring22_358454.htm&release=264.0.0&type=5)**  
    If the Omnistudio Perm is enabled in your org, then you need to configure the ShowLegacyOmniStudioUi setting to install Vlocity CLM Contract Cards successfully.
5. **[Install and Activate Vlocity Templates for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_install_and_activate_vlocity_templates_for_hins_spring22_358483.htm&release=264.0.0&type=5)**  
    You must install the necessary Vlocity templates, if they haven't been installed already in order to generate documents.
6. **[Import and Activate the DocumentTemplateTest DataPack for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_import_and_activate_the_documenttemplatetest_datapack_for_hins_spring22_358504.htm&release=264.0.0&type=5)**  
    Install and activate the Generic Document Generation Omniscript, and the Omnistudio Data Mappers and Vlocity Action used in the Omniscript.
7. **[Activate the Latest Generic Document Generation Omniscript for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_activate_the_latest_generic_document_generation_omniscript_for_hins_spring22_358562.htm&release=264.0.0&type=5)**  
    You activate the latest Generic Document Generation Omniscript by deactivating and then reactivating it.
8. **[Install and Activate Other Sample Omniscripts for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_install_and_activate_other_sample_omniscripts_for_hins_spring22_358577.htm&release=264.0.0&type=5)**  
    Install and activate other sample Omniscript datapacks, DocGenerationSample, and DocGenerationSampleLwc.
9. **[Verify the Document Template Picklist for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_verify_the_document_template_picklist_for_hins_spring22_358605.htm&release=264.0.0&type=5)**  
    Most likely you already have document template picklist set up with these values. From the type column check to make sure that you do have the appropriate picklist values configured, and if not add them.
10. **[Create Default Contract Type for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_default_contract_type_for_hins_spring22_358632.htm&release=264.0.0&type=5)**  
    Use the following statement in the developer console to create a default contract type.
11. **[Verify Correct Settings in the Default Contract Type for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_verify_correct_settings_in_the_default_contract_type_for_hins_spring22_358656.htm&release=264.0.0&type=5)**  
    You probably have these settings already available, but verify that the default contract type have the correct settings using this procedure.
12. **[Install Vlocity CLM Contract Cards for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_install_vlocity_clm_contract_cards_for_hins_spring22_358742.htm&release=264.0.0&type=5)**  
    Import and activate the cards you use for Vlocity CLM.
13. **[Import Vlocity Actions for Vlocity CLM for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_import_vlocity_actions_for_vlocity_clm_for_hins_spring22_358762.htm&release=264.0.0&type=5)**  
    Import and activate the Vlocity actions you use for Vlocity CLM.
14. **[Add Contract Status Picklist Values for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_contract_status_picklist_values_for_hins_spring22_358850.htm&release=264.0.0&type=5)**  
    You probably have these picklist values already added, but verify the contract status picklist values using this procedure.
15. **[Add VisualForce Page to Contract Type for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_visualforce_page_to_contract_type_for_hins_spring22_358977.htm&release=264.0.0&type=5)**  
    Add a contract terms section to the default contract type by editing the layout.
16. **[Map Fields for General Terms for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_map_fields_for_general_terms_for_hins_spring22_359018.htm&release=264.0.0&type=5)**  
    To select general terms in contracts, you must set up the field mapping.
17. **[Create the Main Font Resource for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_the_main_font_resource_for_hins_spring22_359066.htm&release=264.0.0&type=5)**  
    When you create PDF files from documents, you must set up the fonts for the conversion.
18. **[Optional: Set Up the Contract State Model for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional_set_up_the_contract_state_model_for_hins_spring22_359088.htm&release=264.0.0&type=5)**  
    If you want to use the contract state model, you must enable the state model trigger and import the contract state model static resources.
19. **[Optional: Set Up DocuSign Functionality for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalset_up_docusign_functionality_for_hins_spring22_359140.htm&release=264.0.0&type=5)**  
    To use DocuSign functionality for documents generated from the contracts object, you must complete these steps to set up DocuSign.
20. **[Optional: Configure DocuSign Values for Setup Tab using Named Credentials for HINS Spring '22 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__configure_docusign_values_for_setup_tab_using_named_credentials_for_hins_spring__22.htm&release=264.0.0&type=5)**  
    If Omnistudio Perm is enabled in your org, configure DocuSign values for setup tab using named credentials.
21. **[Optional: Group Sales Terms in Attribute Category for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalgroup_sales_terms_in_attribute_category_for_hins_spring22_359362.htm&release=264.0.0&type=5)**  
    You can group all your Sales Terms under one attribute category. This procedure is recommended if you want to keep all your sales contract terms under one attribute category for reporting purposes.
22. **[Optional: Set the Contract Line Item Trigger for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalset_the_contract_line_item_trigger_for_hins_spring22_359396.htm&release=264.0.0&type=5)**  
    If the contract line item trigger is off, contract line items can have different start date and end date values than the contract. If the contract line item trigger is on, contract line items automatically have the same Start Date and End date as the contract.
23. **[Assign Permission Set License to User for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_assign_permission_set_license_to_user_for_hins_spring22_359424.htm&release=264.0.0&type=5)**  
    Here's a list of CLM and DocGen permission set licenses that are available for you to assign to your users.
24. **[Assign the Permission Set Associated with the Permission Set License to User for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_assign_the_permission_set_associated_with_the_permission_set_license_to_userfor_hins_spring22_359457.htm&release=264.0.0&type=5)**  
    Once you have assigned a permission set license to a user, you have to assign the associated permission set to the user.
25. **[Additional Set Up For Object Access and Permissions for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_additional_set_up_for_object_access_and_permissions_for_hins_spring22_359495.htm&release=264.0.0&type=5)**  
    In the previous tasks you have assigned a permission set license and associated permission sets to your user. You must perform the additional tasks to gain object access and other permissions for the user.
26. **[Optional: Create CLM and DocGen Sample Permission Sets for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__create_clm_and_docgen_sample_permission_sets_for_hins_spring__22.htm&release=264.0.0&type=5)**  
    You can also optionally deploy and install sample permission sets. The sample permission sets provide object, class, and page access. You can use these samples with either Managed Package Licenses or Permission Set Licenses.
27. **[Optional: Assign the Sample Permission Set to User for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalassign_the_sample_permission_set_to_user_for_hins_spring22_359553.htm&release=264.0.0&type=5)**  
    In the previous step, you created the sample permission sets in your org, now you can add the sample permission sets to your user.
28. **[Optional: Additional Set Up for Sample Permission Sets for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__additional_set_up_for_sample_permission_sets_for_hins_spring__22.htm&release=264.0.0&type=5)**  
    In the previous tasks you have assigned sample permission sets to your user. You must perform the additional tasks to gain object access and other permissions for the user.