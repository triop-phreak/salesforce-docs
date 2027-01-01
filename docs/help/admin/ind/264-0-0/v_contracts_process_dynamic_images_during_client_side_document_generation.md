---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce8f5eee075ee467608cff441819cb9a3b88a3f978c89a28d6bd42763ac55103
title: Process Dynamic Images During Client-Side Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_process_dynamic_images_during_client_side_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_process_dynamic_images_during_client_side_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d52a1c74628644f9a9ca57c93f91e0b1207080037b4f5edc8aafa6a53e21c46
description: Using image tokens in a Microsoft Word or Microsoft PowerPoint document templates, you can now insert dynamic images in generated .docx and .pdf files. With dynamic image tokens you can insert images such as product images, barcodes, pie charts in your document. An image token format is {{IMG_<imagetokenname>}}, for example, {{IMG_header}}.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Process Dynamic Images During Client-Side Document Generation

Using image tokens in a Microsoft Word or Microsoft PowerPoint document templates, you can now insert dynamic images in generated .docx and .pdf files. With dynamic image tokens you can insert images such as product images, barcodes, pie charts in your document. An image token format is {{IMG\_<imagetokenname>}}, for example, `{{IMG_header}}`.

Why: You can use a single image, multiple images, and loop images. Image tokens can be placed anywhere within a document template, such as in paragraphs, tables, and text boxes. Use a token in a header or footer or within a repeating content section to pass an array of images. The height and width of the images can be defined in a Omnistudio Data Mapper Transform.

Where: This feature is available to all customers (new and existing) who upgrade to Summer '22.

Who: To design document templates, users need DocGen Designer or Contract Admin permissions. To generate documents, runtime permissions are needed.

How: To insert dynamic images into a generated document, first store the images in the Salesforce org. You can store the images in Static Resources, the Files, the Documents tab, or the Notes and Attachments of an object. Create custom text fields in the object. Map the uploaded images to the custom fields using the image API names. Add image tokens in the document template, provide data mapping in the Data Mappers (Extract and Transform), and then generate the document with dynamic images.

The image shows an example of a Word document with a list of products, their names, and their images. For each product, a dynamic image is inserted.

![The image shows an example of a Word document with a list of products, their names, and their images. For each product, a dynamic image is inserted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm238_dynamicimages.png)

## See Also

[Dynamic Images for Client-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_dynamic_images_for_client_side_document_generation.htm&release=264.0.0&type=5 "Using image tokens in a Microsoft Word or Microsoft PowerPoint document templates, you can insert dynamic images in generated .docx and .pdf files. With dynamic image tokens you can insert images such as product images, barcodes, pie charts in your document.")