---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0c756b766ec922266ab75832164f6e491d237298a796d4ccdd74f690556c087
title: Context Section Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_context_section_considerations_380853.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_context_section_considerations_380853.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f12cc5a43cde02dc12865d050166ed06f75349bb4bdf0086af8c983e772a16b
description: These guidelines for reconciling documents based on Microsoft Word DOCX templates can help you avoid errors when you create templates with context sections.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Context Section Considerations

These guidelines for reconciling documents based on Microsoft Word DOCX templates can help you avoid errors when you create templates with context sections.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is available for ​Salesforce Industries Communications, Media, and Energy Fall '20 and higher users.

If you have context sections that are one page long on average, CLM supports documents with up to 80 sections. If each of those sections has 430 words or less, with 2,944 characters (including spaces) or less, CLM can support those sections.

## Troubleshooting

You might see the following errors if you didn't consider the page length, number of sections, number of words, or number of characters.

## "Apex Heap Size Too Large"

This error can occur for the following reasons:

- The document template has too many context sections.
- The context section is too long.
- The section contains too many lists and numbers. To fix this issue, try separating the lists into separate sections.
- The section contains a large table.
- The section contains more than one font style and size.
- The section contains wrong spelling and grammar. To fix this issue, try to minimize the words being tagged as wrong spelling or wrong grammar by clicking them and selecting 'Ignore all' or 'Add to dictionary'.

## "Section Content Too Long"

This error can occur for the following reasons:

- The section contains too many lists and numbers. To fix this issue, try separating the lists into separate sections.
- The section contains a large table.
- The section contains more than one font style and size.

## "Reconcile Word Doc button isn't available on the Contract Document panel"

If you use a processed DOCX file that already has Contract Section and Clause Section boundaries to create a DOCX template, then the **Reconcile Word Doc** button isn't available on the **Contract Document** panel. The document reconciliation process can't be initiated, because the attached DOCX file already has section boundaries instead of context and clause section tokens.

The section boundaries are rectangular boxes around each contract or clause section, as shown in this image:

![The section boundaries are rectangular boxes around each contract or clause section. In the image the Contract Section Boundary has a blue shaded header on the left surrounding the section with a thin blue border.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_3611_reconcile_word_doc.png)

In DOCX templates, use a DOCX document with context section start {{CS: <context token>}} and end {{\*CS: <context token>}} and clause section {{CL:<clause token>}} tokens for creating section boundaries during document generation. See [Reconcile Documents for Microsoft Word DOCX Templates](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_reconcile_documents_for_microsoft_word_docx_templates_380737.htm&release=264.0.0&type=5 "To track changes in documents for Microsoft Word DOCX templates, you must configure custom settings, contract type settings, and set up context sections or clause sections.")