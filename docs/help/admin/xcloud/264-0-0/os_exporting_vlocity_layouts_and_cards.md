---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e97eff4a5aeea13c2681b747c6ee02fdeaa0c42ab1f04fb3a0fd5f87c8c38040
title: Exporting Vlocity Layouts and Cards (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_exporting_vlocity_layouts_and_cards.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_exporting_vlocity_layouts_and_cards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ace181e09bca0a77b446a907dda15a84437266d6e69b06db49d0feb27ba0a8c
description: For the managed package runtime, when deploying components in a new org, you must export any applicable Vlocity Cards framework components, particularly those that you modified. The Vlocity Cards Framework supports versioning for all components (layouts, cards and templates). Only active versions are exported.
products:
  - Omnistudio
release: "264"
---
# Exporting Vlocity Layouts and Cards (Managed Package)

For the managed package runtime, when deploying components in a new org, you must export any applicable Vlocity Cards framework components, particularly those that you modified. The Vlocity Cards Framework supports versioning for all components (layouts, cards and templates). Only active versions are exported.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

See [Cards Framework Versioning](https://help.salesforce.com/s/articleView?id=xcloud.os_cards_framework_versioning.htm&release=264.0.0&type=5 "For the managed package runtime, the Vlocity Cards Framework supports versioning for all components. The name, author, and version combination must be unique for each component of a given type (layout, card, or template) in an org.").

To export Vlocity Layouts and Cards:

1. Go to the Vlocity [Card Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_cards_designer.htm&release=264.0.0&type=5 "For the managed package runtime, you can use the Cards Designer to interactively create and configure layouts, zones, cards, flyouts, and card states.").
2. Expand the first layout to export.
3. Select the latest version of the layout.
    
    ![The Layouts & Cards page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/export_vlocity_cards.jpg)
4. Repeat steps 2 and 3 for each layout to export.
5. Click **Export**.
    
    ![The Export icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/export_vlocity_cards_1.jpg)
    
    The Export DataPack dialog box opens.
6. To select the items to export, click **Next** and review the items to export.
7. Click **Next**.
8. Enter **Name**, a unique, memorable name for the DataPack.
9. Select **Published** and deselect **Download**.
    
    ![The Export DataPack window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/export_vlocity_cards_2.jpg)
10. Click **Done**.