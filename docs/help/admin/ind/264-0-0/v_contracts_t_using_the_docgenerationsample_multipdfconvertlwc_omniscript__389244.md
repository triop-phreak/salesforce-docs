---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3b0d26f5e9e39eeb48ce571d0f29c7e0d5e48a6c810c01918e8be12eb636b44
title: Using the docGenerationSample/multiPDFConvertLwc Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_using_the_docgenerationsample_multipdfconvertlwc_omniscript__389244.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_multipdfconvertlwc_omniscript__389244.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdb02cd668d3d4c5cbddde5ffa64f0dba2172c9add3213c618cb71a8ed8e0287
description: The multiPDFConvertLwc Omniscript converts a generated Microsoft Word (.docx) or Microsoft PowerPoint (.pptx) document into a .pdf. In addition, this Omniscript can convert more than one document at a time into .pdf files. You enter the Object ID, select different options for generating, and the Omniscript generates the .pdf documents.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Using the docGenerationSample/multiPDFConvertLwc Omniscript

The multiPDFConvertLwc Omniscript converts a generated Microsoft Word (.docx) or Microsoft PowerPoint (.pptx) document into a .pdf. In addition, this Omniscript can convert more than one document at a time into .pdf files. You enter the Object ID, select different options for generating, and the Omniscript generates the .pdf documents.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

For example, you can use this Omniscript If you want to send an existing contract to someone for review. In such a scenario you would want to send the contract in a .pdf format instead of a .docx or .pptx format.

1. multiPDFConvertLwc Omniscript Steps
2. multiPDFConvertLwc Omniscript Structure

- **[multiPDFConvertLwc Omniscript Steps](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_multipdfconvertlwc_omniscript_steps_389256.htm&release=264.0.0&type=5)**  
    The end user can use the multiPDFConvertLwc Omniscript to convert a generated Microsoft Word (.docx) or Microsoft PowerPoint (.pptx) document into a .pdf.
- **[multiPDFConvertLwc Omniscript Structure](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_multipdfconvertlwc_omniscript_structure_389283.htm&release=264.0.0&type=5)**  
    Review these properties in this Omniscript. If you want to customize the Omniscript, cloning and renaming a copy of this Omniscript is recommended.
- **[Search for Docx Content Version IDs from Developer Console](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_search_for_docx_content_version_ids_from_developer_console__389350.htm&release=264.0.0&type=5)**  
    The PDFConvertLwc Omniscript uses the ID of either a previously generated .docx or .pptx document to convert Microsoft Word and Microsoft PowerPoint documents into .pdf files.