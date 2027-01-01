---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6488ac8490acac8a93e02cf57485cbea00c50b55b0e57870d70362c41abf95a
title: Change the Product Attribute Display Sequence in the Product Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_change_the_product_attribute_display_sequence_in_the_product_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_change_the_product_attribute_display_sequence_in_the_product_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00d5691eb84e3a0e53ffb0715c9ce8d296de4d7d3caec6b5d7baad695007f15b
description: In the product catalog, you can override or update the display sequence for the attribute and the attribute category in the context of the product.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Change the Product Attribute Display Sequence in the Product Console

In the product catalog, you can override or update the display sequence for the attribute and the attribute category in the context of the product.

An attribute category contains a set of attributes with a default display sequence. When the attributes are associated with a product, the attribute display sequences are inherited. You can choose to either accept or override the default display sequence of the attributes within the attribute category.

For a standalone product, the ability to change the attribute display sequence is on the attribute assignment. The display sequence of an attribute represents the order of an attribute within an attribute category.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

- Product: iPhone8:
    
    - Attr.Category: Mobile\_Handset (Seq:11): This sequence represents the sequence of attribute category for the iPhone8.
        
        - Attr: 1. Color (Red, White, Black): 1 represents the sequence of attributes within the Mobile\_Handset category.
        - Attr: 2. Storage (32 G, 64 G).
    - Attr.Category: Mobile\_Handset\_Manufacturer (Seq:12): This sequence also represents the sequence of attribute category for the iPhone8.
        
        - Attr: 1. Manufacturer: 1 represents the sequence of attributes within the Mobile\_Handset category.
        - Attr: 2. Model.

When adding the above product to the CPQ cart, the attribute and attribute category appear in the cart according to the sequence defined above.

Now, for a Samsung Galaxy Phone, you can use the same attributes as you did for the iPhone8 but in a different sequence, as follows:

- Product: Samsung Galaxy:
    
    - Attr.Category: Mobile\_Handset (Seq: -11- 12): This sequence represents the sequence of attribute category for the iPhone8.
        
        - Attr: 1>2. Color (Red, White, Black): 2 represents the sequence of attributes within the Mobile\_Handset category.
        - Attr:  -2 -1. Storage (32 G, 64 G).
    - Attr.Category: Mobile\_Handset\_Manufacturer (Seq:12>11): This sequence also represents the sequence of attribute category for the iPhone8.
        
        - Attr: 1>2. Manufacturer: 1 represents the sequence of attributes within the Mobile\_Handset category.
        - Attr: 2>1. Model.

When adding the Samsung Galaxy product to the CPQ cart, the attribute and attribute category appear in the overridden display sequence.

To change the product attribute display sequence as it will appear in the Industries Cart:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

If the attributes belong to different attribute categories, sorting occurs according to the attribute category that already exists. Inside the attribute category, attributes are sorted according to your change.

1. In the Product Console, click the search icon beside Product and search for any given product.
    
    ![A screen capture of the Vlocity Product Console](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_consoleprodsearch.png)
    
    The Search Results page appears.
2. Click a product from the list of search results. The page for that product appears.
3. Click the General Properties facet on the left.
4. In the **Object Types** field, search for an object type and click Select.
    
    ![Example of a search for the Internet object type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_objecttype.png)
5. Enter any other required information, such as the Product Code.
6. Click the Attributes and Fields facet.
7. Click any attribute.
8. Change the number in the **Display Sequence** field.
    
    ![Example of the Display Sequence field set to 1 for the Access Speed attribute](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_changedisplayseq.png)
9. Click Save.
    
    The `attributeDisplaySequence` is passed as part of the response to the product and to the ObjectType calls. The `attributeDisplaySequence` is also sent as a parameter when other attribute properties are modified through the product. The JSON on the product is updated and the new display sequence appears at runtime in the CPQ cart.