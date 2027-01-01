---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b09392fb02b4800c5e63581d6393f8197d1d9b112a025835ac7fa4b43004e7e
title: Embedding Fonts in a Microsoft Word or PowerPoint Document
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_embedding_fonts_in_a_microsoft_word_or_powerpoint_document_380348.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_embedding_fonts_in_a_microsoft_word_or_powerpoint_document_380348.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43871715a7df18c6a72aad1c98aef4298457c8abd3f143c96be79bba104c61fc
description: When you generate PDF documents using the Vlocity Client-Converter as your setting, you must embed fonts in Microsoft Word or PowerPoint. When you embed fonts, the document saves those fonts and the user will see those fonts regardless of whether the fonts are installed on their own computer.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Embedding Fonts in a Microsoft Word or PowerPoint Document

When you generate PDF documents using the Vlocity Client-Converter as your setting, you must embed fonts in Microsoft Word or PowerPoint. When you embed fonts, the document saves those fonts and the user will see those fonts regardless of whether the fonts are installed on their own computer.

If you don't embed the fonts, the Vlocity Client-Converter must substitute fonts if the user doesn't have those fonts installed and the substitutions may be different than your intended output (especially with symbol fonts.)

For details on how to embed fonts, see the Microsoft article "[Embed fonts in Word or PowerPoint.](https://support.office.com/en-us/article/embed-fonts-in-word-or-powerpoint-cb3982aa-ea76-4323-b008-86670f222dbc)"

For more details about using the Vlocity Client-Converter setting, see [Understanding PDF Conversion in CLM](https://help.salesforce.com/s/articleView?id=ind.v_contracts_understanding_pdf_conversion_in_clm.htm&release=264.0.0&type=5 "Starting with Summer '19, CLM converts generated files to .pdf format using conversion options based on the type of template. CLM uses the PDFGenerationSource custom setting to control what conversion option to use. Based on what you select and the template type you're using, this affects the availability of the documents that you can download and attach after generating documents.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

Even if you embed fonts, Microsoft may not embed fonts due to certain licensing rights. In such cases Vlocity will replace them with standard substitute fonts in the generated PDF.