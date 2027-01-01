---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 705d92e7cd2d332580951f774fd7f79226dcdc2d92c987673cccf5d61b06e613
title: Post-Upgrade Steps for Contract Lifecycle Management for Salesforce Industries Communications, Media, and Energy Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_post_upgrade_for_vclm_for_cme_spring__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_post_upgrade_for_vclm_for_cme_spring__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc632f5279f384bda101cdb5d8c2f48d5b46c77ee8f1f08960550ad77ad95aca
description: To complete the upgrade for CLM for ​Salesforce Industries Communications, Media, and Energy for Spring '22, complete these procedures.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Post-Upgrade Steps for Contract Lifecycle Management for Salesforce Industries Communications, Media, and Energy Spring '22

To complete the upgrade for CLM for ​Salesforce Industries Communications, Media, and Energy for Spring '22, complete these procedures.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

You can use the Vlocity Installation Assistant to guide you through all the required post-install or post-upgrade steps. See Vlocity Installation Assistant.

If you don't choose to use the Vlocity Installation Assistant, you can follow the steps in the following procedure to configure your installation or upgrade manually. However, Vlocity recommends that you use the Installation Assistant.

- [Install and Activate Vlocity Templates for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_install_and_activate_vlocity_templates_for_cme_spring__22.htm&release=264.0.0&type=5 "You must install the necessary Vlocity templates in order to generate documents.")
- [Create Main Font Resource for PDF Files for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_create_main_font_resource_for_pdf_files_for_cme_spring__22.htm&release=264.0.0&type=5 "Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.")
- [Import and Activate DocumentTemplateTest for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_import_and_activate_documenttemplatetest_for_cme_spring__22_2.htm&release=264.0.0&type=5 "Install and activate the Generic Document Generation OmniScript, and the Omnistudio Data Mapper and Vlocity Action used in the OmniScript.")
- [Install and Activate Other Sample OmniScripts for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_install_and_activate_other_sample_omniscripts_for_cme_spring__22.htm&release=264.0.0&type=5 "Install and activate other sample OmniScript datapacks, DocGenerationSample, DocGenerationSampleLwc, and AsyncQuoteToContractSample.")
- [Activate the Latest Generic Document Generation OmniScript for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_activate_the_latest_generic_document_generation_omniscript_for_cme_spring__22.htm&release=264.0.0&type=5 "You activate the latest Generic Document Generation OmniScript by deactivating and then reactivating it.")
- [Upgrade Custom Settings to Contract Types for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_upgrade_custom_settings_to_contract_types_for_cme_spring__22.htm&release=264.0.0&type=5 "Use the following statement in the developer console to install contract type custom settings for this release.")
- [Vlocity Actions for Frame Agreements for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_vlocity_actions_for_frame_agreements_for_cme_spring__22.htm&release=264.0.0&type=5 "Install and activate the Vlocity actions used for frame agreements using DP_CUSTOM_Frame_Contracts file.")
- [Map Fields for General Terms for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_map_fields_for_general_terms_for_cme_spring__22.htm&release=264.0.0&type=5 "Use the field mapper to set up fields for general terms.")
- [Optional: Partner Communities for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__partner_communities_for_cme_spring__22.htm&release=264.0.0&type=5 "You can set up your partner community user to access the same CLM functionality as your internal end users. .")
- [Optional: Guest Users for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__guest_users_for_cme_spring__22.htm&release=264.0.0&type=5 "For guest users to use an OmniScript that generates documents for opportunities, quotes, orders, or contracts, you must complete additional setup tasks and configuration of the OmniScript. To set up guest users, see Document Generation for Community Guest Users Overview.")
- Optional: Permission Sets
    
    - [Optional: Create CLM and DocGen Sample Permission Sets for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__create_clm_and_docgen_sample_permission_sets_for_cme_spring__22.htm&release=264.0.0&type=5 "You can also optionally deploy and install sample permission sets. The sample permission sets provide object, class, and page access. You can use these samples with either Managed Package Licenses or Permission Set Licenses.")
    - [Optional: Add Sample Permission Set Group to a User Profile for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__add_sample_permission_set_group_to_a_user_profile_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5 "In the previous step, you created the sample permission set groups and sample permission sets in your org. Now you can assign the CLM and DocGen sample permission sets groups or permission sets to your user.")
    - [Optional: Assign the Sample Permission Set to User for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__assign_the_sample_permission_set_to_user_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5 "Instead of assigning a permission set group to your user, you can also add an individual CLM or DocGen sample permission set to your user.")
    - [Optional: Additional Set Up for Sample Permission Sets for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__additional_set_up_for_sample_permission_sets_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5 "In the above tasks you have assigned sample permission set groups and permission sets to your user. You must perform the additional tasks to gain object access and other permissions for the user.")

- **[Install and Activate Vlocity Templates for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_install_and_activate_vlocity_templates_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    You must install the necessary Vlocity templates in order to generate documents.
- **[Create Main Font Resource for PDF Files for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_create_main_font_resource_for_pdf_files_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.
- **[Import and Activate DocumentTemplateTest for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_import_and_activate_documenttemplatetest_for_cme_spring__22_2.htm&release=264.0.0&type=5)**  
    Install and activate the Generic Document Generation OmniScript, and the Omnistudio Data Mapper and Vlocity Action used in the OmniScript.
- **[Install and Activate Other Sample OmniScripts for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_install_and_activate_other_sample_omniscripts_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    Install and activate other sample OmniScript datapacks, DocGenerationSample, DocGenerationSampleLwc, and AsyncQuoteToContractSample.
- **[Activate the Latest Generic Document Generation OmniScript for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_activate_the_latest_generic_document_generation_omniscript_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    You activate the latest Generic Document Generation OmniScript by deactivating and then reactivating it.
- **[Upgrade Custom Settings to Contract Types for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_upgrade_custom_settings_to_contract_types_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    Use the following statement in the developer console to install contract type custom settings for this release.
- **[Vlocity Actions for Frame Agreements for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_vlocity_actions_for_frame_agreements_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    Install and activate the Vlocity actions used for frame agreements using DP\_CUSTOM\_Frame\_Contracts file.
- **[Map Fields for General Terms for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_map_fields_for_general_terms_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    Use the field mapper to set up fields for general terms.
- **[Optional: Partner Communities for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__partner_communities_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    You can set up your partner community user to access the same CLM functionality as your internal end users. .
- **[Optional: Guest Users for CME Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_optional__guest_users_for_cme_spring__22.htm&release=264.0.0&type=5)**  
    For guest users to use an OmniScript that generates documents for opportunities, quotes, orders, or contracts, you must complete additional setup tasks and configuration of the OmniScript. To set up guest users, see Document Generation for Community Guest Users Overview.