---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edad14f6f033c05da1bc39e8810ce689ba949deabfa8e63c4d0902f943c05e07
title: Post-Upgrade Steps for Contract Lifecycle Management for Vlocity Insurance Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_post_upgrade_steps_for_contract_lifecycle_management_for_vlocity_insurance_spring22_362711.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_post_upgrade_steps_for_contract_lifecycle_management_for_vlocity_insurance_spring22_362711.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5eddfed103813d1033fcd39944c6f36c0bbe44d03435d35662afdcb02b65c649
description: To complete the upgrade for Vlocity CLM for Vlocity Insurance for Spring '22 complete these procedures.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Post-Upgrade Steps for Contract Lifecycle Management for Vlocity Insurance Spring '22

To complete the upgrade for Vlocity CLM for Vlocity Insurance for Spring '22 complete these procedures.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

You can use the Vlocity Installation Assistant to guide you through all the required post-upgrade steps. You must select the following filters:

1. Frequency: First Install
2. Feature: CLM, \[Optional\] CLM
3. Status: Not Started, In Progress, Complete, Failed

If you don't choose to use the Vlocity Installation Assistant, you can follow the steps in the following procedure to configure your installation manually. However, Vlocity recommends that you use the Installation Assistant.

Here's detailed information on each post-upgrade step for Vlocity Contract Lifecycle Management.

1. **[Install and Activate Vlocity Templates for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_install_and_activate_vlocity_templates_for_hins_spring22_362780.htm&release=264.0.0&type=5)**  
    You must install the necessary Vlocity templates in order to generate documents.
2. **[Import and Activate the DocumentTemplateTest DataPack for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_import_and_activate_the_documenttemplatetest_datapack_for_hins_spring22_362800.htm&release=264.0.0&type=5)**  
    Install and activate the Generic Document Generation Omniscript, and the Omnistudio Data Mappers and Vlocity Action used in the Omniscript.
3. **[Activate the Latest Generic Document Generation Omniscript for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_activate_the_latest_generic_document_generation_omniscript_for_hins_spring22_362857.htm&release=264.0.0&type=5)**  
    You activate the latest Generic Document Generation Omniscript by deactivating and then reactivating it.
4. **[Install and Activate Other Sample Omniscripts for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_install_and_activate_other_sample_omniscripts_for_hins_spring22_362872.htm&release=264.0.0&type=5)**  
    Install and activate other two sample Omniscript datapacks, DocGenerationSample, and DocGenerationSampleLwc.
5. **[Upgrade Custom Settings to Contract Types for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_upgrade_custom_settings_to_contract_types_for_hins_spring22_362899.htm&release=264.0.0&type=5)**  
    Use this statement in the developer console to upgrade contract type settings.
6. **[Map Fields for General Terms for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_map_fields_for_general_terms_for_hins_spring22_362919.htm&release=264.0.0&type=5)**  
    To select general terms in contracts, you must set up the field mapping.
7. **[Optional: Create the Main Font Resource for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalcreate_the_main_font_resource_for_hins_spring22_362964.htm&release=264.0.0&type=5)**  
    Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.
8. **[Optional: Set Up DocuSign Functionality for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalset_up_docusign_functionality_for_hins_spring22_362984.htm&release=264.0.0&type=5)**  
    To use DocuSign functionality for documents generated from the contracts object, you must complete these steps to set up DocuSign.
9. **[Optional: Configure DocuSign Values for Setup Tab from Omnistudio DocuSign Setup for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalconfigure_docusign_values_for_setup_tab_from_vlocity_docusign_setupfor_hins_spring22_363122.htm&release=264.0.0&type=5)**  
    If Omnistudio Perm is not enabled in your org, configure DocuSign values for setup tab from Omnistudio DocuSign Setup.
10. **[Optional: Assign the Sample Permission Set to User for HINS Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalassign_the_sample_permission_set_to_user_for_hins_spring22_363280.htm&release=264.0.0&type=5)**  
    In the previous step, you created the sample permission sets in your org, now you can add the sample permission sets to your user.