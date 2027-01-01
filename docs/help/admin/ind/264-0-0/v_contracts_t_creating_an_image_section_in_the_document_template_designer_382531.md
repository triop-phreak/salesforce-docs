---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d09fffef1abb055b045a1353bea3000d0fa29d675ff06602866b8717aa90a6e
title: Creating an Image Section in the Document Template Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_creating_an_image_section_in_the_document_template_designer_382531.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_an_image_section_in_the_document_template_designer_382531.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b82ba91b792b38b14380f3f3901eca50c5ccfda26e2d9c982bdc26b0ef860c6
description: An image section can include text, but provides special processing for images. Image sections insert images into the body of the contract document. You can also add text with the image. Image sections are useful for including company logos and product images.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Creating an Image Section in the Document Template Designer

An image section can include text, but provides special processing for images. Image sections insert images into the body of the contract document. You can also add text with the image. Image sections are useful for including company logos and product images.

To insert an image in a contract, the image must be stored in your Salesforce org. For more information about images in Salesforce, see [Upload and File Sharing Overview](https://help.salesforce.com/articleview?id=collab_files_uploading.htm&type=5) in the Salesforce Help.

If you add an image section to a Vlocity Web Template, and drag and drop that image section to change its sequence to number one before you save it, you may receive an error message stating that the section has not been saved. Then, you cannot insert an image. The only workaround is to delete the section and add it again. Remember to save sections before you resequence them.

To create an image section:

1. In the Document Template Designer, in a contract document template, click **Add New Section**.
    
    ![A screenshot of the Document Template Designer with Add new section to the far left and options for sections to the right.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_documenttemplatedesigner_documentsections.jpg)
2. Click **Image**.
3. Enter the section **Name**.
4. Select one or more of the following Section Properties:
    
    - To prevent users without the appropriate access from editing the section, select **Restricted**.
    - To start a new page when this section appears in the contract, select **New Page**.
    - To include the section name as a heading, select **Display Section Name**.
    - To repeat any table headers when they span multiple pages, select **Repeat Table Header in Word**.
5. Select one or more of the following Section Numbering options:
    
    - To use numbered headings, select **Auto Number**.
    - To reset the numbering when this section appears in the contract, select **Reset Auto Number**.
6. Using the rich text editor, enter and format the section content.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    In contracts, tables must have borders. You cannot use tables to mimic a document with columns.
7. To include a variable in the text, enter it in the following format:
    
    %%variable%%
    
    For example, `%%AccountName%%`
    
    For more information, see [Mapping Tokens in a Section](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_mapping_tokens_in_a_section_383691.htm&release=264.0.0&type=5 "Tokens, also known as variables, contain are placeholders for information from Salesforce fields or an input JSON source data structure. For example, you can insert a contact token that retrieves data from the Contract Name field or from a Omnistudio Data Mapper. Vlocity CLM generates the contract document by merging mapped contract data into the template, replacing tokens, and applying conditional logic to each contract section in the template.").
8. Click **Insert Image**.
    
    The **Pick an Image** dialog box opens.
    
    ![Pick an image dialog box showing folders in top section and image files in bottom section. Insert and close buttons in bottom right corner.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_pickanimagedialog.jpg)
9. Find and select the image.
10. Click **Insert**.
11. To include this section only if one or more specific products are present, see [Conditionalize a Section Using Product Lists](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_conditionalizing_a_section_using_product_lists_382815.htm&release=264.0.0&type=5 "You can conditionalize a section to appear only if one or more products appear in the header item. Basic conditions include or exclude sections based on products.").
12. To include this section based on more advanced conditions, see [Conditionalize a Section Using Entity Filters](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_conditionalizing_a_section_using_entity_filters_382835.htm&release=264.0.0&type=5 "You can include a Vlocity Web Template section in a contract only if certain criteria are met using entity filters. The entity filter operates on the Contract Line Item object.").
13. Click **Save Section**.