---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad8e66476ce3907cbac575845722b0c317b1eeb59a5a7d72de3727731f117b8b
title: Open a Flexcard in a Canvas Instead of the Record Page Detail
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_update_the_flexcard_object_s_default_lightning_record_page_to_access_the_flexcard_designer_43333.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_update_the_flexcard_object_s_default_lightning_record_page_to_access_the_flexcard_designer_43333.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e9c778d019108e72785b753789b1450669a1f910a7a604261805c50bf3cbf9f
description: Omnistudio provides an intuitive canvas to easily set up Flexcards. If canvas view isn't available when you open a Flexcard, update the default Lightning record page for the Omni UI Card object. For example, the default record page is sometimes different after you migrate from the custom object data model to the standard object data model.
products:
  - Omnistudio
release: "264"
---
# Open a Flexcard in a Canvas Instead of the Record Page Detail

Omnistudio provides an intuitive canvas to easily set up Flexcards. If canvas view isn't available when you open a Flexcard, update the default Lightning record page for the Omni UI Card object. For example, the default record page is sometimes different after you migrate from the custom object data model to the standard object data model.

1. From the object management settings for Omni UI Card, go to **Lightning Record Pages**.
2. Make sure that Vlocity Card Designer is activated and set as default for the org and the Omnistudio app.
    
    See [Activate Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&type=5&language=en_US).
3. If Vlocity Card Designer isn’t listed, create a Lightning Record page with these values:
    
    - Label: Vlocity Card Designer
    - Object: Omni UI Card
    - Page Template: Header and Collapsible Right Sidebar
4. Drag these components to the canvas:
    
    - `cardDesignerHeader`: Upper section
    - `cardPreview`: Left section
    - `rightSidebar`: Right section
    - `cardDesignerCommon`: Right section below the `rightSidebar`
5. Save your changes.
6. Activate the record page and set it up as the org and Omnistudio app defaults.

When you open a Flexcard, Omnistudio opens it on the record page that you created, in canvas view.