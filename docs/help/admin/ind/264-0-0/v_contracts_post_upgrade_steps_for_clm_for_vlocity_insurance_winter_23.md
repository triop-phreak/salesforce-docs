---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b51e3fcbbed9aff7e9252eaac8099d882b05efb86406b10bbc7c53b2728f983c
title: Post-Upgrade Steps for Contract Lifecycle Management for Vlocity Insurance Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_post_upgrade_steps_for_clm_for_vlocity_insurance_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_post_upgrade_steps_for_clm_for_vlocity_insurance_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28ae59d1a5cc77f49e1171f2c9b49676fb3cd8cc64631f3af45122de38627c31
description: To complete the upgrade for Vlocity CLM for Vlocity Insurance for Winter '23 complete these procedures.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Post-Upgrade Steps for Contract Lifecycle Management for Vlocity Insurance Winter '23 and Later Releases

To complete the upgrade for Vlocity CLM for Vlocity Insurance for Winter '23 complete these procedures.

Here's detailed information on each post-upgrade step for Vlocity Contract Lifecycle Management.

1. **[Install and Activate Vlocity Templates for HINS Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_install_and_activate_vlocity_templates_for_hins_winter_23.htm&release=264.0.0&type=5)**  
    You must install the necessary Vlocity templates in order to generate documents.
2. **[Import and Activate the DocumentTemplateTest DataPack for HINS Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_import_and_activate_the_documenttemplatetest_datapack_for_hins_winter_23.htm&release=264.0.0&type=5)**  
    Install and activate the Generic Document Generation Omniscript, and the Omnistudio Data Mappers and Vlocity Action used in the Omniscript.
3. **[Activate the Latest Generic Document Generation Omniscript for HINS Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_activate_the_latest_generic_document_generation_omniscript_for_hins_winter_23.htm&release=264.0.0&type=5)**  
    You activate the latest Generic Document Generation Omniscript by deactivating and then reactivating it.
4. **[Install and Activate Other Sample Omniscripts for HINS Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_install_and_activate_other_sample_omniscripts_for_hins_winter_23.htm&release=264.0.0&type=5)**  
    Install and activate other sample Omniscript datapacks, DocGenerationSample, and DocGenerationSampleLwc.
5. **[Upgrade Custom Settings to Contract Types for HINS Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_upgrade_custom_settings_to_contract_types_for_hins_winter_23.htm&release=264.0.0&type=5)**  
    Use this statement in the developer console to upgrade contract type settings.
6. **[Map Fields for General Terms for HINS Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_map_fields_for_general_terms_for_hins_winter_23.htm&release=264.0.0&type=5)**  
    To select general terms in contracts, you must set up the field mapping.
7. **[Optional: Create the Main Font Resource for HINS Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_optionalcreate_the_main_font_resource_for_hins_winter_23.htm&release=264.0.0&type=5)**  
    Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.
8. **[Optional: Set Up DocuSign Functionality for HINS Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_optionalset_up_docusign_functionality_for_hins_winter_23.htm&release=264.0.0&type=5)**  
    To use DocuSign functionality for documents generated from the contracts object, you must complete these steps to set up DocuSign.
9. **[Optional: Create CLM and DocGen Sample Permission Sets for HINS Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_optional__create_clm_and_docgen_sample_permission_sets_for_hins_winter_23.htm&release=264.0.0&type=5)**  
    You can also optionally deploy and install sample permission sets. The sample permission sets provide object, class, and page access. You can use these samples with either Managed Package Licenses or Permission Set Licenses.
10. **[Optional: Assign the Sample Permission Set to User for HINS Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_optionalassign_the_sample_permission_set_to_user_for_hins_winter_23.htm&release=264.0.0&type=5)**  
    In the previous step, you created the sample permission sets in your org, now you can add the sample permission sets to your user.
11. **[Optional: Additional Set Up for Sample Permission Sets for HINS Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_optional__additional_set_up_for_sample_permission_sets_for_hins_winter_23.htm&release=264.0.0&type=5)**  
    In the previous tasks you have assigned sample permission sets to your user. You must perform the additional tasks to gain object access and other permissions for the user.