---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca4bdc8ee2668556e09a63ebb4bb83e5691b779b765c030b69463fffcdd8b518
title: Configure Omnistudio Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_docgen_two.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_docgen_two.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d359fab5ba26d04894efaf1a5dbbedc4c7a672e1916bf38970d8eae9b8694fe2
description: Omnistudio Document Generation helps you generate various types of documents such as quotes, proposals, and contracts by using Salesforce data. Learn how to set up document generation, implement custom fonts, and create digital experience users.
products:
  - Omnistudio Document Generation
release: "264"
---
# Configure Omnistudio Document Generation

Omnistudio Document Generation helps you generate various types of documents such as quotes, proposals, and contracts by using Salesforce data. Learn how to set up document generation, implement custom fonts, and create digital experience users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Prerequisites

Before you can use Omnistudio Document Generation, install the Omnistudio Foundation package and perform the post installation configuration.

- [Omnistudio Installation and Upgrade](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_release_summary_for_installation_and_upgrade.htm&language=en_US&type=5)
- [Post Install and Upgrade Steps for Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_post_install_steps_for_foundation_document_generation__389397.htm&release=264.0.0&type=5 "Omnistudio Document Generation relies on the Omnistudio Foundation package. Install the package, then perform the post install or post upgrade tasks.")

Next configure Omnistudio Document Generation features. Follow these instructions:

- **[Personas and Permission Set Licenses for Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_permission_set_licenses_for_omnistudio_docgen.htm&release=264.0.0&type=5)**  
    Users interact with document generation in different ways, depending on their roles and the specific features being used. Personas define what different types of users can do with Omnistudio Document Generation. Each persona is mapped to specific responsibilities and permission sets that determine the level of access a user has.
- **[Configure Browser-Based Preview for Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_permissions_browser_based_previewer_docgen_two.htm&release=264.0.0&type=5)**  
    Configure the browser and remote site settings for proper handling of PDF files in the previewer. Use the document preview feature for clear rendering of formatting and visual elements for files such as PDF, DOCX, and PPT directly within the browser.
- **[Configure Omnistudio Document Generation Process Object Permissions Industries Managed Packages](https://help.salesforce.com/s/articleView?id=ind.doc_gen_object_permissions_for_docgen_two.htm&release=264.0.0&type=5)**  
    In the Industries Communications, Media, Energy & Utilities (CME), Insurance (INS), Vlocity Government (PS), and Omnistudio for Managed Packages, not all document generation objects are accessible by default through the DocGen permission sets. Assign additional permissions for these objects to ensure successful document generation.
- **[Manage Custom Fonts in Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_manage_custom_fonts_docgen_two.htm&release=264.0.0&type=5)**  
    Custom fonts are managed in the Custom Fonts Library. Learn how to create the library, manage fonts, and sync fonts across different org environments.
- **[Dynamic Images in Server-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_serverside_dynamic_images_one.htm&release=264.0.0&type=5)**  
    Insert images such as product photos, barcodes, or pie charts in your generated DOCX and PDF documents by using image tokens in a Microsoft Word or Microsoft PowerPoint document template.
- **[Set Up Digital Experience Users for Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_setup_digital_experience_users_docgen_two.htm&release=264.0.0&type=5)**  
    Give Customer Community (CC), Customer Community Plus (CCplus), and Partner Community users permissions for the Document Generation Processes object. Additionally, grant read and edit access for specific fields for a successful document generation from the digital experience sites.
- **[Set Up Community Guest Users for Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_setup_guest_user_docgen_two.htm&release=264.0.0&type=5)**  
    Assign read and create permissions for the Document Generation Processes object within the custom permission sets. Additionally, grant read and edit access for specific fields for a successful document generation from the digital experience sites.
- **[Considerations for Earlier Versions of Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_postupgrade_postinstall_docgen_two.htm&release=264.0.0&type=5)**  
    Most Salesforce customers are using the modern version of Omnistudio Document Generation, sometimes called "Document Generation 2.0". However, if you haven't upgraded to "Document Generation 2.0", you will need to take action to bring your org up to speed.