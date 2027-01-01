---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f401104537a235d45c8f01f42cc738d7aec4c8642c1b2e2e1ad4e80036e22cf0
title: Reference Local Assets in Adobe Experience Manager (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_referencing_local_assets_in_adobe_experience_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_referencing_local_assets_in_adobe_experience_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f8aa709c197bdc8b48602c6a4096cd796b030c108bcbf91363cb4da06af284e
description: For the managed package runtime, asset references must be made manually while building an Omniscript. Learn how to add local asset references to radio or multi-select elements.
products:
  - Omnistudio
release: "264"
---
# Reference Local Assets in Adobe Experience Manager (Managed Package)

For the managed package runtime, asset references must be made manually while building an Omniscript. Learn how to add local asset references to radio or multi-select elements.

See

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

[Use Images for Buttons in Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_use_images_for_buttons_in_omniscript.htm&release=264.0.0&type=5 "For the managed package runtime, use images as buttons for both radio and multi-select options in Omniscript.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note Due to an issue with tinyMCE, these instructions don’t work on elements powered by tinyMCE. Instead, use the absolute path by adding your publish environment's Host URL before the relative URL. Entered this information directly on the tinyMCE image options context menu.

1. In your Salesforce Org's Omniscript Designer, either open or [Create the Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_creating_the_omniscript.htm&release=264.0.0&type=5 "For the managed package runtime, understand how to create an Omniscript by using the Vlocity Omniscript Designer tab.") you want to reference the local asset in.
2. In AEM, open the Navigation Panel, click Assets, and navigate to your desired asset.
3. Record the asset path in the URL after `assetdetails.html`. For example, `/content/dam/geometrixx/icons/diamond.png`
4. Return to your script in the Omniscript Designer. From the radio or multi-select element, create one or more options and type in value and label.
5. Click **Edit as JSON** link and scroll down to `"imgId"`.
6. Paste the asset path into the entry for `imgId`.
7. Make sure to [activate your Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_activating_omniscripts.htm&release=264.0.0&type=5 "For the managed package runtime, to activate a script for production deployment, edit the script and, in the Script Configuration section, click Activate Version.").
8. After opening the script in your AEM instance, the local asset is visible.