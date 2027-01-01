---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2ee90457076f0ff2f40691c488ec82281ef8f6897f9eebf9847f887635de75d
title: Create a Custom Style for a Flexcard Element (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_custom_style_for_a_flexcard_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_custom_style_for_a_flexcard_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 544695d991da8bf4d874c89fe7bf3d8f3a12ebe73e2b932f74ceca2cfd8444c4
description: For the managed package runtime, save style settings on a Flexcard element as a Custom Style to use on multiple elements on your Flexcard. For example, to apply the same font color, font size, text color, and background color to multiple Field elements on a Flexcard, create a Custom Style called blue-field-scheme on one Field element. Then apply blue-field-scheme to other Field elements as needed.
products:
  - Omnistudio
release: "264"
---
# Create a Custom Style for a Flexcard Element (Managed Package)

For the managed package runtime, save style settings on a Flexcard element as a Custom Style to use on multiple elements on your Flexcard. For example, to apply the same font color, font size, text color, and background color to multiple Field elements on a Flexcard, create a Custom Style called blue-field-scheme on one Field element. Then apply blue-field-scheme to other Field elements as needed.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The Custom Style feature saves any settings configured in the Style panel including classes, inline styles, widths, and responsiveness.

1. To create a custom style, perform the following tasks:
    
    1. Select an element from a state in the Flexcard Designer, and click **Style** to open the Style panel.
    2. Style the element as needed. See [Style Flexcard Elements (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_style_flexcard_elements.htm&release=264.0.0&type=5 "For the managed package runtime, configure the look and feel of a Flexcard by styling individual elements, fields inside elements, and entire states. From the Style panel in the Flexcard Designer, design backgrounds, text, and borders; adjust heights, widths, and spacing inside and between elements; apply classes and inline styles; make your element responsive; and more.").
    3. To create a new style, from the **Custom Styles** section, click the down arrow, and select **Save As**.
        
        ![FlexCards Custom Styles 'Save As' feature](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcards_custom_styles_save_as.png)
    4. Enter a style name in the **Enter Style Name** field.
    5. Click **Save**.
2. To apply a custom style, perform the following tasks:
    
    1. Select an element on the canvas, and click **Style** to open the Style panel.
    2. Click the **Select Saved Style** search icon in the **Custom Styles** section.
        
        ![FlexCards Custom Styles 'Select Saved Style'](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcards_custom_styles_select_saved_style.png)
    3. In the **Select Saved Styles** modal, click on the name of a style under **Select Style**.
    4. View how your applied style will look in the **Preview** section of the modal.
    5. Click **Save**.

What’s next: Preview your Flexcard. See [Preview a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_preview_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, preview your Flexcard's appearance and functionality before publishing it to a Lightning page or Experience Builder site. In Preview, test how your Flexcard looks on multiple devices and test the functionality of action links and other interactive elements.").

- **[Flexcards Custom Styles Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_custom_styles_properties.htm&release=264.0.0&type=5)**  
    **For the managed package runtime, custom Styles** properties are configurable in the Style panel when you select an element in the Flexcard Designer. Save style settings on a Flexcard element as a Custom Style to use on multiple elements on a Flexcard.