---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55a656957f6129e1045fb0083986f07fe257d26826617fa65a9395091a81d792
title: Create A Tiered Discount in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_tiered_discounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_tiered_discounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08b87d95f8574ec96f4e4859913305ea449b0e09848c9c9fbff1c21eaf2925fa
description: Tiered discounts let shoppers qualify for higher value discounts for each new threshold they reach.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create A Tiered Discount in B2C Commerce

Tiered discounts let shoppers qualify for higher value discounts for each new threshold they reach.

You can create tiered discounts these types of promotions:

Product

- With amount of qualifying products
- With number of qualifying products
- Buy X / Get Y
- Buy X for Total promotions

Order

- With amount of order merchandise total

Shipping

- With amount of shipment merchandise total
- With number of qualifying products

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note For the Buy X/Get Y discount, select **Promotion requires the exact number of discounted products in order to apply**.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Online Marketing** | **Promotions**.
2. Click **New**.
3. Enter or select the general promotion information and click **Apply**.
    
    The Promotion Rule section opens.
4. Create your first discount and click **Add**.
    
    Another discount field string appears.
5. Create a second discount, making sure to provide a unique threshold.
    
    For example, you can't create two tiered discounts that both trigger at $100.
6. Click **Apply**.

#### See Also

- [Add a Discount to a Promotion (Video)](https://salesforce.vidyard.com/watch/FBuHxig6rn3rubJB8wYNQb)