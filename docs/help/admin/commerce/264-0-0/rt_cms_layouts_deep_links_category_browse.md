---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef60b9c17752e4e63e95ff837e110ec7e0d4a3d41a4a9d5e3db6392d93d69372
title: Create a Category Browse Deep Link
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_deep_links_category_browse.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_deep_links_category_browse.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02f4863e1a9b50436543828d76793fb64cf39c43f77647ac816feeecb21f14dd
description: Automate your category navigation with Point of Sale's category browse feature. Set your preferred UI in the CMS, and let the system dynamically generate and update category pages based on your feed structure, saving you time and effort.
products:
  - Commerce
release: "264"
---
# Create a Category Browse Deep Link

Automate your category navigation with Point of Sale's category browse feature. Set your preferred UI in the CMS, and let the system dynamically generate and update category pages based on your feed structure, saving you time and effort.

- For this feature to work, your categories need to be set to 'product\_type'.
- Your field must show the full category tree. For example, Beauty > Make Up > Blush or Beauty > Make Up > Blush|New Arrivals > Beauty.

1. Go to **CRM** > **Layouts** > **Category Layouts**.
2. Create a new category layout.
3. Decide if you want:
    1. Images for category names (for example, View All, Earrings...)
    2. Arrows for category names
    3. Hero images above category names
    4. Hero image only on the first category level (for example, Jewelry, Clothing, Accessories)
    5. Customize the font
    6. Separator width and color
    7. Cell padding, margin and background color
4. Once you've saved, go to **UI & Features** > **Features** and enable **Category Browse**.
5. Go to **UI & Features** > **Layout** and select the layout you created in the Category Layout section.
6. In Layouts and Menus, as desired, add a deep link to Category Browse.
    
    When you select Category Browse, if you selected to have a hero image in the category browse, you will get the option to pick the image you want to be displayed.
7. Save your changes.
8. Stop your app, restart, and test.