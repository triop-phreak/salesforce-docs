---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10adc88adcb960e1817d52130f18e1302b7f17682871efb19c3ba820df6d8cb0
title: Search for Docx Content Version IDs from Developer Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_search_for_docx_content_version_ids_from_developer_console__389350.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_search_for_docx_content_version_ids_from_developer_console__389350.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcd35a59ba6ed36fcc4eb28f647375af9b8dc070581ab6b3e5d0584b815dbecc
description: The PDFConvertLwc Omniscript uses the ID of either a previously generated .docx or .pptx document to convert Microsoft Word and Microsoft PowerPoint documents into .pdf files.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Search for Docx Content Version IDs from Developer Console

The PDFConvertLwc Omniscript uses the ID of either a previously generated .docx or .pptx document to convert Microsoft Word and Microsoft PowerPoint documents into .pdf files.

You can get the content version IDs of the.docx and .pptx files from Developer Console.

1. Click the gear icon, and then click **Developer Console**.
2. Scroll down to the Query Grid, and then click the **Query Editor** tab.
3. In the blank field, paste the Select id, title, publishstatus from ContentVersion query.
    
    ![In the query editor tab you can enter the IDs that you want to convert to .pdf by using the multiPDFConvert Omniscript.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_content_version_ids_step1.png)
4. Click **Execute**.
    
    The query results appear.
5. Copy the IDs that you want to convert to .pdf by using the multiPDFConvert Omniscript. For more information, see [Using the docGenerationSample/multiPDFConvertLwc Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_multipdfconvertlwc_omniscript__389244.htm&release=264.0.0&type=5 "The multiPDFConvertLwc Omniscript converts a generated Microsoft Word (.docx) or Microsoft PowerPoint (.pptx) document into a .pdf. In addition, this Omniscript can convert more than one document at a time into .pdf files. You enter the Object ID, select different options for generating, and the Omniscript generates the .pdf documents.")