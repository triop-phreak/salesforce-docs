---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b231c5a6af2a3d8a89b39ebad574f2630f8e31920389c1df4da072fa58fc2b36
title: Add a Components Event Component to a Community (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_reloading_a_card_layout_after_updating_profile_attributes_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_reloading_a_card_layout_after_updating_profile_attributes_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fc77277d7216cf7756936df8ecb5d1c361f5f75c425e1928d1586e7549e9f87
description: For the managed package runtime, add a Vlocity Cards Component Events component to a Community page.
products:
  - Omnistudio
release: "264"
---
# Add a Components Event Component to a Community (Managed Package)

For the managed package runtime, add a Vlocity Cards Component Events component to a Community page.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To configure a Vlocity Cards Component Events component on a Lighting page, see [Reloading a Card Layout After Updating Profile Attributes (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_reloading_a_card_layout_after_updating_profile_attributes.htm&release=264.0.0&type=5 "For the managed package runtime, to reload a Card Layout after updating profile attributes, configure a Vlocity Cards Component Events component. Enable a Vlocity Cards Component Events component on a Lightning Page through the Lightning App Builder and on a Community Page through the Community Builder.").

1. In your org, go to Setup > All Communities, and click the **New Community** button to create a new community. Or, choose an existing community to open by clicking **Builder** next to its name. For more information on using the Community Builder, see [Community Builder Overview](https://help.salesforce.com/articleView?id=community_designer_overview.htm&type=5&language=en_US).
2. Click the blue and white lightning icon to open the Components pane. From the list of Custom Components, select **Vlocity Cards** and drag it to the canvas area.
3. In the properties pane, enter the name of a Card Layout in the **Layout Name** input field.
4. The Vlocity Cards Component Events component does not display content. To validate if your component is configured properly, visit your Community page. Make a change to the available profile attributes to see the Card Layout reload.