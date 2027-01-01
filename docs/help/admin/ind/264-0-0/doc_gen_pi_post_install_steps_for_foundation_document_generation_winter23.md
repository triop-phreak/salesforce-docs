---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 043751f2b80501485367f581953c6de57b22d5bd02d172c885948a67645acf48
title: Post-Install Steps for Omnistudio Document Generation Winter '23
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_pi_post_install_steps_for_foundation_document_generation_winter23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_post_install_steps_for_foundation_document_generation_winter23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f215238fa287d176e5818ba7a2de78f7a16169eeb036deb1ed120e26c5c4f1cd
description: To complete the installation of Omnistudio Document Generation, complete these tasks.
products:
  - Omnistudio Document Generation
release: "264"
---
# Post-Install Steps for Omnistudio Document Generation Winter '23

To complete the installation of Omnistudio Document Generation, complete these tasks.

Before you start, be sure to install or upgrade Omnistudio and complete the post-installation or post-upgrade tasks. See [Omnistudio Release Summary for Installation and Upgrade](https://help.salesforce.com/s/articleview?id=xcloud.os_omnistudio_release_summary_for_installation_and_upgrade.htm&type=5).

Many of the tasks require that you understand permission set combinations. There are three Permission Set combinations for Omnistudio Document Generation and Omnistudio non-Community users.

- **DocGen Designer** and **Omnistudio Admin** — Users can create document templates, create or import Omniscripts, and generate documents.
- **DocGen Designer** and **Omnistudio User** — Users can only generate and view documents. They can't create or view document templates.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)
    
    Note You can set up a DocGen Standard User permission set using the DocGen Designer license by creating and assigning custom permissions set to a custom user profile.

Post-installation tasks are:

- **[Create the Docgen Designer Standard User Permission Set for Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_docgen_designer_standard_user_permission_set_foundation_docgen_winter23.htm&release=264.0.0&type=5)**  
    To create the Docgen Designer Standard User Permission Set, run one Apex command in the Developer Console.
- **[Add DocGen Permission Sets to the Omnistudio Designer Permission Set Group for Omnistudio Document Generation Winter '23](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_add_docgen_perm_sets_os_designer_perm_set_group_os_doc_gen_winter23.htm&release=264.0.0&type=5)**  
    In this procedure you add DocGen Permission Sets to the Permission Set Group for Omnistudio Designer users that you created. DocGen Designer permission set allows you to design document templates and generate documents.
- **[Assign Permission Set Groups to Users for Omnistudio Document Generation Winter '23](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_assign_permission_set_groups_foundation_docgen_winter23.htm&release=264.0.0&type=5)**  
    This task applies to new users that need Omnistudio Permission Set Groups with DocGen Permission Sets assigned to them.
- **[Create the Docgen Document Template Library for Omnistudio Document Generation Winter '23](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_docgen_document_template_library_for_foundation_docgen_winter23.htm&release=264.0.0&type=5)**  
    Create the Docgen Document Template Library that stores the Document Templates you create.
- **[Create the Document Generation Setting for Omnistudio Document Generation Winter '23](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_document_generation_setting_for_foundation_docgen_winter23.htm&release=264.0.0&type=5)**  
    The Document Generation Setting you create determines the default mechanism for document generation, either Client-Side or Server-Side.
- **[Create the Main Font Resources for Omnistudio Document Generation Winter '23](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_main_font_resources_foundation_docgen_winter23.htm&release=264.0.0&type=5)**  
    The font resources store the fonts your generated documents use.
- **[Create RollbackDRChanges Setting for Omnistudio Document Generation Winter '23](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_rollbackdrchanges_setting_for_foundation_document_generation_winter23.htm&release=264.0.0&type=5)**  
    If the Omnistudio Perm is enabled in your org, then you need to configure the RollbackDRChanges setting.
- **[Import the Omniscript DataPacks for Omnistudio Document Generation Winter '23](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_import_omniscript_datapacks_foundation_docgen_winter23.htm&release=264.0.0&type=5)**  
    The sample Omniscripts are provided as Static Resources, which you download and then import.
- **[Activate the Latest Document Generation Omniscripts for Omnistudio Document Generation Winter '23](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_activate_latest_docgen_omniscripts_foundation_docgen_winter23.htm&release=264.0.0&type=5)**  
    You activate the latest Document Generation Omniscripts by deactivating and then reactivating them.