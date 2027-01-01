---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9e10ba151e280aba6dfa18f12ac777e031a2f8a0db6317171de128de83ac145
title: Post-Upgrade Steps for Vlocity Contract Lifecycle Management for ​Salesforce Industries Communications, Media, and Energy Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_post_upgrade_clm_cme_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_post_upgrade_clm_cme_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d08160e1465f02185ce2214e07112040b6695accb244a34f3fbbc198f4fb6025
description: To complete the upgrade for Vlocity CLM for ​Salesforce Industries Communications, Media, and Energy for Winter '23, complete these procedures.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Post-Upgrade Steps for Vlocity Contract Lifecycle Management for ​Salesforce Industries Communications, Media, and Energy Winter '23 and Later Releases

To complete the upgrade for Vlocity CLM for ​Salesforce Industries Communications, Media, and Energy for Winter '23, complete these procedures.

Here's detailed information on each post-upgrade step for Vlocity Contract Lifecycle Management.

1. **[Install and Activate Vlocity Templates for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_install_and_activate_vlocity_templates_for_cme_winter_23.htm&release=264.0.0&type=5)**  
    You must install the necessary Vlocity templates in order to generate documents.
2. **[Create Main Font Resource for PDF Files for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_create_main_font_resource_for_pdf_files_for_cme_winter_23.htm&release=264.0.0&type=5)**  
    Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.
3. **[Import and Activate DocumentTemplateTest for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_import_and_activate_documenttemplatetest_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    Install and activate the Generic Document Generation Omniscript, and the Omnistudio Data Mappers and Vlocity Action used in the Omniscript.
4. **[Install and Activate Other Sample Omniscripts for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_install_and_activate_other_sample_omniscripts_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    Install and activate other sample Omniscript datapacks, DocGenerationSample, DocGenerationSampleLwc, and AsyncQuoteToContractSample.
5. **[Activate the Latest Generic Document Generation Omniscript for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_activate_the_latest_generic_document_generation_omniscript_for_cme_winter_23.htm&release=264.0.0&type=5)**  
    You activate the latest Generic Document Generation Omniscript by deactivating and then reactivating it.
6. **[Upgrade Custom Settings to Contract Types for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_upgrade_custom_settings_to_contract_types_for_cme_winter_23.htm&release=264.0.0&type=5)**  
    Use the following statement in the developer console to install contract type custom settings for this release.
7. **[Vlocity Actions for Frame Agreements for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_vlocity_actions_for_frame_agreements_for_cme_winter_23.htm&release=264.0.0&type=5)**  
    Install and activate the Vlocity actions used for frame agreements using DP\_CUSTOM\_Frame\_Contracts file.
8. **[Map Fields for General Terms for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_map_fields_for_general_terms_for_cme_winter__23.htm&release=264.0.0&type=5)**  
    Use the field mapper to set up fields for general terms.
9. **[Optional: Partner Communities for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_optional__partner_communities_for_cme_winter_23.htm&release=264.0.0&type=5)**  
    You can set up your partner community user to access the same CLM functionality as your internal end users.
10. **[Optional: Guest Users for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_optional__guest_users_for_cme_winter_23.htm&release=264.0.0&type=5)**  
    For guest users to use an Omniscript that generates documents for opportunities, quotes, orders, or contracts, you must complete additional setup tasks and configuration of the Omniscript.
11. **[Optional: Create CLM and DocGen Sample Permission Sets for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_optional__create_clm_and_docgen_sample_permission_sets_for_cme_winter_23.htm&release=264.0.0&type=5)**  
    You can also optionally deploy and install sample permission sets. The sample permission sets provide object, class, and page access. You can use these samples with either Managed Package Licenses or Permission Set Licenses.
12. **[Optional: Add Sample Permission Set Group to a User Profile for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_optional__add_sample_permission_set_group_to_a_user_profile_for_cme_winter_23.htm&release=264.0.0&type=5)**  
    In the previous step, you created the sample permission set groups and sample permission sets in your org. Now you can assign the CLM and DocGen sample permission sets groups or permission sets to your user.
13. **[Optional: Assign the Sample Permission Set to User for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_optional__assign_the_sample_permission_set_to_user_for_cme_winter_23.htm&release=264.0.0&type=5)**  
    Instead of assigning a permission set group to your user, you can also add an individual CLM or DocGen sample permission set to your user.
14. **[Optional: Additional Set Up for Sample Permission Sets for CME Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_optional__additional_set_up_for_sample_permission_sets_for_cme_winter_23.htm&release=264.0.0&type=5)**  
    In the earlier tasks you have assigned sample permission set groups and permission sets to your user. You must perform the additional tasks to gain object access and other permissions for the user.