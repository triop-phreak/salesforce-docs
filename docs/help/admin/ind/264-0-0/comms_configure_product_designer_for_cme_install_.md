---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4aa27925325452b26e2373a278a4ffbe367d8552b71b859ba4842e71523b2089
title: Configure Product Designer for ​Salesforce Industries Communications, Media, and Energy (Install)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_product_designer_for_cme_install_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_product_designer_for_cme_install_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e7f061736a2b677c57ac4d17ac34e2404426a0b155ca3a2eee8984f5a356b61
description: To use the Product Designer, complete the required configuration steps. The Product Designer provides a unified user experience with improved efficiency and agility to launch products quickly to market, giving both business and IT users access to all the product management capabilities they need.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Product Designer for ​Salesforce Industries Communications, Media, and Energy (Install)

To use the Product Designer, complete the required configuration steps. The Product Designer provides a unified user experience with improved efficiency and agility to launch products quickly to market, giving both business and IT users access to all the product management capabilities they need.

In Spring '22 and later releases, the following configuration steps are automated:

- Set up the Product Designer Lightning App.
- Set up the Default Product Console Record Page.
- Assign compact layout for Vlocity Picklist.
- Reorder the picklist values.

The following steps aren’t automated and must be performed manually if necessary.

- **[Set Up the Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_the_vlocity_product_designer.htm&release=264.0.0&type=5)**  
    Configure the Product Designer to display the correct page layout and compact layout so that product administrators can use all the features.
- **[Display Tabs in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_display_tabs.htm&release=264.0.0&type=5)**  
    If the Catalogs, Products, Projects, and other tabs don't appear in Product Designer after installation, you'll need to add the tabs.
- **[Hide Tabs in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_hide_tabs.htm&release=264.0.0&type=5)**  
    The String Translation tab shouldn't appear in the Vlocity Product Designer. If you see the String Translation tab, you need to hide the tab.
- **[Configure Translation for the Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_configure_translation_product_designer.htm&release=264.0.0&type=5)**  
    If you want to use more languages than the base language, you can configure the Product Designer to display object and field labels in languages other than English. You must manage the Commercial and Technical catalog in a single base language, such as English, Spanish, French, etc. Switching to another language for catalog administration is not supported.
- **[Include the Project UI Components](https://help.salesforce.com/s/articleView?id=ind.comms_include_the_project_ui_components.htm&release=264.0.0&type=5)**  
    If you have not completed these steps, then include the Project UI components in the Vlocity Product Designer :