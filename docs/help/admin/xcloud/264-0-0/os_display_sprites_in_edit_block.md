---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9657728c5da7e0580d397018a1674171cf00f530c03c79f65141dc60358ed18b
title: Display Sprites in an Edit Block (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_display_sprites_in_edit_block.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_display_sprites_in_edit_block.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 139705af4575e1367e86d68e2212029a28b1c976eeb609b2ee5f1a6c76d4c657
description: For the managed package runtime, display Sprites to indicate information about an Edit Block record entry using the Default Svg Sprite and Default Svg Icon properties. For example, a User icon can indicate if the entry is a Contact record. Omnistudio supports the Lightning Design System icons. To dynamically display different sprites, map values of the SVG Controlling Element to SLDS icons in the SVG Controlling Element Map.
products:
  - Omnistudio
release: "264"
---
# Display Sprites in an Edit Block (Managed Package)

For the managed package runtime, display Sprites to indicate information about an Edit Block record entry using the **Default Svg Sprite** and **Default Svg Icon** properties. For example, a User icon can indicate if the entry is a Contact record. Omnistudio supports the Lightning Design System icons. To dynamically display different sprites, map values of the **SVG Controlling Element** to SLDS icons in the **SVG Controlling Element Map**.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note Dynamic SVG Icon display works only if the SVG Controlling Element is of type Text.

- **[Replacing the Default SVG Sprite and Icon (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_replacing_the_default_svg_sprite_and_icon.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to replace the Default SVG Sprite and Icon:
- **[Display SVG Icons Dynamically (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_displaying_svg_icons_dynamically.htm&release=264.0.0&type=5)**  
    For the managed package runtime, an Edit Block can dynamically display different SVG Icons for some records based on a Text element value.