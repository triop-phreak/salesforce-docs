---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f978b37c7786dcf002c10d525e936980341f17825381aa68460648b914b0f172
title: Set Up Salesforce Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_set_up_salesforce_docgen_nine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_set_up_salesforce_docgen_nine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42ef2a13f6b57881655d6188d8d63dd64624395f374bb31adc333c83fafc6050
description: Turn on the server-side setting to enable asynchronous document generation, which supports large or batch-generated documents. Also, turn on the Design Document Templates in Salesforce setting to create DOCX, PPT, and Microsoft 365 Word templates with dynamic tokens. When this setting is turned on, Salesforce automatically creates the Docgen Document Template Library if it doesn't already exist. Finally, provide access for users by assigning the Document Generation permission set.
products:
  - Salesforce Document Generation
release: "264"
---
# Set Up Salesforce Document Generation

Turn on the server-side setting to enable asynchronous document generation, which supports large or batch-generated documents. Also, turn on the Design Document Templates in Salesforce setting to create DOCX, PPT, and Microsoft 365 Word templates with dynamic tokens. When this setting is turned on, Salesforce automatically creates the Docgen Document Template Library if it doesn't already exist. Finally, provide access for users by assigning the Document Generation permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)

Note To use Microsoft 365 Word, you must have the Microsoft Word 365 PSL, which is bundled with the Salesforce Contracts license.

- **[Enable Server-Side Document Generation Setting for Salesforce Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_enable_server_side_docgen_setting_omnistudio_pkg.htm&release=264.0.0&type=5)**  
    Server-Side document generation is an asynchronous process that's built for large and rendering-heavy documents and to generate documents in batches. Server-Side document generation is only supported in customer orgs, and it isn't enabled by default.
- **[Assign Document Generation Permission Set to your Users](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_assign_permission_sets_twelve.htm&release=264.0.0&type=5)**  
    Grant users the required access to design templates and generate documents with Salesforce Document Generation, enabling them to complete document-related tasks efficiently
- **[Set Up Digital Experience Users for Salesforce Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_setup_de_users_eighteen.htm&release=264.0.0&type=5)**  
    Give Customer Community (CC), Customer Community Plus (CCplus), and Partner Community users access to create documents from their Digital Experience sites. Salesforce Document Generation doesn't support Guest Users.
- **[Manage Custom Fonts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_manage_custom_fonts.htm&release=264.0.0&type=5)**  
    Align your documents with your organization’s branding by using custom fonts to maintain a consistent appearance across your generated documents. Upload, organize, and sync fonts in the custom font library across Hyperforce servers to make sure they’re available during document generation.
- **[Render Seamless Multi-Language Fonts in Generated PDFs](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_non_english_fonts.htm&release=264.0.0&type=5)**  
    By enabling advanced text shaping for specific document processes, you can correct rendering issues for complex scripts in generated PDFs. Use the text shaper flag when you have documents containing non-English text that requires advanced text shaping settings. Doing so prevents unnecessary performance degradation for documents that contain standard English text.
- **[Manage Browser-Based Previewer](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_manage_browser_based_previewer.htm&release=264.0.0&type=5)**  
    Configure and use Salesforce’s browser-based file previewer to efficiently view files such as PDFs, DOCX, and PPTs directly within your browser. Seamlessly review contract documents, extracted data, and OmniScript outputs without the need for additional tools.