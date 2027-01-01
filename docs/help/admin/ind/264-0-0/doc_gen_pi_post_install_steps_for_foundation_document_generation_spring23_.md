---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84a38d5e2be61d299be2b5ede3ee36c3074a692ca770ed35524d0a2c17f045ea
title: Post-Install Steps for Omnistudio Document Generation Spring '23 and later release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_pi_post_install_steps_for_foundation_document_generation_spring23_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_post_install_steps_for_foundation_document_generation_spring23_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a96d2c3b3687a89038b830890656d43b227e2f618d0fddd34ea7f73a58e55a9
description: To complete the installation of Omnistudio Document Generation, complete these tasks.
products:
  - Omnistudio Document Generation
release: "264"
---
# Post-Install Steps for Omnistudio Document Generation Spring '23 and later release

To complete the installation of Omnistudio Document Generation, complete these tasks.

Before you start, be sure to install or upgrade Omnistudio and complete the post-installation or post-upgrade tasks. See [Omnistudio Release Summary for Installation and Upgrade](https://help.salesforce.com/s/articleview?id=xcloud.os_omnistudio_release_summary_for_installation_and_upgrade.htm&type=5).

Many of the tasks require that you understand permission set combinations. There are three Permission Set combinations for Omnistudio Document Generation and Omnistudio non-Community users.

- **DocGen Designer** and **Omnistudio Admin** — Users can create document templates, create or import Omniscripts, and generate documents.
- **DocGen User** and **Omnistudio User** or **Omnistudio Admin**— Users can only generate and view documents. They can't create or view document templates.

Post-installation tasks are:

- [Enable Server-Side Document Generation Setting for the Omnistudio Package](https://help.salesforce.com/s/articleView?id=ind.doc_gen_enable_server_side_docgen_setting_omnistudio_pkg.htm&type=5&language=en_US).

- **[Create the Docgen Designer Standard User Permission Set for Omnistudio Document Generation Spring '23 and later releases](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_docgen_designer_standard_user_permission_set_foundation_docgen_spring23.htm&release=264.0.0&type=5)**  
    To create the Docgen Designer Standard User Permission Set, run one Apex command in the Developer Console.
- **[Assign Permission Sets to your Users Spring '23 and later releases](https://help.salesforce.com/s/articleView?id=ind.doc_gen_assign_permission_sets_to_your_users_spring_23.htm&release=264.0.0&type=5)**  
    DocGen User, DocGen Designer, and DocGen Runtime Community User are the available permission sets. You can assign permission sets to a single user from the user detail page or assign multiple users to a permission set from any permission set page.
- **[Create the Docgen Document Template Library for Omnistudio Document Generation Spring '23 and later releases](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_docgen_document_template_library_for_foundation_docgen_spring23.htm&release=264.0.0&type=5)**  
    Create the Docgen Document Template Library that stores the Document Templates you create.
- **[Create the Document Generation Setting for Omnistudio Document Generation Spring '23 to Summer '24 releases](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_document_generation_setting_for_foundation_docgen_spring23.htm&release=264.0.0&type=5)**  
    The Document Generation Setting you create determines the default mechanism for document generation, either Client-Side or Server-Side.
- **[Create the Main Font Resources for Omnistudio Document Generation Spring '23 and later releases](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_main_font_resources_foundation_docgen_spring23.htm&release=264.0.0&type=5)**  
    The font resources store the fonts your generated documents use.
- **[Create RollbackDRChanges Setting for Omnistudio Document Generation Spring '23 and later releases](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_rollbackdrchanges_setting_for_foundation_document_generation_spring23.htm&release=264.0.0&type=5)**  
    If the Omnistudio Perm is enabled in your org, then you need to configure the RollbackDRChanges setting.
- **[Import the Omniscript DataPacks for Omnistudio Document Generation Spring '23 and later releases](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_import_omniscript_datapacks_foundation_docgen_spring23.htm&release=264.0.0&type=5)**  
    The sample Omniscripts are provided as Static Resources, which you download and then import.
- **[Activate the Latest Document Generation Omniscripts for Omnistudio Document Generation Spring '23 and later releases](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_activate_latest_docgen_omniscripts_foundation_docgen_spring23.htm&release=264.0.0&type=5)**  
    You activate the latest Document Generation Omniscripts by deactivating and then reactivating them.