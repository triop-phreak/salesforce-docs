---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6e43360f6eaa29d0539026aa4dea678df9251a5f3fa19097c9157c9f63d5acb
title: Map Rich Text Tokens in Omnistudio Data Mapper for Salesforce Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_doc_gen_map_rich_text_tokens_in_the_dataraptors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_doc_gen_map_rich_text_tokens_in_the_dataraptors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9929b9332292f42547d55a222e5330ad82a8f40f2f50b465636be8a6b9ea16c
description: Use rich text tokens in Microsoft Word document templates, to insert rich text content in the generated DOCXand PDF files. The rich text token format is {{RTB_<richtexttokenname>}}, for example, {{RTB_Header}}.
products:
  - Salesforce Doc Gen
release: "264"
---
# Map Rich Text Tokens in Omnistudio Data Mapper for Salesforce Document Generation

Use rich text tokens in Microsoft Word document templates, to insert rich text content in the generated DOCXand PDF files. The rich text token format is {{RTB\_<richtexttokenname>}}, for example, {{RTB\_Header}}.

1. Create a Microsoft Word document with rich text tokens.
    
    Place rich text tokens anywhere in the document template, such as in a paragraph, table, text box, header, or footer. In the rich text field, you can format text by using different fonts, colors, ordered and unordered lists, and hyperlinks. Place the rich text tokens on a new line in the document template. Here's an example of a DOCX document with rich text tokens.
    
    ![Image tokens used in the header and in a table in a document template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/resources-product/images/doc_gen/clm238__dynamicrichtext__2.png)
2. Create a Microsoft Word template.
    1. In Token Mapping Method, select **Data Mapper**.
    2. Enter a mapping Data Mapper bundle name.
        
        The Data Mapper Transform maps the field with the ID to the token in the document template. The Data Mapper Transform then transforms the tokens with actual data in the document.
    3. Enter a data extract Data Mapper bundle name.
        
        The Data Mapper Extract retrieves the field with the ID of the image to be used in tokens.
3. To open the Data Mapper Extract on a new browser tab, click the ![Link icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/resources-product/images/doc_gen/dataraptor_icon.png) icon next to the Data Extract Data Mapper Bundle Name field.
    1. Create a Data Mapper Extract.
        
        See [Data Mapper Extract Overview](https://help.salesforce.com/s/articleview?id=xcloud.os_dataraptor_extract_overview_45843.htm).
    2. Define the Initial Extraction.
        
        See [Define the Initial Extraction](https://help.salesforce.com/s/articleview?id=xcloud.os_define_the_initial_extraction.htm).
        
        ![Extract tab of the Data Mapper Extract where we specified contract as the object to be queried and Id as the filter.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/resources-product/images/doc_gen/clm238__dynamicrichtext__3.png)
    3. Define Data Mapper Extract Output.
        
        See [Data Mapper Extract Output](https://help.salesforce.com/s/articleview?id=xcloud.os_dataraptor_extract_output.htm).
    4. In EXTRACT JSON PATH, select the source field for extraction.
    5. In OUTPUT JSON PATH, specify the output path.
        
        ![Data mapping from the extraction step JSON to the output JSON on the Output tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/resources-product/images/doc_gen/clm238__dynamicrichtext__4.png)
    6. Add all rich text tokens source fields.
    7. On the PREVIEW tab, enter the Salesforce object ID and click **Execute** to verify that the response pane shows a JSON structure containing the desired output.
        
        ![Preview tab where the mapping that you provided for the rich text is executed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/resources-product/images/doc_gen/clm238__dynamicrichtext__5.png)
    8. On the OUTPUT tab, copy the Current JSON Output, and save it to use it later in your Data Mapper Transform.
        
        The Current JSON Output pane shows the structure that your output mappings specify.
4. Click the ![Link icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/resources-product/images/doc_gen/dataraptor_icon.png) icon next to the Mapping Data Mapper Bundle Name field to open the Data Mapper Transform on a new tab.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)
    
    Note
    
    Map data on the Transforms tab in one of these ways: If the input and output names match, Use Quick Match to Map Data. See ​[Use Quick Match to Map Data](https://help.salesforce.com/s/articleview?id=xcloud.os_use_quick_match_to_map_data.htm). Else, specify each mapping individually. See, [Data Mapper Transform Data Mappings](https://help.salesforce.com/s/articleview?id=xcloud.os_dataraptor_transform_data_mappings_46630.htm).
    
    1. Create a Data Mapper Transform.
        
        See [Data Mapper Transform Overview](https://help.salesforce.com/s/articleview?id=xcloud.os_dataraptor_transform_overview.htm).
    2. On the Transform tab, in the Input JSON panel, paste the Current JSON Output code that you copied from the Data Mapper Extract.
    3. Click **Quick Match**.
        
        The fields in the Input Mappings column come from the JSON code (Current JSON Output of the extractor). The fields in the Output Mappings column come from the tokens in the document template.
        
        ![The Input Mappings and Output Mappings columns.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/resources-product/images/doc_gen/clm238__dynamicrichtext__6.png)
    4. Click **Auto Match** to match the input and output fields.
        
        If the fields don't match automatically, drag fields from the Input column to the Output column.
        
        ![The Matched Mapping column is populated when the fields from the Input column to the Output column are matched.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/resources-product/images/doc_gen/clm238__dynamicrichtext__7.png)
    5. Save your changes.