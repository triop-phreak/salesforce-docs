---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3bfc99f97ad6d19c22fd295dd3aa6c5c242e60da2f229ba7a9b7e5ef2c15882
title: Post-Install Steps for Contract Lifecycle Management for ​Salesforce Industries Communications, Media, and Energy Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_post_install_for_vclm_for_cme_spring22_105179.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_post_install_for_vclm_for_cme_spring22_105179.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 743d1a44a8b1b5b41b7f524b036239863ecef65499c798e2dcfe96a61e4dfe92
description: Before you begin the post-install steps for Contract Lifecycle Management, you must install the Salesforce Industries Communications, Media, and Energy (CME) managed package and complete the CME post-install steps.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Post-Install Steps for Contract Lifecycle Management for ​Salesforce Industries Communications, Media, and Energy Spring '22

Before you begin the post-install steps for Contract Lifecycle Management, you must install the Salesforce Industries Communications, Media, and Energy (CME) managed package and complete the CME post-install steps.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

You can use the Vlocity Installation Assistant to guide you through all the required post-install or post-upgrade steps. See Vlocity Installation Assistant.

If you don't choose to use the Vlocity Installation Assistant, you can follow the steps in the following procedure to configure your installation or upgrade manually. However, Vlocity recommends that you use the Installation Assistant.

- Optional: OmniStudio Permission Enabled
    
    If the OmniStudio Perm is enabled in your org, then you need to configure these three settings.
    
    - [Optional: RollbackDRChanges Setting for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__rollbackdrchanges_setting_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5 "If the OmniStudio Perm is enabled in your org, then you need to configure the RollbackDRChanges setting. With the RollbackDRChanges value set to true, while generating the document, the OmniScript pulls the Omnistudio Data Mapper Transform values and maps the tokens with actual data in the document template.")
    - [Optional: EnableLegacyOmniScriptDesignerForLWC Setting for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__enablelegacyomniscriptdesignerforlwc_setting_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5 "If the OmniStudio Perm is enabled in your org, then you need to configure the EnableLegacyOmniScriptDesignerForLWC setting to activate the latest Generic Document Generation OmniScript.")
    - [Optional: ShowLegacyOmniStudioUi Setting for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__showlegacyomnistudioui_setting_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5 "If the OmniStudio Perm is enabled in your org, then you need to configure the ShowLegacyOmniStudioUi setting to install CLM Contract Cards successfully.")
- Vlocity Templates and Document Templates
    
    - [Create the Vlocity Document Template Library for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_create_the_vlocity_document_template_library_for_cme_spring__22.htm&release=264.0.0&type=5 "You must create a Vlocity Document Template library to store the document templates that you create.")
    - [Install and Activate Vlocity Templates for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_install_and_activate_vlocity_templates_for_cme_spring__22_2.htm&release=264.0.0&type=5 "You must install the necessary Vlocity templates, if they haven't been installed already in order to generate documents.")
    - [Verify the Document Template Picklist for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_verify_the_document_template_picklist_for_cme_spring__22.htm&release=264.0.0&type=5 "Most likely you already have document template picklist set up with these values. From the type column check to make sure that you do have the appropriate picklist values configured, and if not add them.")
    - [Create the Main Font Resource for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_create_the_main_font_resource_for_cme_spring__22.htm&release=264.0.0&type=5 "When you create PDF files from documents, you must set up the fonts for the conversion.")
- Vlocity OmniScripts
    
    - [Import and Activate DocumentTemplateTest for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_import_and_activate_documenttemplatetest_for_cme_spring__22.htm&release=264.0.0&type=5 "Install and activate the Generic Document Generation OmniScript, and the Omnistudio Data Mappers and Vlocity Action used in the OmniScript.")
    - [Install and Activate Other Sample OmniScripts for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_install_and_activate_other_sample_omniscripts_for_cme_spring__22_2.htm&release=264.0.0&type=5 "Install and activate other sample OmniScript datapacks, DocGenerationSample, DocGenerationSampleLwc, AsyncQuoteToContractSample, and UpdateDeleteContractSample.")
- System Administration
    
    - [Set Up the Salesforce Remote Site Setting for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_the_salesforce_remote_site_setting_for_cme_spring__22.htm&release=264.0.0&type=5 "You must complete this procedure to add these SFDC remote sites for your org: domain.my.salesforce.com, domain.visualforce.com, and domain.lighting.force.com.")
    - [Add Setting to CPQ Configuration Setup for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_add_setting_to_cpq_configuration_setup_for_cme_spring__22.htm&release=264.0.0&type=5 "You must add the custom setting SaveProductAttribMetadataCache to the CPQ configuration and set the value to true.")
    - [Run the Interface Implementation Maintenance Job for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_run_the_interface_implementation_maintenance_job_for_cme_spring__22.htm&release=264.0.0&type=5 "You must run the Interface Implementation Maintenance job and verify that the Active Implementation Class is TelcoUpdateFrameContract.")
    - [Assign Vlocity Layouts to the System Administrator Profile for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_assign_vlocity_layouts_to_the_system_administrator_profile_for_cme_spring__22.htm&release=264.0.0&type=5 "Assign the Sample Contract With Action Bar (Vlocity Telecommunication Service) Layout to your system administrator profile.")
    - [Optional: Group Sales Terms in Attribute Category for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__group_sales_terms_in_attribute_category_for_cme_spring__22.htm&release=264.0.0&type=5 "You can group all your Sales Terms under one attribute category. This procedure is recommended if you want to keep all your sales contract terms under one attribute category for reporting purposes.")
- Contract Type
    
    - [Create the Default Contract Type for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_create_the_default_contract_type_for_cme_spring__22.htm&release=264.0.0&type=5 "Use the following statement in the developer console to create a default contract type.")
    - [Verify the Correct Settings in the Default Contract Type for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_verify_the_correct_settings_in_the_default_contract_type_for_cme_spring__22.htm&release=264.0.0&type=5 "You probably have these settings already available, but verify that the default contract type have the correct settings using this procedure.")
    - [Add Visualforce Page to Contract Type for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_add_visualforce_page_to_contract_type_for_cme_spring__22.htm&release=264.0.0&type=5 "Add a Contract Terms section to the Default contract type by editing the layout.")
- Contracts Page
    
    - [Install CLM Contract Cards for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_install_vlocity_clm_contract_cards_for_cme_spring__22.htm&release=264.0.0&type=5 "Import and activate the cards you use for CLM.")
    - [Import Vlocity Actions for CLM for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_import_vlocity_actions_for_vlocity_clm_for_cme_spring__22.htm&release=264.0.0&type=5 "Import and activate the Vlocity actions you use for CLM.")
    - [Import Vlocity Actions for Contract Discounts for Frame Agreements for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_import_vlocity_actions_for_contract_discounts_for_frame_agreements_for_cme_spring__22.htm&release=264.0.0&type=5 "Import and activate the Vlocity actions you use for frame agreements using DP_CUSTOM_Frame_Contracts file..")
    - [Add Contract Status Picklist Values for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_add_contract_status_picklist_values_for_cme_spring__22.htm&release=264.0.0&type=5 "You probably have these picklist values already added, but verify the contract status picklist values using this procedure.")
- General Terms
    
    - [Verify Global Auto Number Settings Values for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_verify_global_auto_number_settings_values_for_cme_spring__22.htm&release=264.0.0&type=5 "You probably have this custom setting already set up, but verify the global auto number setting values using this procedure.")
    - [Map Fields for General Terms for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_map_fields_for_general_terms_for_cme_spring__22_2.htm&release=264.0.0&type=5 "Use the field mapper to set up fields for general terms.")
- Optional Setup Tasks
    
    - [Optional: Set Up the Contract State Model for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__set_up_the_contract_state_model_for_cme_spring__22.htm&language=en_US)
    - [Optional: Set the Contract Line Item Trigger for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__set_the_contract_line_item_trigger_for_cme_spring__22.htm&release=264.0.0&type=5 "If the contract line item trigger is off, contract line items can have different start date and end date values than the contract. If the contract line item trigger is on, contract line items automatically have the same Start Date and End date as the contract.")
    - [Optional: Set Up DocuSign Functionality for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_t_optionalset_up_docusign_functionality_for_cme_spring22_106596.htm&release=264.0.0&type=5 "To use DocuSign functionality for documents generated from the contracts object, you must complete these steps to set up DocuSign functionality.")
    - [Optional: Set Up Partner Communities for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__set_up_partner_communities_for_cme_spring__22.htm&release=264.0.0&type=5 "You can set up your partner community user to access the same CLM functionality as your internal end users. To set up Partner Communities, see Partner Communities Overview.")
    - [Optional: Set Up Guest Users for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__set_up_guest_users_for_cme_spring__22.htm&release=264.0.0&type=5 "For guest users to use an OmniScript that generates documents for opportunities, quotes, orders, or contracts, you must complete additional setup tasks and configuration of the OmniScript. To set up guest users for communities, see Document Generation for Community Guest Users Overview.")
- Permission Sets
    
    - [Assign Permission Set License to User for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_assign_permission_set_license_to_user_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5 "Here's a list of CLM and DocGen permission set licenses that are available for you to assign to your users.")
    - [Additional Set Up for Object Access and Permissions for Permission Sets for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_additional_set_up_for_object_access_and_permissions_for_permission_sets_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5 "In the previous tasks you have assigned a permission set license and associated permission sets to your user. You must perform the additional tasks to gain object access and other permissions for the user.")
    - [Optional: Create CLM and DocGen Sample Permission Sets for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__create_clm_and_docgen_sample_permission_sets_for_cme_spring__22.htm&release=264.0.0&type=5 "You can also optionally deploy and install sample permission sets. The sample permission sets provide object, class, and page access. You can use these samples with either Managed Package Licenses or Permission Set Licenses.")
    - [Optional: Add Sample Permission Set Group to a User Profile for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__add_sample_permission_set_group_to_a_user_profile_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5 "In the previous step, you created the sample permission set groups and sample permission sets in your org. Now you can assign the CLM and DocGen sample permission sets groups or permission sets to your user.")
    - [Optional: Assign the Sample Permission Set to User for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__assign_the_sample_permission_set_to_user_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5 "Instead of assigning a permission set group to your user, you can also add an individual CLM or DocGen sample permission set to your user.")
    - [Optional: Additional Set Up for Sample Permission Sets for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__additional_set_up_for_sample_permission_sets_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5 "In the above tasks you have assigned sample permission set groups and permission sets to your user. You must perform the additional tasks to gain object access and other permissions for the user.")

- **[Optional: RollbackDRChanges Setting for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__rollbackdrchanges_setting_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5)**  
    If the OmniStudio Perm is enabled in your org, then you need to configure the RollbackDRChanges setting. With the RollbackDRChanges value set to true, while generating the document, the OmniScript pulls the Omnistudio Data Mapper Transform values and maps the tokens with actual data in the document template.
- **[Optional: EnableLegacyOmniScriptDesignerForLWC Setting for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__enablelegacyomniscriptdesignerforlwc_setting_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5)**  
    If the OmniStudio Perm is enabled in your org, then you need to configure the EnableLegacyOmniScriptDesignerForLWC setting to activate the latest Generic Document Generation OmniScript.
- **[Optional: ShowLegacyOmniStudioUi Setting for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__showlegacyomnistudioui_setting_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5)**  
    If the OmniStudio Perm is enabled in your org, then you need to configure the ShowLegacyOmniStudioUi setting to install CLM Contract Cards successfully.
- **[Create the Vlocity Document Template Library for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_create_the_vlocity_document_template_library_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    You must create a Vlocity Document Template library to store the document templates that you create.
- **[Install and Activate Vlocity Templates for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_install_and_activate_vlocity_templates_for_cme_spring__22_2.htm&release=264.0.0&type=5)**  
    You must install the necessary Vlocity templates, if they haven't been installed already in order to generate documents.
- **[Verify the Document Template Picklist for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_verify_the_document_template_picklist_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    Most likely you already have document template picklist set up with these values. From the type column check to make sure that you do have the appropriate picklist values configured, and if not add them.
- **[Create the Main Font Resource for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_create_the_main_font_resource_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    When you create PDF files from documents, you must set up the fonts for the conversion.
- **[Import and Activate DocumentTemplateTest for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_import_and_activate_documenttemplatetest_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    Install and activate the Generic Document Generation OmniScript, and the Omnistudio Data Mappers and Vlocity Action used in the OmniScript.
- **[Install and Activate Other Sample OmniScripts for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_install_and_activate_other_sample_omniscripts_for_cme_spring__22_2.htm&release=264.0.0&type=5)**  
    Install and activate other sample OmniScript datapacks, DocGenerationSample, DocGenerationSampleLwc, AsyncQuoteToContractSample, and UpdateDeleteContractSample.
- **[Set Up the Salesforce Remote Site Setting for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_the_salesforce_remote_site_setting_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    You must complete this procedure to add these SFDC remote sites for your org: domain.my.salesforce.com, domain.visualforce.com, and domain.lighting.force.com.
- **[Add Setting to CPQ Configuration Setup for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_add_setting_to_cpq_configuration_setup_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    You must add the custom setting SaveProductAttribMetadataCache to the CPQ configuration and set the value to true.
- **[Run the Interface Implementation Maintenance Job for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_run_the_interface_implementation_maintenance_job_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    You must run the Interface Implementation Maintenance job and verify that the Active Implementation Class is **TelcoUpdateFrameContract**.
- **[Assign Vlocity Layouts to the System Administrator Profile for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_assign_vlocity_layouts_to_the_system_administrator_profile_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    Assign the Sample Contract With Action Bar (Vlocity Telecommunication Service) Layout to your system administrator profile.
- **[Optional: Group Sales Terms in Attribute Category for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__group_sales_terms_in_attribute_category_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    You can group all your Sales Terms under one attribute category. This procedure is recommended if you want to keep all your sales contract terms under one attribute category for reporting purposes.
- **[Create the Default Contract Type for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_create_the_default_contract_type_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    Use the following statement in the developer console to create a default contract type.
- **[Verify the Correct Settings in the Default Contract Type for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_verify_the_correct_settings_in_the_default_contract_type_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    You probably have these settings already available, but verify that the default contract type have the correct settings using this procedure.
- **[Add Visualforce Page to Contract Type for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_add_visualforce_page_to_contract_type_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    Add a Contract Terms section to the Default contract type by editing the layout.
- **[Install CLM Contract Cards for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_install_vlocity_clm_contract_cards_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    Import and activate the cards you use for CLM.
- **[Import Vlocity Actions for CLM for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_import_vlocity_actions_for_vlocity_clm_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    Import and activate the Vlocity actions you use for CLM.
- **[Import Vlocity Actions for Contract Discounts for Frame Agreements for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_import_vlocity_actions_for_contract_discounts_for_frame_agreements_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    Import and activate the Vlocity actions you use for frame agreements using **DP\_CUSTOM\_Frame\_Contracts** file..
- **[Add Contract Status Picklist Values for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_add_contract_status_picklist_values_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    You probably have these picklist values already added, but verify the contract status picklist values using this procedure.
- **[Verify Global Auto Number Settings Values for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_verify_global_auto_number_settings_values_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    You probably have this custom setting already set up, but verify the global auto number setting values using this procedure.
- **[Map Fields for General Terms for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_map_fields_for_general_terms_for_cme_spring__22_2.htm&release=264.0.0&type=5)**  
    Use the field mapper to set up fields for general terms.
- **[Optional: Set Up the Contract State Model for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.optional__set_up_the_contract_state_model_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    If you want to use the contract state model, you must enable the state model trigger and import the contract state model static resources.
- **[Optional: Set the Contract Line Item Trigger for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__set_the_contract_line_item_trigger_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    If the contract line item trigger is off, contract line items can have different start date and end date values than the contract. If the contract line item trigger is on, contract line items automatically have the same Start Date and End date as the contract.
- **[Optional: Set Up DocuSign Functionality for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_t_optionalset_up_docusign_functionality_for_cme_spring22_106596.htm&release=264.0.0&type=5)**  
    To use DocuSign functionality for documents generated from the contracts object, you must complete these steps to set up DocuSign functionality.
- **[Optional: Configure DocuSign Values for Setup Tab from Vlocity DocuSign Setup for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__configure_docusign_values_for_setup_tab_from_vlocity_docusign_setup_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    If OmniStudio Perm is not enabled in your org, configure DocuSign values for setup tab from Vlocity DocuSign Setup.
- **[Optional: Configure DocuSign Values for Setup Tab using Named Credentials for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__configure_docusign_values_for_setup_tab_using_named_credentials_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    If OmniStudio Perm is enabled in your org, configure DocuSign values for setup tab using named credentials.
- **[Optional: Set Up Partner Communities for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__set_up_partner_communities_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    You can set up your partner community user to access the same CLM functionality as your internal end users. To set up Partner Communities, see Partner Communities Overview.
- **[Optional: Set Up Guest Users for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__set_up_guest_users_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    For guest users to use an OmniScript that generates documents for opportunities, quotes, orders, or contracts, you must complete additional setup tasks and configuration of the OmniScript. To set up guest users for communities, see Document Generation for Community Guest Users Overview.
- **[Assign Permission Set License to User for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_assign_permission_set_license_to_user_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5)**  
    Here's a list of CLM and DocGen permission set licenses that are available for you to assign to your users.
- **[Additional Set Up for Object Access and Permissions for Permission Sets for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_additional_set_up_for_object_access_and_permissions_for_permission_sets_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5)**  
    In the previous tasks you have assigned a permission set license and associated permission sets to your user. You must perform the additional tasks to gain object access and other permissions for the user.
- **[Optional: Create CLM and DocGen Sample Permission Sets for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__create_clm_and_docgen_sample_permission_sets_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    You can also optionally deploy and install sample permission sets. The sample permission sets provide object, class, and page access. You can use these samples with either Managed Package Licenses or Permission Set Licenses.
- **[Optional: Add Sample Permission Set Group to a User Profile for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__add_sample_permission_set_group_to_a_user_profile_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5)**  
    In the previous step, you created the sample permission set groups and sample permission sets in your org. Now you can assign the CLM and DocGen sample permission sets groups or permission sets to your user.
- **[Optional: Assign the Sample Permission Set to User for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__assign_the_sample_permission_set_to_user_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5)**  
    Instead of assigning a permission set group to your user, you can also add an individual CLM or DocGen sample permission set to your user.
- **[Optional: Additional Set Up for Sample Permission Sets for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__additional_set_up_for_sample_permission_sets_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5)**  
    In the above tasks you have assigned sample permission set groups and permission sets to your user. You must perform the additional tasks to gain object access and other permissions for the user.