---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 432043a54a8743d4c7b8c773af065aaf22faed5afb11ce356d57a2568421d60e
title: Customizing the Generic Document Generation Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_customizing_the_generic_document_generation_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_customizing_the_generic_document_generation_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14ee71ead7a2880b8de9882cbd8e61cfd903587e6df4fc045b5ed0d5e1ea8141
description: The Generic Document Generation Omniscript applies to JSON-based templates only. Read about each step and how Vlocity designed the Omniscript to work. You can clone and modify it as needed, and launch it from any page or from any record.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Customizing the Generic Document Generation Omniscript

The Generic Document Generation Omniscript applies to JSON-based templates only. Read about each step and how Vlocity designed the Omniscript to work. You can clone and modify it as needed, and launch it from any page or from any record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

To get the latest Generic Document Generation Omniscript, open the App Launcher and go to the Omniscript Designer tab. Choose to deactivate the Omniscript, and then activate it again. When you do this, you will overwrite any custom changes made to the previous version of the Generic Document Generation Omniscript.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important This group of topics refers to versions of the **Generic Document Generation** Omniscript for releases prior to ​Salesforce Industries Communications, Media, and Energy Winter '20. For the ​Salesforce Industries Communications, Media, and Energy Winter '20 and later, see [Using the Generic Document Generation Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_generic_document_generation_omniscript_386991.htm&release=264.0.0&type=5 "This Omniscript generates documents from your Web document templates, Microsoft Word document templates, or your Microsoft PowerPoint document templates. In addition, this Omniscript can generate documents from more than one document template at a time. You enter the Object ID, pick a template, and CLM generates the document.").

- **[1\. EnterObject step](https://help.salesforce.com/s/articleView?id=ind.v_contracts_1__enterobject_step.htm&release=264.0.0&type=5)**  
    Vlocity uses ObjectID to capture the Salesforce ID of the object on which the document needs to be generated. You can enter 15 or 18 digits. This ObjectID is referenced in Step 5 "Set Values for the setup of ContextID and QID.
- **[2\. Pick a Template Type step](https://help.salesforce.com/s/articleView?id=ind.v_contracts_2__pick_a_template_type_step.htm&release=264.0.0&type=5)**  
    Vlocity uses two different types of templates: Vlocity Web Templates or the Vlocity Microsoft Templates (DOCX and PPTX).
- **[3\. Get Document Templates Omnistudio Data Mapper Extract action](https://help.salesforce.com/s/articleView?id=ind.v_contracts_3__get_document_templates_dataraptor_extract_action.htm&release=264.0.0&type=5)**  
    Vlocity Omnistudio Data Mapper extracts templates based on the selection in Step 2. Note that Vlocity Data Mapper extracts JSON-based document templates by default. You can modify the Data Mapper filters based on your requirements.
- **[4\. Pick Templates step](https://help.salesforce.com/s/articleView?id=ind.v_contracts_4__pick_templates_step.htm&release=264.0.0&type=5)**  
    The Vlocity Omnistudio Data Mapper displays all the extracted templates in the selectable template. The Selectable step is associated with the Templates.html template. See the HTML and JSON code in Script Configuration in the "Custom HTML Templates" and "Custom JavaScript" sections.
- **[5\. Set Values step](https://help.salesforce.com/s/articleView?id=ind.v_contracts_5__set_values_step.htm&release=264.0.0&type=5)**  
    The type of values are set according to whether the Vlocity Web templates or the DOCX and PPTX templates are set up.
- **[6\. CreateObjDocument remote action](https://help.salesforce.com/s/articleView?id=ind.v_contracts_6__createobjdocument_remote_action.htm&release=264.0.0&type=5)**  
    This is a remote action to create a document on objects. Vlocity uses the input parameters set up in Step 5 for the remote action.
- **[7\. Generate Document step](https://help.salesforce.com/s/articleView?id=ind.v_contracts_7__generate_document_step.htm&release=264.0.0&type=5)**  
    This step generates the document and attaches it to the object.
- **[8\. Email action](https://help.salesforce.com/s/articleView?id=ind.v_contracts_8__email_action.htm&release=264.0.0&type=5)**  
    This step emails the recipients.