---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 772554f2508be3cff576d5f2978bfaf32ecc9dc5ed7ec16b6afc420e835a8ab0
title: Post-Upgrade Steps for Vlocity Contract Lifecycle Management for ​Salesforce Industries Communications, Media, and Energy Winter '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_post_upgrade_clm_cme_winter_22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_post_upgrade_clm_cme_winter_22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9ff65dfaa82adf272a55998e2b5447ea243ee9e03e3c1b60af2554868258c09
description: To complete the upgrade for Vlocity CLM for ​Salesforce Industries Communications, Media, and Energy for Winter '22, complete these procedures.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Post-Upgrade Steps for Vlocity Contract Lifecycle Management for ​Salesforce Industries Communications, Media, and Energy Winter '22

To complete the upgrade for Vlocity CLM for ​Salesforce Industries Communications, Media, and Energy for Winter '22, complete these procedures.

Here's detailed information on each post-upgrade step for Vlocity Contract Lifecycle Management.

1. **[Install Vlocity Templates for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_install_vlocity_templates_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    You must install the necessary Vlocity templates in order to generate documents.
2. **[Create Main Font Resource for PDF Files for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_main_font_resource_for_pdf_files_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.
3. **[Import and Activate DocumentTemplateTest for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_import_and_activate_documenttemplatetest_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    Install and activate the Generic Document Generation Omniscript, and the Omnistudio Data Mappers and Vlocity Action used in the Omniscript.
4. **[Install and Activate Other Sample Omniscripts for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_install_and_activate_other_sample_omniscripts_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    Install and activate other sample Omniscript datapacks, DocGenerationSample, DocGenerationSampleLwc, and AsyncQuoteToContractSample.
5. **[Activate the Latest Generic Document Generation Omniscript for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_activate_the_latest_generic_document_generation_omniscript_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    You activate the latest Generic Document Generation Omniscript by deactivating and then reactivating it.
6. **[Upgrade Custom Settings to Contract Types for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_upgrade_custom_settings_to_contract_types_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    Use this statement in the developer console to install contract type custom settings for this release.
7. **[Vlocity Actions for Frame Agreements for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_vlocity_actions_for_frame_agreements_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    Install and activate the Vlocity actions used for frame agreements using DP\_CUSTOM\_Frame\_Contracts file.
8. **[Map Fields for General Terms for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_map_fields_for_general_terms_for_cme_winter__22_2.htm&release=264.0.0&type=5)**  
    Use the field mapper to set up fields for general terms.
9. **[Optional: Partner Communities for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__partner_communities_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    You can set up your partner community user to access the same CLM functionality as your internal end users. To set up Partner Communities, see Partner Communities Overview.
10. **[Optional: Guest Users for CME Winter '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__guest_users_for_cme_winter__22.htm&release=264.0.0&type=5)**  
    For guest users to use an Omniscript that generates documents for opportunities, quotes, orders, or contracts, you must complete additional setup tasks and configuration of the Omniscript. To set up guest users, see Document Generation for Community Guest Users Overview.