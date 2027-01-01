---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee929ed095cb1cb57894806e5fef6e9eb74bfd9f18d86a6988e8fa6da97c8601
title: Manage Custom Fonts in Omnistudio Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_manage_custom_fonts_docgen_two.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_manage_custom_fonts_docgen_two.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ca5a6f891153f3b9996518f3296bd7014ff52bdd83f59ab1cb4730bd6cf65cc
description: Custom fonts are managed in the Custom Fonts Library. Learn how to create the library, manage fonts, and sync fonts across different org environments.
products:
  - Omnistudio Document Generation
release: "264"
---
# Manage Custom Fonts in Omnistudio Document Generation

Custom fonts are managed in the Custom Fonts Library. Learn how to create the library, manage fonts, and sync fonts across different org environments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Guidelines for using custom fonts:

- Omnistudio Document Generation doesn't offer the default Microsoft fonts. To use Microsoft fonts, download these fonts, upload them to the custom fonts library, and sync to make them available for document generation.
- You can download additional extended font files from [Salesforce Industries Process Library](https://github.com/salesforce-misc/Salesforce-Contracts/tree/main/contract-lifecycle-management/fonts).
- Don't use the same custom font with different file extensions, like OTF and TTF, in the Custom Fonts Library, as this can cause problems during document generation.
- Use a unique name for each font file, including all folders in the Custom Fonts Library. If duplicate file names are uploaded, only one file will be available for synchronization to the servers.
- By default, the individual file size limit is 5 MB and font library size is 50 MB. The total size of the Custom Fonts Library must not exceed 100 MB. To increase these limits, contact your Salesforce account representative.
- The Custom Fonts Library supports up to three levels of subfolders.
- Zipped font files aren’t supported.
- For documents containing non-English text or complex scripts, enable advanced text shaping to correct rendering issues in generated PDFs. See [Render Seamless Multi-Language Fonts in Generated PDFs](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_non_english_fonts.htm&type=5&language=en_US).

To set up and begin using a custom font library, follow these instructions:

- **[Create and Manage Custom Fonts Library](https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_custom_font_library_docgen_two.htm&release=264.0.0&type=5)**  
    Set up a custom font library to store and organize the fonts needed for your organization’s documents.
- **[Sync Custom Fonts Across Orgs for Consistent Document Styling](https://help.salesforce.com/s/articleView?id=ind.doc_gen_sync_custom_fonts_docgen_two.htm&release=264.0.0&type=5)**  
    Syncing custom fonts maintains consistent formatting in generated documents when using Omnistudio Document Generation. Make sure to sync fonts whenever you add or delete custom fonts from the Docgen Custom Fonts Library.