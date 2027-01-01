---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bb1abfcef1e056d9f2c2ae98db7527baa4b0f11a3213dc65e1b7bc4b6af4443
title: Map Rich Text Tokens in the Omnistudio Data Mappers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_map_rich_text_tokens_in_the_dataraptors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_map_rich_text_tokens_in_the_dataraptors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fc6b31e4fefc77bd268e0a4db34a56dfd56b77c672bbc1b99c9d3c713b3b1a8
description: Using rich text tokens in the Microsoft Word document templates, you can insert rich text content in the generated .docx and .pdf files. The rich text token format is {{RTB_<richtexttokenname>}}, for example, {{RTB_Header}}.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Map Rich Text Tokens in the Omnistudio Data Mappers

Using rich text tokens in the Microsoft Word document templates, you can insert rich text content in the generated .docx and .pdf files. The rich text token format is {{RTB\_<richtexttokenname>}}, for example, {{RTB\_Header}}.

1. Create a Microsoft Word document with rich text tokens.
    
    For more information, see [Tokens in Microsoft Word or Microsoft PowerPoint Documents](https://help.salesforce.com/s/articleView?id=ind.v_contracts_tokens_in_microsoft_word_or_microsoft_powerpoint_documents.htm&release=264.0.0&type=5 "You can insert multiple types of tokens in a Microsoft Word or Microsoft PowerPoint document template, such as variables, repeating content, condition evaluation, dynamic images, hyperlinks, and rich text. During document generation, tokens are replaced with actual data in the generated document.").
    
    You can place rich text tokens anywhere within the document template, such as in a paragraph, table, text box, header, or footer. The rich text field allows you to format text using different fonts, colors, ordered and unordered lists, and hyperlinks. Rich text tokens must be placed in a new line in the document template. Here's an example of a .docx document with rich text tokens.
    
    ![This image shows image tokens being used in the header and within a table in a document template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm238__dynamicrichtext__2.png)
2. Create a Microsoft Word template.
    
    For more information, see [Creating a Microsoft Word or Microsoft PowerPoint Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_microsoft_word_or_microsoft_powerpoint_template_380211.htm&release=264.0.0&type=5 "Using Microsoft Word or Microsoft PowerPoint, create documents that contain formatted text, including tables of contents, tables, paragraphs, columns, and images. You can also include tokens, or variables, to merge data from a JSON source when you generate the document.").
    
    1. From the Token Mapping Method, select Data Mapper.
    2. Enter a Mapping Data Mapper Bundle Name. The Data Mapper Transform maps the field with the Id to the token in the document template. The Data Mapper Transform then transforms the tokens with actual data in the document.
    3. Enter a Data Extract Data Mapper Bundle Name. The Data Mapper Extract retrieves the field with the Id that identifies the image to be used in tokens.
3. Click ![Link icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/dataraptor_icon.png) icon next to the Data Extract Data Mapper Bundle Name field to open the Data Mapper Extract in a new browser tab.
    1. Create a Data Mapper Extract. For more information, see [Data Mapper Extract Overview](https://help.salesforce.com/s/articleview?id=xcloud.os_dataraptor_extract_overview_45843.htm&type=5).
    2. Define the Initial Extraction. For more information, see [Define the Initial Extraction](https://help.salesforce.com/s/articleview?id=xcloud.os_define_the_initial_extraction.htm&type=5).
        
        ![This image shows the extract tab of the Data Mapper Extract where we have specified contract as the object to be queried and Id as the filter.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm238__dynamicrichtext__3.png)
    3. Define Data Mapper Extract Output. For more information, see [Data Mapper Extract Output](https://help.salesforce.com/s/articleview?id=xcloud.os_dataraptor_extract_output.htm&type=5).
    4. In the Extract JSON Path field, select the source field for extraction.
    5. In the Output JSON Path field, specify the desired output path.
        
        ![This image shows the data mapping from the extraction step JSON to the output JSON in the Output tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm238__dynamicrichtext__4.png)
    6. Repeat the steps d and e to add all the rich text tokens source fields.
    7. In the Preview tab, enter the Salesforce object Id and execute to verify that the response pane displays a JSON structure containing the desired output.
        
        ![This image shows the Preview tab where the mapping you provided for the rich text has been executed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm238__dynamicrichtext__5.png)
    8. Go to the Output tab, copy the **Current JSON Output**, and save to use it later in your Data Mapper Transform. The Current JSON Output pane displays the structure that your output mappings specify.
4. Click ![Link icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/dataraptor_icon.png) icon next to the Mapping Data Mapper Bundle Name field to open the Data Mapper Transform in a new tab.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    You can map data on the Transforms tab in one of two ways: If the input and output names match, Use Quick Match to Map Data, else specify each mapping individually. For more information see [Data Mapper Transform Data Mappings](https://help.salesforce.com/s/articleview?id=xcloud.os_dataraptor_transform_data_mappings.htm&type=5).
    
    1. Create a Data Mapper Transform. For more information, see [Data Mapper Transform Overview](https://help.salesforce.com/s/articleview?id=xcloud.os_dataraptor_transform_overview.htm&type=5).
    2. In the Transform tab, paste the Current JSON Output code that you copied from the Data Mapper Extract into the Input JSON panel.
    3. Click **Quick Match**. The fields in the Input Mappings column come from the JSON code (Current JSON Output of the extractor). The fields in the Output Mappings column come from the tokens in the document template.
        
        ![This image shows two columns Input Mappings and Output Mappings. The fields in the Input Mappings column come from the JSON code (Current JSON Output of the extractor). The fields in the Output Mappings column come from the tokens in the document template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm238__dynamicrichtext__6.png)
    4. Click **Auto Match** to match the input and output fields.If fields don’t match automatically, drag fields from the Input column to the Output column.
        
        ![This image shows column Matched Mapping populated when the fields from the Input column to the Output column are matched.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm238__dynamicrichtext__7.png)
    5. Click **Save**.
5. Verify that the Data Mappers pull the information from the sObject and populate the document template.
    1. In the Document Template Designer, click **Test Template**.
    2. In the Object ID box, enter the object ID from where you want to pull the information and then click **Next**. The document is generated and the tokens are replaced with the rich text content.
        
        ![The image shows that the generated document has the tokens are replaced with the rich text content.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm238__dynamicrichtext__8.png)
        
        You can download the generated document either in .docx, or .pdf format by using the **Download Word**, or **Download PDF** button, respectively.