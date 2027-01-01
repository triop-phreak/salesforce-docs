---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76b05bc307860397a18f877edb3dc92ced4a887c6fc0ffe5144e1c0e0efd2000
title: LWC Enable an Angular Card Layout (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_lwc_enable_an_angular_card_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_lwc_enable_an_angular_card_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dc5e5dc6d9f8ca4ef08947c4cfcd54bea49402915aaa2f1cabcdac5538d4195
description: For the managed package runtime, allow an Angular card to work with Lightning web components.
products:
  - Omnistudio
release: "264"
---
# LWC Enable an Angular Card Layout (Managed Package)

For the managed package runtime, allow an Angular card to work with Lightning web components.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Click the App Launcher, click Vlocity Cards, and click a card layout version to open the Card Designer.
2. If the card is active, deactivate it by clicking **Activate** in the Layout pane.
3. In the LWC Settings section of the Layout pane, click **Enable LWC**.
4. In the Layout LWC field, select an LWC card layout template, such as cardCanvasLayout. See [Base LWC Card and Layout Templates (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_base_lwc_card_and_layout_templates.htm&release=264.0.0&type=5 "For the managed package runtime, the following tables list the LWC card templates and LWC layout templates available in Vlocity Cards. When editing a template, it is best practice to make a copy of the existing template first and to edit the cloned version. For more information on creating and cloning LWC card templates, see Creating Custom LWC Card Templates.").
5. In the States pane, select a State LWC template for each card state, such as card-active-state.
6. Click **Deploy** in the Layout pane.