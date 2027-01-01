---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fd8563abad45755c3b2fc66d87ab2a425baa2290d733c318b5f80bc0743f8b0
title: Reloading a Smart Card After Updating Profile Attributes (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_reloading_a_smart_card_after_updating_profile_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_reloading_a_smart_card_after_updating_profile_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4b04c8d413f5ac3bd6149d5ede2089b88aefb35b51e9259719fbe9fc3fed8ed
description: For the managed package runtime, to reload a card with Smart Actions when profile attributes update, add a Vlocity Profiler component on a Lightning or Community page. When profile attributes update, the Vlocity Profiler component fires a smartAction event that reloads Smart Actions on an LWC Card.
products:
  - Omnistudio
release: "264"
---
# Reloading a Smart Card After Updating Profile Attributes (Managed Package)

For the managed package runtime, to reload a card with Smart Actions when profile attributes update, add a Vlocity Profiler component on a Lightning or Community page. When profile attributes update, the Vlocity Profiler component fires a smartAction event that reloads Smart Actions on an LWC Card.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To learn how to add and configure the Vlocity Profiler component, see [Adding Profile Attributes to a Lightning (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_adding_profile_attributes_to_a_lightning_or_community_page.htm&release=264.0.0&type=5 "For the managed package runtime, the Vlocity Lightning Profiler component adds profile attributes related to a record to a custom Lightning page.").

To learn how to add and configure Smart Actions on an LWC Card, see [Configure Smart Actions on an LWC Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configuring_smart_actions_on_an_lwc_card.htm&release=264.0.0&type=5 "For the managed package runtime, beginning with the Vlocity Insurance and Health Summer '19 and Vlocity Communications, Media, and Energy Fall '19 releases, Vlocity supports the Salesforce Lightning Web Component programming model.").