---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a1605d0c4a9cab9d7175a258458af2204944d0ee44358ce1870ee31f0bf3ee2
title: Omnistudio Package and Salesforce Industries Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_omnistudio_package_and_salesforce_industries_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_omnistudio_package_and_salesforce_industries_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 071ccbe64e7d6467422256bcda6faba76bba5ddc8d63503a8b7eb979aea5519e
description: You can now install both the Omnistudio package and Salesforce Industry package in the same org. If you install the Omnistudio package first, this dual installation feature lets you choose the required document generation capabilities. With enhanced document generation capabilities, you get seamless guided workflows to design templates and generate documents.
products:
  - Omnistudio Document Generation
release: "264"
---
# Omnistudio Package and Salesforce Industries Package

You can now install both the Omnistudio package and Salesforce Industry package in the same org. If you install the Omnistudio package first, this dual installation feature lets you choose the required document generation capabilities. With enhanced document generation capabilities, you get seamless guided workflows to design templates and generate documents.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)

Note If you installed an Industry package without Omnistudio licenses, installing the Omnistudio package afterward isn't allowed.

Scenario 1: If you install the Omnistudio package before installing the Salesforce Industry (CME, HINS) package.

![Scenario 1: Foundation package installed first, Salesforce Industries package installed second.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/document_generation/images/sidebyside_scenario1.png)

- When you select either the Document Template Designer or Vlocity Document Template option, the Select the Document Templates wizard appears, asking you to select the document template that you want to create. For more information, see [Select Templates for CLM or Omnistudio DocGen](https://help.salesforce.com/s/articleView?id=ind.doc_gen_select_templates_for_clm_or_foundation_docgen.htm&release=264.0.0&type=5 "If you installed the Omnistudio package before installing the Salesforce Industry package in your org, selecting either the Vlocity Document Templates or Document Template Designer tab asks you which template type you want to create. You’re redirected to the appropriate tab for your choice. The Vlocity Document Templates lets you create CLM templates. The Document Template Designer tab lets you create Omnistudio Document Generation templates.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)
    
    Note
    
    If you create either a .docx or .pptx template on the Vlocity Document Templates tab, you can only select the Usage Type as Contract.
- Both the Document Template Designer and Vlocity Document Template options are available in the App Launcher. For more information, see [Hide Document Template Designer tab or Vlocity Document Template tab](https://help.salesforce.com/s/articleView?id=ind.doc_gen_hide_document_template_designer_tab_or_vlocity_document_template_tab.htm&release=264.0.0&type=5 "If you installed the Omnistudio package before installing the Salesforce Industry package in your org, the Document Template Designer and Vlocity Document Template options appear in the App Launcher. When you select either of the two options, the application navigates you to the Select the Document Templates window to choose the document template type.").

Scenario 2: If you install the Salesforce Industry package before you install the Omnistudio package.

![Scenario 2: Salesforce Industries package installed first, Foundation package installed second.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/document_generation/images/sidebyside_scenario2.png)

- When you select either the Document Template Designer or Vlocity Document Template option, you’re redirected to the Vlocity Document page to access all document templates.
- Both the Document Template Designer and Vlocity Document Template options are available in the App Launcher. For more information, see [Hide Document Template Designer tab or Vlocity Document Template tab](https://help.salesforce.com/s/articleView?id=ind.doc_gen_hide_document_template_designer_tab_or_vlocity_document_template_tab.htm&release=264.0.0&type=5 "If you installed the Omnistudio package before installing the Salesforce Industry package in your org, the Document Template Designer and Vlocity Document Template options appear in the App Launcher. When you select either of the two options, the application navigates you to the Select the Document Templates window to choose the document template type.").

- **[Select Templates for CLM or Omnistudio DocGen](https://help.salesforce.com/s/articleView?id=ind.doc_gen_select_templates_for_clm_or_foundation_docgen.htm&release=264.0.0&type=5)**  
    If you installed the Omnistudio package before installing the Salesforce Industry package in your org, selecting either the Vlocity Document Templates or Document Template Designer tab asks you which template type you want to create. You’re redirected to the appropriate tab for your choice. The Vlocity Document Templates lets you create CLM templates. The Document Template Designer tab lets you create Omnistudio Document Generation templates.
- **[Hide Document Template Designer tab or Vlocity Document Template tab](https://help.salesforce.com/s/articleView?id=ind.doc_gen_hide_document_template_designer_tab_or_vlocity_document_template_tab.htm&release=264.0.0&type=5)**  
    If you installed the Omnistudio package before installing the Salesforce Industry package in your org, the Document Template Designer and Vlocity Document Template options appear in the App Launcher. When you select either of the two options, the application navigates you to the Select the Document Templates window to choose the document template type.
- **[Workaround: Document Template Import Error Post Upgrade](https://help.salesforce.com/s/articleView?id=ind.doc_gen_workarounddocument_template_import_error_post_upgrade_391669.htm&release=264.0.0&type=5)**  
    When you export a document template from a Summer '21 Omnistudio package org and try to import the template into a Winter '22 Omnistudio package org, an import error message appears. This procedure is a workaround to successfully import the document template to a Winter '22 Omnistudio org by manually modifying the .json datapack values.
- **[Workaround: Omnistudio Omniscripts](https://help.salesforce.com/s/articleView?id=ind.doc_gen_workaroundomnistudio_omniscripts__391699.htm&release=264.0.0&type=5)**  
    If you installed the Omnistudio package before installing the Salesforce Industry package, when you try to use either the fndSingleDocxLwc or fndSingleDocxServersideLwc Omnistudio OmniScripts, an error message can appear. This procedure is a workaround to activate the Omnistudio Omniscripts by modifying the namespace value to match the Omnistudio namespace value.
- **[Configure Namespace with Both Salesforce Industry and Omnistudio Packages Installed](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_namespace_with_both_salesforce_industry_and_omnistudio_packages_installed.htm&release=264.0.0&type=5)**  
    If you install the Salesforce Industry package and then install the Omnistudio package, some of the components of the Omniscripts are installed with the Salesforce Industry package namespace.