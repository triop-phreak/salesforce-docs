---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 352e80b0d5aefae073d6a2ddd50f66435ce4eba3c8dcdaccc2da766ebca90136
title: Post-Install Steps for Vlocity Contract Lifecycle Management for ​Salesforce Industries Communications, Media, and Energy Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_post_install_clm_cme_winter23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_post_install_clm_cme_winter23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47a08e065c9c766822827fa941dea2d77de70a8d54118939848966134c242f26
description: Before you begin the post-install steps for Vlocity Contract Lifecycle Management, you must install the Vlocity Communications, Media, and Energy (CME) managed package and complete the CME post-install steps.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Post-Install Steps for Vlocity Contract Lifecycle Management for ​Salesforce Industries Communications, Media, and Energy Winter '23 and Later Releases

Before you begin the post-install steps for Vlocity Contract Lifecycle Management, you must install the Vlocity Communications, Media, and Energy (CME) managed package and complete the CME post-install steps.

Here's detailed information on each post-install step for Vlocity Contract Lifecycle Management.

1. **[Optional: RollbackDRChanges Setting for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__rollbackdrchanges_setting_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    If the Omnistudio Perm is enabled in your org, then you need to configure the RollbackDRChanges setting. With the RollbackDRChanges value set to true, while generating the document, the Omniscript pulls the Omnistudio Data Mapper Transform values and maps the tokens with actual data in the document template.
2. **[Optional: EnableLegacyOmniscriptDesignerForLWC Setting for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__enablelegacyomniscriptdesignerforlwc_setting_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    If the Omnistudio Perm is enabled in your org, then you need to configure the EnableLegacyOmniscriptDesignerForLWC setting to activate the latest Generic Document Generation Omniscript.
3. **[Optional: ShowLegacyOmniStudioUi Setting for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__showlegacyomnistudioui_setting_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    If the Omnistudio Perm is enabled in your org, then you need to configure the ShowLegacyOmniStudioUi setting to install Vlocity CLM Contract Cards successfully.
4. **[Create the Vlocity Document Template Library for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_the_vlocity_document_template_library_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    You must create a Vlocity Document Template library to store the document templates that you create.
5. **[Install and Activate Vlocity Templates for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_install_and_activate_vlocity_templates_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    You must install the necessary Vlocity templates in order to generate documents.
6. **[Verify the Document Template Picklist for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_verify_the_document_template_picklist_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    Most likely you already have document template picklist set up with these values. From the type column check to make sure that you do have the appropriate picklist values configured, and if not add them.
7. **[Create the Main Font Resource for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_the_main_font_resource_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    When you create PDF files from documents, you must set up the fonts for the conversion.
8. **[Import and Activate DocumentTemplateTest for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_import_and_activate_documenttemplatetest_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    Install and activate the Generic Document Generation Omniscript, and the Omnistudio Data Mappers and Vlocity Action used in the Omniscript.
9. **[Install and Activate Other Sample Omniscripts for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pi_install_and_activate_other_sample_omniscripts_for_cme_winter_23.htm&release=264.0.0&type=5)**  
    Install and activate other sample Omniscript datapacks, DocGenerationSample, DocGenerationSampleLwc, AsyncQuoteToContractSample, and UpdateDeleteContractSample.
10. **[Set Up the Salesforce Remote Site Setting for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_the_salesforce_remote_site_setting_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    You must complete this procedure to add these SFDC remote sites for your org: domain.my.salesforce.com, domain.visualforce.com, and domain.lightning.force.com.
11. **[Add Setting to CPQ Configuration Setup for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_setting_to_cpq_configuration_setup_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    You must add the custom setting SaveProductAttribMetadataCache to the CPQ configuration and set the value to true.
12. **[Run the Interface Implementation Maintenance Job for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_run_the_interface_implementation_maintenance_job_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    You must run the Interface Implementation Maintenance job and verify that the Active Implementation Class is **TelcoUpdateFrameContract**.
13. **[Assign Vlocity Layouts to the System Administrator Profile for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_assign_vlocity_layouts_to_the_system_administrator_profile_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    Assign the Sample Contract With Action Bar (Vlocity Telecommunication Service) Layout to your system administrator profile.
14. **[Optional: Group Sales Terms in Attribute Category for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__group_sales_terms_in_attribute_category_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    You can group all your Sales Terms under one attribute category. This procedure is recommended if you want to keep all your sales contract terms under one attribute category for reporting purposes.
15. **[Create the Default Contract Type for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_the_default_contract_type_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    Use the following statement in the developer console to create a default contract type.
16. **[Verify the Correct Settings in the Default Contract Type for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_verify_the_correct_settings_in_the_default_contract_type_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    You probably have these settings already available, but verify that the default contract type have the correct settings using this procedure.
17. **[Add Visualforce Page to Contract Type for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_visualforce_page_to_contract_type_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    Add a Contract Terms section to the Default contract type by editing the layout.
18. **[Install Vlocity CLM Contract Cards for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_install_vlocity_clm_contract_cards_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    Import and activate the cards you use for Vlocity CLM.
19. **[Import Vlocity Actions for Vlocity CLM for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_import_vlocity_actions_for_vlocity_clm_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    Import and activate the Vlocity actions you use for Vlocity CLM.
20. **[Import Vlocity Actions for Contract Discounts for Frame Agreements for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_import_vlocity_actions_for_contract_discounts_for_frame_agreements_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    Import and activate the Vlocity actions you use for frame agreements using **DP\_CUSTOM\_Frame\_Contracts** file..
21. **[Add Contract Status Picklist Values for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_contract_status_picklist_values_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    You probably have these picklist values already added, but verify the contract status picklist values using this procedure.
22. **[Verify Global Auto Number Settings Values for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_verify_global_auto_number_settings_values_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    You probably have this custom setting already set up, but verify the global auto number setting values using this procedure.
23. **[Map Fields for General Terms for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pi_map_fields_for_general_terms_for_cme_winter_23.htm&release=264.0.0&type=5)**  
    Use the field mapper to set up fields for general terms.
24. **[Optional: Set Up the Contract State Model for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__set_up_the_contract_state_model_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    If you want to use the contract state model, you must enable the state model trigger and import the contract state model static resources.
25. **[Optional: Set the Contract Line Item Trigger for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__set_the_contract_line_item_trigger_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    If the contract line item trigger is off, contract line items can have different start date and end date values than the contract. If the contract line item trigger is on, contract line items automatically have the same Start Date and End date as the contract.
26. **[Optional: Set Up DocuSign Functionality for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalset_up_docusign_functionality_for_cme_winter_23.htm&release=264.0.0&type=5)**  
    To use DocuSign functionality for documents generated from the contracts object, you must complete these steps to set up DocuSign functionality.
27. **[Optional: Set Up Partner Communities for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__set_up_partner_communities_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    You can set up your partner community user to access the same CLM functionality as your internal end users.
28. **[Optional: Set Up Guest Users for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__set_up_guest_users_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    For guest users to use an Omniscript that generates documents for opportunities, quotes, orders, or contracts, you must complete additional setup tasks and configuration of the Omniscript.
29. **[Assign Permission Set License to User for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_assign_permission_set_license_to_user_for_cme_winter_23.htm&release=264.0.0&type=5)**  
    Here's a list of CLM and DocGen permission set licenses that are available for you to assign to your users.
30. **[Assign the Permission Set Associated with the Permission Set License to User for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_assign_the_permission_set_associated_with_the_permission_set_license_to_user_for_cme_winter_23.htm&release=264.0.0&type=5)**  
    Once you have assigned a permission set license to a user, you have to assign the associated permission set to the user.
31. **[Additional Set Up for Object Access and Permissions for Permission Sets for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_additional_set_up_for_object_access_and_permissions_for_permission_sets_for_cme_winter_23.htm&release=264.0.0&type=5)**  
    In the previous tasks you have assigned a permission set license and associated permission sets to your user. You must perform the additional tasks to gain object access and other permissions for the user.
32. **[Optional: Create CLM and DocGen Sample Permission Sets for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__create_clm_and_docgen_sample_permission_sets_for_cme_winter_23.htm&release=264.0.0&type=5)**  
    You can also optionally deploy and install sample permission sets. The sample permission sets provide object, class, and page access. You can use these samples with either Managed Package Licenses or Permission Set Licenses.
33. **[Optional: Add Sample Permission Set Group to a User Profile for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__add_sample_permission_set_group_to_a_user_profile_for_cme_winter_23.htm&release=264.0.0&type=5)**  
    In the previous step, you created the sample permission set groups and sample permission sets in your org. Now you can assign the CLM and DocGen sample permission sets groups or permission sets to your user.
34. **[Optional: Assign the Sample Permission Set to User for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__assign_the_sample_permission_set_to_user_for_cme_winter_23.htm&release=264.0.0&type=5)**  
    Instead of assigning a permission set group to your user, you can also add an individual CLM or DocGen sample permission set to your user.
35. **[Optional: Additional Set Up for Sample Permission Sets for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__additional_set_up_for_sample_permission_sets_for_cme_winter_23.htm&release=264.0.0&type=5)**  
    In the earlier tasks you have assigned sample permission set groups and permission sets to your user. You must perform the additional tasks to gain object access and other permissions for the user.
36. **[Optional: Append Space Between Paragraphs in the Generated Document](https://help.salesforce.com/s/articleView?id=ind.v_contracts_append_space_between_paragraphs_in_the_generated_document.htm&release=264.0.0&type=5)**  
    In Vlocity Web Templates, you can now append space between paragraphs in the generated DOCX and PDF documents.