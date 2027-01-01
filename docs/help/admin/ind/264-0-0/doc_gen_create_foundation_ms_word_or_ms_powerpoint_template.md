---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55cea177a77355217e8ca6effb68075c2715c752ad53090072d4828089a434a8
title: Create a Microsoft Word or Microsoft PowerPoint Template for Omnistudio Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_create_foundation_ms_word_or_ms_powerpoint_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_foundation_ms_word_or_ms_powerpoint_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1653716e0ba7c4696f83279da06d83f73abda5f76f8db0549325dd3971d1c27
description: Using Microsoft Word or Microsoft PowerPoint, create documents that contain formatted text, including tables of contents, tables, paragraphs, columns, and images. You can also include tokens, or variables, to merge data from a JSON source when you generate the document.
products:
  - Omnistudio Document Generation
release: "264"
---
# Create a Microsoft Word or Microsoft PowerPoint Template for Omnistudio Document Generation

Using Microsoft Word or Microsoft PowerPoint, create documents that contain formatted text, including tables of contents, tables, paragraphs, columns, and images. You can also include tokens, or variables, to merge data from a JSON source when you generate the document.

To import the data, you can use a Omnistudio Data Mapper or create a custom class using multiple Data Mappers or queries to retrieve large amounts of data (for example, over 1,000 records).

After you complete the document, you create a document template and drag the file into the document template designer. The Document Template object is a container to hold the .docx or .pptx file.

If you include a table of contents in your Microsoft Word document, you can refresh the table of contents in the Microsoft Word file.

To create a Microsoft Word or Microsoft PowerPoint document template:

1. Create a document in Microsoft Word or Microsoft PowerPoint.
    
    To include tokens, see [Tokens in Microsoft Word or Microsoft PowerPoint Documents](https://help.salesforce.com/s/articleView?id=ind.doc_gen_tokens_in_microsoft_word_or_microsoft_powerpoint_documents.htm&release=264.0.0&type=5 "You can insert multiple types of tokens in a Microsoft Word or Microsoft PowerPoint document template, such as variables, repeating content, condition evaluation, dynamic images, hyperlinks, and rich text. During document generation, tokens are replaced with actual data in the generated document. To avoid incorrect token replacements, use unique token names for each object level. If both parent and child objects use the same token name (for example, {{IMG_image1}}, and the child token is empty, the system may insert the parent’s value into the child section during document generation.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)
    
    Note
    
    We recommend creating templates using Microsoft Word or Microsoft PowerPoint in a Windows environment.
2. Using the App Launcher, go to **Document Template Designer**. Select **DOCX or PPTX Template**.
3. Click **New**.
4. Enter the **Name**.
5. From the **Template Type** list, select **Microsoft Word .DOCX Template** or **Microsoft PowerPoint .PPTX Template**.
6. The **Token Mapping Method** determines how the template's tokens are populated. Select one of the following:
    
    A Data Mapper can be associated with up to two document templates. When a second document template is created with the same Data Mapper, the system creates a versioned copy, for example {DMname}V1. However, attempting to use the same Data Mapper for a third template results in an error. To prevent this issue, make sure that each template has a unique Data Mapper.
    
    - **OmniDataTransform**: Enter a **Mapping Data Mapper Bundle Name** to transform data and a **Data Extract Data Mapper Bundle Name** to retrieve Salesforce data. For details about creating Data Mappers, see [Omnistudio Data Mappers](https://help.salesforce.com/s/articleview?id=xcloud.os_omnistudio_dataraptors_45587.htm&type=5).
    - **Custom Class**: Enter a **Mapping Data Mapper Bundle Name** name. For details about defining a custom class, see [Using a Custom Class in Templates for Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_using_a_custom_class_in_a_foundation_document_template_393121.htm&release=264.0.0&type=5 "You must include the following when you create a custom class to use in a Microsoft Word or Microsoft PowerPoint document template.").
7. Select the **Document Generation Mechanism**. See [Client-Side and Server-Side Document Generation Compared](https://help.salesforce.com/s/articleView?id=ind.doc_gen_client_side_server_side_docgen_compared_392343.htm&release=264.0.0&type=5 "Omnistudio Document Generation provides both client-side and server-side document generation. To help you decide when to use each method, learn about their common use cases and limitations.").
8. Drag the .docx or .pptx file from your computer into the document template designer, or click **Browse** to find the .docx or .pptx file.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)
    
    Note
    
    Don't enable content control while designing a new .docx template.
9. Click **Save Template Details**.
    
    After you activate the Document Template, you can’t delete the Microsoft Word or PowerPoint file associated with it.