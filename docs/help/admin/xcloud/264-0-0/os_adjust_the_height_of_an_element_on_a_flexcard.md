---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7823963c8d99ce728e59f34b867419b0da25c54ed7a69edccbdac4de565a788c
title: Adjust the Height of an Element on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_adjust_the_height_of_an_element_on_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_adjust_the_height_of_an_element_on_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 469c78c425bdb781561443d2954b5577048cd34d010684ba94ae7c55d5dec57d
description: For the managed package runtime, update the height of an element on a Flexcard from the Style panel in the Flexcard Designer. Enter any CSS supported values, such as length units (px, cm, and so on), inherit, auto, and so forth. Or enter a CSS function, such as calc(2em * 5).
products:
  - Omnistudio
release: "264"
---
# Adjust the Height of an Element on a Flexcard (Managed Package)

For the managed package runtime, update the height of an element on a Flexcard from the Style panel in the Flexcard Designer. Enter any CSS supported values, such as length units (`px`, `cm`, and so on), `inherit`, `auto`, and so forth. Or enter a CSS function, such as `calc(2em * 5)`.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)

Important

Percentage (%) is not supported for height.

1. In the Flexcard Designer, click an element on the canvas, and click **Style** to open the Style panel.
2. To update the height of your element, open the **Dimensions** section, and enter a CSS supported value for one or more of the following properties:
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    For example, enter 20, 150px, or calc(2em \* 5), auto, and so on. If you enter just a number, the length unit defaults to `px`.
    
    - To set a fixed height, enter a CSS supported value in the **Height** field.
    - To set a minimum height, enter a CSS supported value in the **Minimum Height** field.
    - To set a maximum height, enter a CSS supported value in the **Maximum Height** field.

What’s next: Preview your Flexcard. See [Preview a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_preview_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, preview your Flexcard's appearance and functionality before publishing it to a Lightning page or Experience Builder site. In Preview, test how your Flexcard looks on multiple devices and test the functionality of action links and other interactive elements.").