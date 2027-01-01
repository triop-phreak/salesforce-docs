---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0ecaa55213ab0561e84394659d5fdadaefcd236d1615bea634b21a1dee0e9c4
title: multiPDFConvertLwc Omniscript Steps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_multipdfconvertlwc_omniscript_steps_389256.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_multipdfconvertlwc_omniscript_steps_389256.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e3ed45cbffd96d0a50a5df3ff22bd3c73e6857083009209d6c3f2c4280fcf25
description: The end user can use the multiPDFConvertLwc Omniscript to convert a generated Microsoft Word (.docx) or Microsoft PowerPoint (.pptx) document into a .pdf.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# multiPDFConvertLwc Omniscript Steps

The end user can use the multiPDFConvertLwc Omniscript to convert a generated Microsoft Word (.docx) or Microsoft PowerPoint (.pptx) document into a .pdf.

## Enter Object ID

You enter the object ID, such as contract ID.

**ObjectId** Salesforce Object ID

![In this window enter the ID of the Salesforce Object from which you want to retrieve data for the document.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_multipdfconvertlwcomniscript_step1.png)

## Generation Options

You can use the default values, or you can select different values for downloading, attaching, document generation, and .pdf generation. You can select the option of **\--clear--** if you want the fields to be blank.

If the fields are blank, the Omniscript uses the settings in the document template and if they aren't set there, the Omniscript uses the organization-level settings.

**Docx Content Version Ids** The ID of a previously generated .docx or .pptx document to be converted to .pdf. Use commas to separate the Content Version Ids. You can get the content version Ids from the Developer Console. See [Search for Docx Content Version IDs from Developer Console](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_search_for_docx_content_version_ids_from_developer_console__389350.htm&release=264.0.0&type=5 "The PDFConvertLwc Omniscript uses the ID of either a previously generated .docx or .pptx document to convert Microsoft Word and Microsoft PowerPoint documents into .pdf files.").

![From the generation options window you can select values for downloading, attaching, document generation, and .pdf generation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_multipdfconvertlwcomniscript_step2.png)

## Generate Document

The Omniscript generates the document, and you can download the document according to your generation options.

![The Generate Document display the generated document, and you can download the document from this window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_multipdfconvertlwcomniscript_step3.png)