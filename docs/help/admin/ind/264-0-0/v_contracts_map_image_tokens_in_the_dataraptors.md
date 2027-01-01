---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 956207a0d5e0703810b369b72d0369e90ad8e46ed2ee579cc3e43fa423afc861
title: Map Image Tokens in the Omnistudio Data Mappers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_map_image_tokens_in_the_dataraptors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_map_image_tokens_in_the_dataraptors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ea7197b1ae876fb587c75e0620925f2b8047ae6759bd9eaa65a46d79d346c3f
description: Using image tokens in the Microsoft Word or Microsoft PowerPoint document templates, you can insert dynamic images in the generated .docx and .pdf files. The image token must start with IMG_, for example, {{IMG_header}}. Salesforce supports the use of single image, multiple image, and loop image tokens. Using Omnistudio Data Mappers you can extract the images from the org and also define the height and width of the images.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Map Image Tokens in the Omnistudio Data Mappers

Using image tokens in the Microsoft Word or Microsoft PowerPoint document templates, you can insert dynamic images in the generated .docx and .pdf files. The image token must start with IMG\_, for example, {{IMG\_header}}. Salesforce supports the use of single image, multiple image, and loop image tokens. Using Omnistudio Data Mappers you can extract the images from the org and also define the height and width of the images.

1. Create a Microsoft Word document with image tokens.
    
    For more information, see [Tokens in Microsoft Word or Microsoft PowerPoint Documents](https://help.salesforce.com/s/articleView?id=ind.v_contracts_tokens_in_microsoft_word_or_microsoft_powerpoint_documents.htm&release=264.0.0&type=5 "You can insert multiple types of tokens in a Microsoft Word or Microsoft PowerPoint document template, such as variables, repeating content, condition evaluation, dynamic images, hyperlinks, and rich text. During document generation, tokens are replaced with actual data in the generated document.").
    
    You can place the image tokens anywhere within the document template body, such as paragraphs, tables, and text boxes. You can also place the image token in header and footer, or within a repeating content section to pass an array of images. Here's an example of a .docx document with image tokens.
    
    ![This image shows a document template that has image tokens inserted within a header, table, and body of a document.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm238_dynamicimages_1.png)
2. Create a Microsoft Word template.
    
    For more information, see [Creating a Microsoft Word or Microsoft PowerPoint Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_microsoft_word_or_microsoft_powerpoint_template_380211.htm&release=264.0.0&type=5 "Using Microsoft Word or Microsoft PowerPoint, create documents that contain formatted text, including tables of contents, tables, paragraphs, columns, and images. You can also include tokens, or variables, to merge data from a JSON source when you generate the document.").
    
    1. From the Token Mapping Method, select Data Mapper.
    2. Enter a Mapping Data Mapper Bundle Name. The Data Mapper Transform maps the field with the Id to the token in the document template. The Data Mapper Transform then transforms the tokens with actual data in the document.
    3. Enter a Data Extract Data Mapper Bundle Name. The Data Mapper Extract retrieves the field with the Id that identifies the image to be used in tokens.
    
    1. From the Token Mapping Method, select Data Mapper.
    2. Enter a Mapping Data Mapper Bundle Name. The Data Mapper Transform maps the field with the Id to the token in the document template. The Data Mapper Transform then transforms the tokens with actual data in the document.
    3. Enter a Data Extract Data Mapper Bundle Name.
3. Click ![Link icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/dataraptor_icon.png) icon next to the Data Extract Data Mapper Bundle Name field to open the Data Mapper Extract in a new browser tab.
    1. Create a Data Mapper Extract. For more information, see [Data Mapper Extract Overview](https://help.salesforce.com/s/articleview?id=xcloud.os_dataraptor_extract_overview.htm&type=5).
    2. Define the Initial Extractions. For more information, see [Define the Initial Extraction](https://help.salesforce.com/s/articleview?id=xcloud.os_define_the_initial_extraction.htm&type=5).
    3. From the list of Salesforce object tables, select one based on where you’ve uploaded your image.
        
        - Files: **ContentDocument**
        - Notes & Attachments: **Attachment**
        - Documents: **Document**
        - Static Resources: **StaticResource**
            
            ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)
            
            Important
            
            All the images that you want to render in the same generated document must be stored in a single repository.
        
        ![This image shows the extract tab of the Data Mapper Extract where we have specified the objects to be queried in the Extract Output Path and the filters to be used for the extraction.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm238_dynamicimages_2.png)
        
        In this example, we use the content document table to retrieve the content Id of the image from the object using the title as filter.
        
        Set the Extract Output Path to contractObject:<contentdocumentname> and the filter to **Title** = **contractObject:<custom image field API name>** to map the content document with the custom image field Id. For example, contractObject:ins\_238\_\_Header\_\_c.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
        
        Note
        
        Here, ins\_238\_\_Header\_\_c is the image API field name where the image is stored. With this image name the system queries the content document table to fetch the content Id. Alternatively, you can use the sObject Id to pass to the Data Mapper Extract.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)
        
        Important
        
        For images uploaded in documents, you must use **name** as the filter instead of **title**.
    4. Repeat the steps a to c to map all the images with custom image source fields.
    5. Define Data Mapper Extract Output. For more information, see [Data Mapper Extract Output](https://help.salesforce.com/s/articleview?id=xcloud.os_dataraptor_extract_output.htm&type=5).
    6. In the Extract JSON Path field, select the source field for extraction.
    7. In the Output JSON Path field, specify the desired output path.
    8. Repeat the steps f and g to add all the tokens in the document template with a source field.
        
        ![This image shows the data mapping from the extraction step JSON to the output JSON in the Output tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm238_dynamicimages_3.png)
    9. In the Preview tab, enter the Salesforce object Id and execute to verify that the response pane displays a JSON structure containing the desired output.
        
        ![This image shows the preview tab. A JSON structure containing the desired output. The image Id has been pulled from the desired objects.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm238_dynamicimages_4.png)
    10. Go to the Output tab, copy the **Current JSON Output**, and save to use it later in your Data Mapper Transform. The Current JSON Output pane displays the structure that your output mappings specify.
4. Click ![Link icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/dataraptor_icon.png) icon next to the Mapping Data Mapper Bundle Name field to open the Data Mapper Transform in a new tab.
    1. Create a Data Mapper Transform. For more information, see [Data Mapper Transform Overview](https://help.salesforce.com/s/articleview?id=xcloud.os_dataraptor_transform_overview.htm&type=5).
    2. Additionally, you can define formulas in a Data Mapper to specify the height, and width of the images. When you define a formula, you map its output to the output JSON (for extracts and transforms). For more information, see [Use Formulas in Data Mappers](https://help.salesforce.com/s/articleview?id=xcloud.os_use_formulas_in_dataraptors.htm&type=5).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
        
        Note
        
        Salesforce recommends defining either height or width for an image so that the ratio of the original image between height and width is maintained.
        
        - If height or width isn’t defined, the image is rendered in its original size.
        - If only height or only width is defined, the system proportionally scales the image size based on the original height and width.
            
            For example, if the original image size is 100 x 100 pixels and you define the height as 20, then the application sets the size to 20 x 20 pixels.
        - If height and width are defined, the image is rendered based on the defined height and width.
        
        ![This image shows the defined formulas in a Data Mapper. For example the Formula tab has 200 and Formula Result Path field has footer\_width.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm238_dynamicimages_7.png)
    3. In the Transform tab, paste the Current JSON Output code that you copied from the Data Mapper Extract into the Input JSON panel.
    4. Click **Quick Match**. The fields in the Input Mappings column come from the JSON code you pasted into the Input JSON panel and the formulas you defined in the Formulas tab. The fields in the Output Mappings column come from the document template.
        
        ![This image shows two columns Input Mappings and Output Mappings. The fields in the Input Mappings column come from the JSON code you pasted into the Input JSON panel and the formulas you defined in the Formulas tab. The fields in the Output Mappings column come from the document template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm238_dynamicimages_5.png)
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
        
        Note
        
        For each image token in the document template, there are three output mappings: height, source (src), and width. The src is mandatory because it uses the image Id. The height and width are optional. If you don't define the height and width, the image renders in its original size in the document.
    5. Drag fields from the Input column to the Output column to match the fields.
        
        ![This image shows column Matched Mapping populated when the fields from the Input column to the Output column are matched.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm238_dynamicimages_6.png)
    6. Click **Save**. The Transform tab is populated. The Input JSON path matches the output from the Data Mapper Extract. The Output JSON path matches the tokens in the document template.
        
        ![This image shows a populated Transform tab. The Input JSON path matches the output from the Data Mapper Extract. The Output JSON path matches the tokens in the document template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm238_dynamicimages_8.png)
    7. Click **Edit** and change the Output Type to **JSON**, and then click **Save**.
    8. Go to the Preview tab, and verify the sObject source (src) for the image tokens.
        
        ![This image shows the Preview tab where the mapping you provided has been executed. For some image tokens only the source is listed and for some image tokens both source, width, or height is available.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm238_dynamicimages_9.png)
5. Verify that the Data Mappers pull the information from the Contract object and populate the document template.
    1. In the Document Template Designer, click **Test Template**.
    2. In the Object ID box, enter the object ID from where you want to pull the information and then click **Next**. The document is generated and the tokens are replaced with the images.
        
        ![The image shows that the generated document has the tokens are replaced with the images.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm238_dynamicimages_10.png)
        
        You can download the generated document either in .docx, or .pdf format by using the **Download Word**, or **Download PDF** button, respectively.