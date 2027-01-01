---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d046924703e55fc2cda428cfe81c763e9497f381738cb57d075cb4ddf48d2efe
title: Adjust the Width of an Element on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_adjust_the_width_of_an_element_on_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_adjust_the_width_of_an_element_on_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13d21616251afcd4f0c2cd648ef4f988d96d44abf95475280889f348f23fa946
description: For the managed package runtime, after dragging an element from the Build panel into a state, adjust its width along a 12-column horizontal grid. The width of an element is 1 to 12 parts of a 12 column grid. For example, a field element that is 6 columns wide takes up 50% of the available horizontal space.
products:
  - Omnistudio
release: "264"
---
# Adjust the Width of an Element on a Flexcard (Managed Package)

For the managed package runtime, after dragging an element from the Build panel into a state, adjust its width along a 12-column horizontal grid. The width of an element is 1 to 12 parts of a 12 column grid. For example, a field element that is 6 columns wide takes up 50% of the available horizontal space.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

When an element is dragged next to another element that is less than 12 columns wide, the new element takes up the remaining width of the horizontal space available. And when the width of an element is adjusted from less than 12 to 12 columns wide, any elements next to it will move below it.

1. In the Flexcard Designer, click an element in a state.
2. To adjust the width of an element inside a state, perform these tasks:
    
    1. Hover over the square box on the right border until the mouse pointer icon becomes a drag icon.
    2. Click and slide the square box right or left to make the element more narrow or wider.
        
        ![FlexCards adjust width](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcards_adjust_width.png)
3. To adjust the width from the Style panel for any element, including a state, perform these tasks:
    
    1. Click **Style** to open the Style panel
    2. In the **Dimensions** section, under **Default**, move the slider left or right to adjust the element width.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
        
        Note
        
        Only Child Flexcards enable you to adjust the width of a State element, and only from the Style panel. When you adjust the width of the state, if the width is less than 6 columns wide, records display side by side, mimicking the behavior of elements inside states. See [Display Records Side-By-Side on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_display_records_side_by_side_on_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, display records side-by-side instead of stacked on top of each other by embedding a child Flexcard and adjusting the widths of its states. By default, records display one on top of the other regardless of the widths of individual elements in the Flexcard.").