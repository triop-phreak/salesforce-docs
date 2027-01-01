---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95a6bd272c55c538f8b319870a504ec1e662f7f650c76883e0a99f39c5739a5c
title: Hide Document Template Designer tab or Vlocity Document Template tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_hide_document_template_designer_tab_or_vlocity_document_template_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_hide_document_template_designer_tab_or_vlocity_document_template_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e35366fea9ca42852573599f5d1f756e756ee49936f45665d9918f216b03ec7
description: If you installed the Omnistudio package before installing the Salesforce Industry package in your org, the Document Template Designer and Vlocity Document Template options appear in the App Launcher. When you select either of the two options, the application navigates you to the Select the Document Templates window to choose the document template type.
products:
  - Omnistudio Document Generation
release: "264"
---
# Hide Document Template Designer tab or Vlocity Document Template tab

If you installed the Omnistudio package before installing the Salesforce Industry package in your org, the Document Template Designer and Vlocity Document Template options appear in the App Launcher. When you select either of the two options, the application navigates you to the Select the Document Templates window to choose the document template type.

To hide one of the two document template options, perform these steps:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)

Note

We recommend that you use the document template of the package that you installed first and hide the second document template. For example, if you installed the Omnistudio package first and then installed the Salesforce Industry package, hide the Vlocity Document Template option from Profiles.

See Also:[Select Templates for CLM or Omnistudio DocGen](https://help.salesforce.com/s/articleView?id=ind.doc_gen_select_templates_for_clm_or_foundation_docgen.htm&release=264.0.0&type=5 "If you installed the Omnistudio package before installing the Salesforce Industry package in your org, selecting either the Vlocity Document Templates or Document Template Designer tab asks you which template type you want to create. You’re redirected to the appropriate tab for your choice. The Vlocity Document Templates lets you create CLM templates. The Document Template Designer tab lets you create Omnistudio Document Generation templates.")

1. From Setup, in the Quick Find box, enter Profiles.
    
    The Profiles window opens.
2. Click **Profiles**.
3. Click **S**.
4. Click **System Administrator**.
5. Click **Edit**.
6. Go to the **Custom Tab Settings** section.
7. Search for the document template that you want to hide: whether Document Template Designer or Vlocity Document Template.
    
    The default setting is set as Default On.
8. To hide the document template, select the **Tab Hidden** dropdown option.