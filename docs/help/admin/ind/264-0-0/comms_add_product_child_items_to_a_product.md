---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6914f3200d0c97551a81d81c629e169974fa1cdf07c7d2b6dca7e373b91caee
title: Add Product Child Items to a Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_add_product_child_items_to_a_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_add_product_child_items_to_a_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a840c09de944da9dbcbe835000c19b36df37790535738d9e386170aba976dbe
description: Product child items (PCIs) are products associated with a bundle of products or services. A product can have one or more PCIs. Add PCIs by editing the Product record detail page. Every product contains a root PCI that defines the minimum and maximum number of child items for the root, or parent, product.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Add Product Child Items to a Product

Product child items (PCIs) are products associated with a bundle of products or services. A product can have one or more PCIs. Add PCIs by editing the Product record detail page. Every product contains a root PCI that defines the minimum and maximum number of child items for the root, or parent, product.

For more information about the root PCI, see [Configure the Root Product Child Item](https://help.salesforce.com/s/articleView?id=ind.comms_configure_attributes_and_fields_for_an_object_type.htm&release=264.0.0&type=5 "Attributes and fields you assign to the Base Object object type are later inherited by the child object types that you create. You can only assign attributes and fields that you have previously created.").

**PCIs in the Security Essentials Bundle**

![Example of the Security Essentials product bundle with five product child items.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_productchilditems_securityessentials.jpg)

**Product and Its Child Items in the Order Manager and Cart**

![Example of how the Security Essentials product bundle shows in the Cart with its five product child items.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_ordermanager_productchilditems.jpg)

1. Go to the Product record detail page.
2. In the **Product Child** Items related list, click **New Product Child Item**.
    
    ![The New Product Child Item dialog.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_productchilditem_psychicpaper.jpg)
3. On the **Product Child Item Edit** page, enter the following information:
    
    - **Product Child Item Name** is a name for the PCI. Enter a name that indicates the order of the item—for example, P1, 1, or 1.0.
    - **Parent Product** is a lookup to the parent product.
    - **Child Product** is a lookup to the child product's Product record. Enter a child product or click the lookup icon to select the child product.
    - **Sequence** is the placement of the PCI in the sequence of product child items.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
        
        Note
        
        The **Sequence** box is meant to contain a number that indicates how the child appears within the parent product. However, the **Sequence** box allows non-numeric values. Make sure to enter only numeric values when using this feature.
    
    - **Default Quantity** is the default number of this PCI this product has.
    - **Min Quantity** is the minimum number of this product that the parent product can include. The minimum quantity must be less than or equal to the default quantity and the maximum quantity.
    - **Max Quantity** is the maximum number of this product that the parent product can include. The maximum quantity must be greater than or equal to the default quantity and the minimum quantity.
    - **Min Children Quantity** is the minimum number of child items all of the PCIs can include. That is, the sum of the quantities of an item's children cannot be less than the value defined in **Min Children Quantity**.
    - **Max Children Quantity** is the maximum number of child items all of the PCIs can include. That is, the sum of the quantities of an items children cannot be more than the value defined in **Max Child Quantity**.
4. Click **Save** or click **Save & New** to add more PCIs.