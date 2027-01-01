---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21da35d6a81ee2b27f9afba6e1b212806371860c8e28841c828d4768b4b72938
title: Schedule Categories for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_schedule_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_schedule_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a062fd93205ecdd51d88908a803790faf85bf0cead730af6abb4e57d3a48655
description: Schedule a category to go online and offline on specific dates, such as for a flash sale or seasonal offering. A category and its products appear in your storefront only while the category is online.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Schedule Categories for B2C Commerce

Schedule a category to go online and offline on specific dates, such as for a flash sale or seasonal offering. A category and its products appear in your storefront only while the category is online.

The Online setting and the date range determine whether a category is online.

 
| Category Setting | Category Status |
| --- | --- |
| You don't select Online | Always offline |
| You select Online and don't enter a date range | Always online |
| You select Online, and the current date falls within the category's date range | Currently online |
| You select Online, and the current date falls outside the category's date range | Currently offline |

- **Site-specific impact**: Category dates aren't site-specific. An online category is online for all the sites that use its catalog. Subcategories don't inherit dates from ancestor categories.
- **Search impact**: Search results don't include products that you assign only to offline categories. To update search results for a change in a category's online status, rebuild the product index.

1. Click App Launcher ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Catalogs**.
2. Select the catalog, and click **Edit** next to the category that you want to schedule.
3. On the **General** tab, select **Online** if you haven't already.
    
    The **Online From** and **Online To** fields appear only for an online category.
4. Enter a date and time in **Online From**, **Online To**, or both.
5. Click **Apply**.

#### See Also

- [Categories for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_categories.htm&release=264.0.0&type=5 "Create and organize categories and subcategories to group products in your catalog and on your storefront. Design your categories so that customers can find products quickly and you can manage products in Business Manager. For example, an outdoors outfitter site uses Boots, Climbing Gear, and Outerwear categories to organize products on their storefront.")