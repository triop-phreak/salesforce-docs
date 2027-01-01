---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cd2fc6fb1440b0c70485e8746bca53d35b85cb98c5d0478ed2faa7386fce5e7
title: Map Hyperlink Tokens in the Omnistudio Data Mappers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_map_hyperlink_tokens_in_the_dataraptors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_map_hyperlink_tokens_in_the_dataraptors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a43b1bd54c5e4b912f95bccd13e54fe6d047cedb8909584d31c8c1edfce3da63
description: Using hyperlink tokens in the Microsoft Word or Microsoft PowerPoint document templates, you can insert dynamic URLs in the generated .docx and .pdf files.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Map Hyperlink Tokens in the Omnistudio Data Mappers

Using hyperlink tokens in the Microsoft Word or Microsoft PowerPoint document templates, you can insert dynamic URLs in the generated .docx and .pdf files.

The hyperlink token must start with HYP\_. The token format is {{HYP\_<hyperlinktokenname>}}, for example, {{HYP\_Salesforce Website}}. A text for the URL can be defined in the Omnistudio Data Mapper, for example, [Salesforce](https://www.salesforce.com). If a text isn't provided for the hyperlink, the URL appears blue and underlined in the generated document, for example, [https://www.salesforce.com](https://www.salesforce.com). The font and the style of the hyperlink token in the document overrides the default hyperlink font and style in the generated document. Hyperlink tokens support URL formats such as https and http.

1. Create a Microsoft Word document with hyperlink tokens.
    
    For more information, see [Tokens in Microsoft Word or Microsoft PowerPoint Documents](https://help.salesforce.com/s/articleView?id=ind.v_contracts_tokens_in_microsoft_word_or_microsoft_powerpoint_documents.htm&release=264.0.0&type=5 "You can insert multiple types of tokens in a Microsoft Word or Microsoft PowerPoint document template, such as variables, repeating content, condition evaluation, dynamic images, hyperlinks, and rich text. During document generation, tokens are replaced with actual data in the generated document.").
    
    You can place hyperlink tokens anywhere within the document template, such as in paragraphs, tables, and text boxes. Use a token in a header or footer or within a repeating content section to pass an array of hyperlinks. Here's an example of a .docx document with hyperlink tokens.
2. Create a Microsoft Word template.
    
    For more information, see [Creating a Microsoft Word or Microsoft PowerPoint Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_microsoft_word_or_microsoft_powerpoint_template_380211.htm&release=264.0.0&type=5 "Using Microsoft Word or Microsoft PowerPoint, create documents that contain formatted text, including tables of contents, tables, paragraphs, columns, and images. You can also include tokens, or variables, to merge data from a JSON source when you generate the document.").
    
    1. From the Token Mapping Method, select Data Mapper.
    2. Enter a Mapping Data Mapper Bundle Name.
        
        The Data Mapper Transform maps the field with the Id to the token in the document template. The Data Mapper Transform then transforms the tokens with actual data in the document.
    3. Enter a Data Extract Data Mapper Bundle Name.
        
        The Data Mapper Extract retrieves the field with the Id that identifies the image to be used in tokens.
3. Click icon next to the Data Extract Data Mapper Bundle Name field to open the Data Mapper Extract in a new browser tab.
    1. Create a Data Mapper Extract.
        
        For more information, see [Data Mapper Extract Overview](https://help.salesforce.com/s/articleview?id=xcloud.os_dataraptor_extract_overview_45843.htm&type=5).
    2. Define the Initial Extraction.
        
        For more information, see [Define the Initial Extraction](https://help.salesforce.com/s/articleview?id=xcloud.os_define_the_initial_extraction.htm&type=5).
    3. Define Data Mapper Extract Output.
        
        For more information, see [Data Mapper Extract Output](https://help.salesforce.com/s/articleview?id=xcloud.os_dataraptor_extract_output.htm&type=5).
    4. In the Extract JSON Path field, select the source field for extraction.
    5. In the Output JSON Path field, specify the desired output path.
    6. Repeat the steps d and e to add all the hyperlink tokens source fields.
    7. In the Preview tab, enter the Salesforce object Id and execute to verify that the response pane displays a JSON structure containing the desired output.
    8. Go to the Output tab, copy the **Current JSON Output**, and save to use it later in your Data Mapper Transform.
        
        The Current JSON Output pane displays the structure that your output mappings specify.
4. Click icon next to the Mapping Data Mapper Bundle Name field to open the Data Mapper Transform in a new tab.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    You can map data on the Transforms tab in one of two ways: If the input and output names match, use [Quick Match to Map Data](https://help.salesforce.com/s/articleview?id=xcloud.os_use_quick_match_to_map_data_46694.htm&type=5) , else specify each mapping individually. For more information see, [Data Mapper Transform Data Mappings](https://help.salesforce.com/s/articleview?id=xcloud.os_dataraptor_transform_data_mappings_46630.htm&type=5).
    
    1. Create a Data Mapper Transform.
        
        For more information, see [Data Mapper Transform Overview](https://help.salesforce.com/s/articleview?id=xcloud.os_dataraptor_transform_overview_46574.htm&type=5)
    2. In the Transform tab, paste the Current JSON Output code that you copied from the Data Mapper Extract into the Input JSON panel.
    3. Click **Quick Match**.
        
        The fields in the Input Mappings column come from the JSON code (Current JSON Output of the extractor). The fields in the Output Mappings column come from the tokens in the document template.
    4. Click **Auto Match** to match the input and output fields.
        
        If fields don’t match automatically, drag fields from the Input column to the Output column.
    5. Click **Save**.
    6. Additionally, you can define formulas in a Data Mapper to add text for the hyperlinks or to add text and hyperlinks. When you define a formula, you map its output to the output JSON (for extracts and transforms).
        
        For more information, see [Use Formulas in Data Mappers](https://help.salesforce.com/s/articleview?id=xcloud.os_use_formulas_in_dataraptors_47540.htm&type=5).
    7. Click **Quick Match**.
        
        The fields in the Input Mappings column come from the data you defined in the Formulas tab. The fields in the Output Mappings column come from the tokens in the document template.
    8. If fields don’t match automatically, drag fields from the Input column to the Output column.
    9. Click **Save**.
    10. Go to the Preview tab.
        
        Based on the mapping you provided, notice that for some hyperlink tokens, only the URL is listed, and for some hyperlink tokens both URL and text are available.
5. Verify that the Data Mappers pull the information from the sObject and populate the document template.
    1. In the Document Template Designer, click **Test Template**.
    2. In the Object ID box, enter the object ID from where you want to pull the information and then click **Next**.
        
        The document is generated and the tokens are replaced with the hyperlink content.
        
        You can download the generated document either in .docx, or .pdf format by using the **Download Word**, or **Download PDF** button, respectively.