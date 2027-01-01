---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff71d3ea7ca2015c5d5d29f11f851ca395cfa796ca5ae15464669a4cc4093ff1
title: Post-Install Steps for Omnistudio Document Generation Winter '25 and later release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_pi_post-install_steps_for_omnistudio_docgen_winter_25_and_later.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_post-install_steps_for_omnistudio_docgen_winter_25_and_later.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cecc6004045f09b1958a0a6d8b869bf015a92dd03796bded4d085d802267966a
description: Complete the installation of Omnistudio Document Generation by performing the necessary tasks.
products:
  - Omnistudio Document Generation
release: "264"
---
# Post-Install Steps for Omnistudio Document Generation Winter '25 and later release

Complete the installation of Omnistudio Document Generation by performing the necessary tasks.

Prerequisite: Ensure Omnistudio is installed or upgraded, and complete all associated post-installation or post-upgrade. See [Omnistudio Release Summary for Installation and Upgrade](https://help.salesforce.com/s/articleview?id=xcloud.os_omnistudio_release_summary_for_installation_and_upgrade.htm&type=5).

A clear understanding of permission set combinations is essential for many tasks. There are three specific permission set combinations for Omnistudio Document Generation and Omnistudio non-community users:

- DocGen Designer and Omnistudio Admin — Users with these permissions can create document templates, create or import Omniscripts, and generate documents.
- DocGen User combined with Omnistudio User or Omnistudio Admin — Users with these permissions can only generate and view documents; they can't create or view document templates.

Post-installation tasks are:

- [Enable Server-Side Document Generation Setting for the Omnistudio Package](https://help.salesforce.com/s/articleView?id=ind.doc_gen_enable_server_side_docgen_setting_omnistudio_pkg.htm&type=5&language=en_US).
- [Create the Docgen Designer Standard User Permission Set for Omnistudio Document Generation Spring '23 and later releases](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_docgen_designer_standard_user_permission_set_foundation_docgen_spring23.htm&release=264.0.0&type=5 "To create the Docgen Designer Standard User Permission Set, run one Apex command in the Developer Console.")
- [Assign Permission Sets to your Users Spring '23 and later releases](https://help.salesforce.com/s/articleView?id=ind.doc_gen_assign_permission_sets_to_your_users_spring_23.htm&release=264.0.0&type=5 "DocGen User, DocGen Designer, and DocGen Runtime Community User are the available permission sets. You can assign permission sets to a single user from the user detail page or assign multiple users to a permission set from any permission set page.")
- [Create the Docgen Document Template Library for Omnistudio Document Generation Spring '23 and later releases](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_docgen_document_template_library_for_foundation_docgen_spring23.htm&release=264.0.0&type=5 "Create the Docgen Document Template Library that stores the Document Templates you create.")
- [Configure Document Generation Setting for Omnistudio Document Generation Winter '25 and later releases](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_document_generation_setting_for_docgen_winter25.htm&release=264.0.0&type=5 "In the document generation setting, you can specify the default mechanism for document generation. The server-side document generation is an asynchronous process designed to efficiently render large and complex documents and generate documents in batches. Batch document generation represents a grouping of server-side document generation requests associated with a batch document generation ID. Only one batch document generation request can be processed at a time. You can prevent document generation requests from running indefinitely by turning on the time-out setting. Any individual or batch document generation requests that exceed the specified time limit but are still in progress are terminated and marked as failed. The default timeout is set to 6 hours.")
- [Create the Main Font Resources for Omnistudio Document Generation Spring '23 and later releases](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_main_font_resources_foundation_docgen_spring23.htm&release=264.0.0&type=5 "The font resources store the fonts your generated documents use.")
- [Create RollbackDRChanges Setting for Omnistudio Document Generation Spring '23 and later releases](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_rollbackdrchanges_setting_for_foundation_document_generation_spring23.htm&release=264.0.0&type=5 "If the Omnistudio Perm is enabled in your org, then you need to configure the RollbackDRChanges setting.")
- [Import the Omniscript DataPacks for Omnistudio Document Generation Spring '23 and later releases](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_import_omniscript_datapacks_foundation_docgen_spring23.htm&release=264.0.0&type=5 "The sample Omniscripts are provided as Static Resources, which you download and then import.")
- [Activate the Latest Document Generation Omniscripts for Omnistudio Document Generation Spring '23 and later releases](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_activate_latest_docgen_omniscripts_foundation_docgen_spring23.htm&release=264.0.0&type=5 "You activate the latest Document Generation Omniscripts by deactivating and then reactivating them.")