---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0355b2ca9eff9510b95be47da49c4349440569e8d2eaf083981926af7a0d6ca
title: Post-Upgrade Steps for Contract Lifecycle Management for Vlocity Insurance Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_post_upgrade_steps_for_contract_lifecycle_management_for_vlocity_insurance_summer22_362117.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_post_upgrade_steps_for_contract_lifecycle_management_for_vlocity_insurance_summer22_362117.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddbeda0675a1bec24662dbd409c8ebb2229e7416f1792001f587daf5aedea574
description: To complete the upgrade for Vlocity CLM for Vlocity Insurance for Summer '22 complete these procedures.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Post-Upgrade Steps for Contract Lifecycle Management for Vlocity Insurance Summer '22

To complete the upgrade for Vlocity CLM for Vlocity Insurance for Summer '22 complete these procedures.

Here's detailed information on each post-upgrade step for Vlocity Contract Lifecycle Management.

1. **[Install and Activate Vlocity Templates for HINS Summer '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_install_and_activate_vlocity_templates_for_hins_summer22_362160.htm&release=264.0.0&type=5)**  
    You must install the necessary Vlocity templates in order to generate documents.
2. **[Import and Activate the DocumentTemplateTest DataPack for HINS Summer '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_import_and_activate_the_documenttemplatetest_datapack_for_hins_summer22_362180.htm&release=264.0.0&type=5)**  
    Install and activate the Generic Document Generation Omniscript, and the Omnistudio Data Mappers and Vlocity Action used in the Omniscript.
3. **[Activate the Latest Generic Document Generation Omniscript for HINS Summer '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_activate_the_latest_generic_document_generation_omniscript_for_hins_summer22_362237.htm&release=264.0.0&type=5)**  
    You activate the latest Generic Document Generation Omniscript by deactivating and then reactivating it.
4. **[Install and Activate Other Sample Omniscripts for HINS Summer '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_install_and_activate_other_sample_omniscripts_for_hins_summer22_362252.htm&release=264.0.0&type=5)**  
    Install and activate other two sample Omniscript datapacks, DocGenerationSample, and DocGenerationSampleLwc.
5. **[Upgrade Custom Settings to Contract Types for HINS Summer '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_upgrade_custom_settings_to_contract_types_for_hins_summer22_362279.htm&release=264.0.0&type=5)**  
    Use this statement in the developer console to upgrade contract type settings.
6. **[Map Fields for General Terms for HINS Summer '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_map_fields_for_general_terms_for_hins_summer22_362299.htm&release=264.0.0&type=5)**  
    To select general terms in contracts, you must set up the field mapping.
7. **[Optional: Create the Main Font Resource for HINS Summer '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalcreate_the_main_font_resource_for_hins_summer22_362344.htm&release=264.0.0&type=5)**  
    Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.
8. **[Optional: Set Up DocuSign Functionality for HINS Summer '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalset_up_docusign_functionality_for_hins_summer22_362364.htm&release=264.0.0&type=5)**  
    To use DocuSign functionality for documents generated from the contracts object, you must complete these steps to set up DocuSign.
9. **[Optional: Configure DocuSign Values for Setup Tab from Omnistudio DocuSign Setup for Summer '22 and Earlier Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalconfigure_docusign_values_for_setup_tab_from_vlocity_docusign_setupfor_hins_summer22_362502.htm&release=264.0.0&type=5)**  
    If Omnistudio Perm is not enabled in your org, configure DocuSign values for setup tab from Omnistudio DocuSign Setup.
10. **[Optional: Assign the Sample Permission Set to User for HINS Summer '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalassign_the_sample_permission_set_to_user_for_hins_summer22_362660.htm&release=264.0.0&type=5)**  
    In the previous step, you created the sample permission sets in your org, now you can add the sample permission sets to your user.