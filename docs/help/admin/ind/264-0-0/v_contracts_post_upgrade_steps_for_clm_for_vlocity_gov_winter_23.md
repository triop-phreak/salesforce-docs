---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b03c92c1037c90b2d1eef55a1c0d67bdf3fe1cff48e5a11172234c32f0343e97
title: Post-Upgrade Steps for Contract Lifecycle Management for Vlocity Government Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_post_upgrade_steps_for_clm_for_vlocity_gov_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_post_upgrade_steps_for_clm_for_vlocity_gov_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c65f671c814486c15d1670398a078375fea43cd46e11c2331fb36ba7b91edf46
description: To complete the upgrade for Vlocity CLM for Vlocity Government for Winter '23, complete these procedures.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Post-Upgrade Steps for Contract Lifecycle Management for Vlocity Government Winter '23 and Later Releases

To complete the upgrade for Vlocity CLM for Vlocity Government for Winter '23, complete these procedures.

1. **[Install and Activate Vlocity Templates for Vlocity Government Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_install_and_activate_vlocity_templates_for_vlocitygovernment_winter_23.htm&release=264.0.0&type=5)**  
    You must install the necessary Vlocity templates in order to generate documents.
2. **[Import and Activate the DocumentTemplateTest DataPack for Vlocity Government Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_import_and_activate_the_documenttemplatetest_datapack_for_vlocity_government_winter_23.htm&release=264.0.0&type=5)**  
    Install and activate the Generic Document Generation Omniscript, and the Omnistudio Data Mappers and Vlocity Action used in the Omniscript.
3. **[Activate the Latest Generic Document Generation Omniscript for Vlocity Government Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_activate_the_latest_generic_document_generation_omniscript_for_vlocity_government_winter_23.htm&release=264.0.0&type=5)**  
    You activate the latest Generic Document Generation Omniscript by deactivating and then reactivating it.
4. **[Install and Activate Other Sample Omniscripts for Vlocity Government Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_install_and_activate_other_sample_omniscripts_for_vlocitygovernment_winter_23.htm&release=264.0.0&type=5)**  
    Install and activate other two sample Omniscript datapacks, DocGenerationSample, and DocGenerationSampleLwc.
5. **[Upgrade Custom Settings to Contract Types for Vlocity Government Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_upgrade_custom_settings_to_contract_types_for_vlocitygovernment_winter_23.htm&release=264.0.0&type=5)**  
    Use this statement in the developer console to upgrade contract type settings.
6. **[Map Fields for General Terms for Vlocity Government Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_map_fields_for_general_terms_for_vlocity_government_winter_23.htm&release=264.0.0&type=5)**  
    To select general terms in contracts, you must set up the field mapping.
7. **[Optional: Upgrade Main Font Resource for Vlocity Government Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_optionalupgrade_main_font_resource_for_vlocitygovernment_winter_23.htm&release=264.0.0&type=5)**  
    Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.
8. **[Optional: Set Up DocuSign Functionality for Vlocity Government Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_optionalset_up_docusign_functionality_for_vlocity_government_winter_23.htm&release=264.0.0&type=5)**  
    To use DocuSign functionality for documents generated from the contracts object, you must complete these steps to set up DocuSign.