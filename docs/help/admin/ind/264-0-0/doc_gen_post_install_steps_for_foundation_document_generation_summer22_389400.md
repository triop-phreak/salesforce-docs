---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e042e50cf6bfa68d75ede807a605d306e36436aedb5849388b9c849bbfc8f603
title: Post-Install Steps for Omnistudio Document Generation Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_post_install_steps_for_foundation_document_generation_summer22_389400.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_post_install_steps_for_foundation_document_generation_summer22_389400.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e259c3d7562a7c0ab111c674439434b18e56351f4787181ed9aa6203ad85b5de
description: To complete the installation of Omnistudio Document Generation, complete these tasks.
products:
  - Omnistudio Document Generation
release: "264"
---
# Post-Install Steps for Omnistudio Document Generation Summer '22

To complete the installation of Omnistudio Document Generation, complete these tasks.

Before you start, be sure to install or upgrade Omnistudio and complete the post-installation or post-upgrade tasks. See [Omnistudio Release Summary for Installation and Upgrade](https://help.salesforce.com/s/articleview?id=xcloud.os_omnistudio_release_summary_for_installation_and_upgrade.htm&type=5).

Many of the tasks require that you understand permission set combinations. There are three Permission Set combinations for Omnistudio Document Generation and Omnistudio non-Community users.

- **DocGen Designer** and **Omnistudio Admin** — Users can create document templates, create or import Omniscripts, and generate documents.
- **DocGen Runtime User** and **Omnistudio Admin** — Users can't create or view document templates but can create or import Omniscripts and generate documents.
- **DocGen Runtime User** and **Omnistudio User** — Users can't create or view document templates and can only generate documents using Omniscripts already present.

Post-installation tasks are:

- **[Create the Docgen Designer Standard User Permission Set for Omnistudio Document Generation Summer '22](https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_docgen_designer_standard_user_permission_set_foundation_docgen_summer22.htm&release=264.0.0&type=5)**  
    To create the Docgen Designer Standard User Permission Set, run one Apex command in the Developer Console.
- **[Add DocGen Permission Sets to the Omnistudio Designer Permission Set Group for Omnistudio Document Generation Summer '22](https://help.salesforce.com/s/articleView?id=ind.doc_gen_add_docgen_perm_sets_os_designer_perm_set_group_os_doc_gen_summer22.htm&release=264.0.0&type=5)**  
    To allow non-designer users to generate documents, you must add a DocGen Permission Set to the Omnistudio Permission Set Group for non-designer users.
- **[Add a DocGen Permission Set to the Omnistudio Non-Designer Permission Set Group for Omnistudio Document Generation Summer '22](https://help.salesforce.com/s/articleView?id=ind.doc_gen_add_docgen_permset_omnistudio_non_designer_permsetgroup_summer22.htm&release=264.0.0&type=5)**  
    To allow non-designer users to generate documents, you must add a DocGen Permission Set to the Omnistudio Permission Set Group for non-designer users.
- **[Assign Permission Set Groups to Users for Omnistudio Document Generation Summer '22](https://help.salesforce.com/s/articleView?id=ind.doc_gen_assign_permission_set_groups_foundation_docgen_summer22.htm&release=264.0.0&type=5)**  
    This task applies to new users that need Omnistudio Permission Set Groups with DocGen Permission Sets assigned to them.
- **[Create the Docgen Document Template Library for Omnistudio Document Generation Summer '22](https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_docgen_document_template_library_for_foundation_docgen_summer22.htm&release=264.0.0&type=5)**  
    Create the Docgen Document Template Library that stores the Document Templates you create.
- **[Create the Document Generation Setting for Omnistudio Document Generation Summer '22](https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_document_generation_setting_for_foundation_docgen_summer22.htm&release=264.0.0&type=5)**  
    The Document Generation Setting you create determines the default mechanism for document generation, either Client-Side or Server-Side.
- **[Create the Main Font Resources for Omnistudio Document Generation Summer '22](https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_main_font_resources_foundation_docgen_summer22.htm&release=264.0.0&type=5)**  
    The font resources store the fonts your generated documents use.
- **[Create RollbackDRChanges Setting for Omnistudio Document Generation Summer '22](https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_rollbackdrchanges_setting_for_foundation_document_generation_summer22_389739.htm&release=264.0.0&type=5)**  
    If the Omnistudio Perm is enabled in your org, then you need to configure the RollbackDRChanges setting.
- **[Import the Omniscript DataPacks for Omnistudio Document Generation Summer '22](https://help.salesforce.com/s/articleView?id=ind.doc_gen_import_omniscript_datapacks_foundation_docgen_summer22.htm&release=264.0.0&type=5)**  
    The sample Omniscripts are provided as Static Resources, which you download and then import.
- **[Activate the Latest Document Generation Omniscripts for Omnistudio Document Generation Summer '22](https://help.salesforce.com/s/articleView?id=ind.doc_gen_activate_latest_docgen_omniscripts_foundation_docgen_summer22_389854.htm&release=264.0.0&type=5)**  
    You activate the latest Document Generation Omniscripts by deactivating and then reactivating them.