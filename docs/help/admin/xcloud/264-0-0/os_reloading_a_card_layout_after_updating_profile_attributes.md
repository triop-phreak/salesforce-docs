---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db778e555ac54a5f9e02137df5af17b80dd06638fca63b4bd5e1b54a39461d77
title: Reloading a Card Layout After Updating Profile Attributes (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_reloading_a_card_layout_after_updating_profile_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_reloading_a_card_layout_after_updating_profile_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4b82391ab1b3c0f48a58cb91c0586548ec58b741d9f194149792405e820f577
description: For the managed package runtime, to reload a Card Layout after updating profile attributes, configure a Vlocity Cards Component Events component. Enable a Vlocity Cards Component Events component on a Lightning Page through the Lightning App Builder and on a Community Page through the Community Builder.
products:
  - Omnistudio
release: "264"
---
# Reloading a Card Layout After Updating Profile Attributes (Managed Package)

For the managed package runtime, to reload a Card Layout after updating profile attributes, configure a Vlocity Cards Component Events component. Enable a Vlocity Cards Component Events component on a Lightning Page through the Lightning App Builder and on a Community Page through the Community Builder.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)

Important

A Vlocity Cards component and a Vlocity Lightning Profiler component must be on the same Lightning Page or Community Page as the Vlocity Cards Component Events component.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)

Important

Vlocity Cards Component Events component does not work with LWC enabled Vlocity Card Layouts.

To configure a Vlocity Cards Component Events component on a custom Community page, see [Add a Components Event Component to a Community (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_reloading_a_card_layout_after_updating_profile_attributes_1.htm&release=264.0.0&type=5 "For the managed package runtime, add a Vlocity Cards Component Events component to a Community page.").

To configure a Vlocity Cards Component Events component on a custom Lightning page, follow these steps:

1. In your org, go to Setup > Lighting App Builder. Click the **New** button to create a new app. Or, choose an existing app to open by clicking **Edit** next to its name. For information on the Lightning App Builder, see [Lightning App Builder](https://help.salesforce.com/articleView?id=lightning_app_builder_overview.htm&language=en_US).
2. From the Lightning components pane, drag the **Vlocity Cards Component Events** component from the list of Custom - Managed components onto the canvas area.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/vlocity_cards_events_compontent_drag.png)
3. In the **Layout Name** input field in the properties pane, add the name of the Card Layout that is on the same Lightning page.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/vlocity_cards_events_compontent_layout_name.png)
4. The Vlocity Cards Component Events component does not display content. To check that your component is configured properly, visit your Lightning page. Make a change to the available profile attributes to see the Card Layout reload.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/vlocity_component_events_component_demo.gif)