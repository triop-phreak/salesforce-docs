---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c29d817c1b80883538db6146b59530a7ffaf55c38bb4a6954be9a20672d2b6e
title: Overview of New and Enhanced Features in Winter '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_overview_of_new_and_enhanced_features_in_winter__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_overview_of_new_and_enhanced_features_in_winter__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4534df1282d87eadaf092924c54e6667c2ff3b79d74f4e498f103e0f9278f0d3
description: "This release of Contract Lifecycle Management includes the following new features. It includes: Test Template Functionality, VF and LWC Omniscripts, and Install Omnistudio Foundation and Salesforce Industry Packages."
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Overview of New and Enhanced Features in Winter '22

This release of Contract Lifecycle Management includes the following new features. It includes: Test Template Functionality, VF and LWC Omniscripts, and Install Omnistudio Foundation and Salesforce Industry Packages.

## Test Template Functionality

The **Test Template** feature lets you quickly preview the Web, .docx, and .pptx document templates by using actual data.

**Where**: Available in Winter '22 and later releases.

**Why**: While designing a document template, you can easily preview the Web, .docx, and .pptx documents to verify whether the template is designed according to your requirements and make changes, if necessary.

**How**: The DocGenerationSampleLwc Omniscript datapack is integrated and the Test Template feature calls these Lightning Web Component (LWC) Omniscripts:

- **docGenerationSampleLwc/singleWebLwc** for Web templates. For more information, see [Test a Web Template by Using Data](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_test_a_web_template_by_using_data_383150.htm&release=264.0.0&type=5 "Test Template lets you quickly preview the Web template by using actual data. Ensure that you specify the mapping Omnistudio Data Mapper and extract Data Mapper or Custom Class in the document template. The Test Template button opens the docGenerationSample/singleWebLwc Omniscript. The singleWebLwc Omniscript requires either an object ID, Account ID, Contract ID, or Quote ID.").
- **docGenerationSampleLwc/singleDocxLwc** for .docx, .pptx templates. For more information, see [Test a Microsoft Word or Microsoft PowerPoint Template by Using Data](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_test_a_microsoft_word_or_microsoft_powerpoint_template_by_using_data_380679.htm&release=264.0.0&type=5 "Test Template feature lets you quickly preview Microsoft Word .docx and Microsoft PowerPoint .pptx document templates by using actual data.").

## VF and LWC Omniscripts

The Omniscripts are now available under two separate datapacks. The DocGeneration Sample datapack contains all Visual Force (VF) Omniscripts and the DocGenerationSampleLwc datapack contains all Lightning Web Component (LWC) Omniscripts. We recommend that you use LWC Omniscripts.

**Where**: Available in Winter '22 and later releases.

**Why**: To stop supporting VF Omniscripts during the later releases, from Winter '22 release onwards, we’re moving from the angular JavaScript-based component framework (VF) to the Lightning Web Component (LWC) framework. LWC is now used as the standard JavaScript-based component framework.

For example, in previous releases, the Generic Document/Creation VF Omniscript was called when you used the Test Template functionality for Web, .docx, and .pptx templates. Now **docGenerationSampleLwc/singleWebLwc** and **docGenerationSampleLwc/singleDocxLwc** Omniscripts are called for Web, .docx, and .pptx templates, respectively.

**How**: From the Vlocity Templates tab, ensure that you:

- Select **Install DocGenerationSample** package for all Visual Force (VF) Omniscripts.
    
    - Single Doc - DOCX(VF)
    - Multiple Doc - DOCX(VF)
    - Single Doc - Web (VF)
- Select **Install DocGenerationSampleLwc** package for all Lightning Web Component (LWC) Omniscripts.
    
    - Multiple Doc - DOCX(LWC)
    - Multiple PDF convert (LWC)
    - Single Doc - DOCX (LWC - Guest User)
    - Single Doc - DOCX (LWC)
    - Single Doc - DOCX Serverside (LWC)
    - Single Doc - Web (LWC)
    - Generic DocuSign Send E-Signature (LWC)

## Install Omnistudio Foundation and Salesforce Industry Packages

With this release, Salesforce supports the installation of both the Omnistudio Foundation and Salesforce Industry packages in the same org. If you installed the Omnistudio Foundation package first, this dual installation feature lets you choose various document generation capabilities.

**Where**: Available in Winter '22 and later releases.

**Why**: With enhanced document generation capabilities, you can use seamless guided workflows to design templates and generate documents.

**How**: The access of document templates depend on which package you installed first.

Scenario 1: If you install the Omnistudio Foundation package before installing the Salesforce Industry (CME, HINS) package.

- When you select either the Document Template Designer or Vlocity Document Template option, the Select the Document Templates wizard appears, asking you to select the document template that you want to create. For more information, see [Select Templates for CLM or Foundation DocGen](https://help.salesforce.com/s/articleView?id=ind.v_contracts_select_templates_for_clm_or_foundation_docgen.htm&release=264.0.0&type=5 "If you installed the Omnistudio package before installing the Salesforce Industry package in your org, selecting either the Vlocity Document Templates or Document Template Designer tab asks you which template type you want to create. You’re redirected to the appropriate tab for your choice. The Vlocity Document Templates lets you create CLM templates. The Document Template Designer tab lets you create Foundation Document Generation templates.").
- Both the Document Template Designer and Vlocity Document Template options are available in the App Launcher. For more information, see [Hide Document Template Designer tab or Vlocity Document Template tab](https://help.salesforce.com/s/articleView?id=ind.v_contracts_hide_document_template_designer_tab_or_vlocity_document_template_tab.htm&release=264.0.0&type=5 "If you installed the Omnistudio package before installing the Salesforce Industry package in your org, the Document Template Designer and Vlocity Document Template options appear in the App Launcher. When you select either of the two options, the application navigates you to the Select the Document Templates window to choose the document template type.").

Scenario 2: If you install the Salesforce Industry package before you install the Omnistudio Foundation package.

- When you select either the Document Template Designer or Vlocity Document Template option, you’re redirected to the Vlocity Document page to access all document templates.
- Both the Document Template Designer and Vlocity Document Template options are available in the App Launcher. For more information, see [Hide Document Template Designer tab or Vlocity Document Template tab](https://help.salesforce.com/s/articleView?id=ind.v_contracts_hide_document_template_designer_tab_or_vlocity_document_template_tab.htm&release=264.0.0&type=5 "If you installed the Omnistudio package before installing the Salesforce Industry package in your org, the Document Template Designer and Vlocity Document Template options appear in the App Launcher. When you select either of the two options, the application navigates you to the Select the Document Templates window to choose the document template type.").