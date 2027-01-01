---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 845cbd9e9180f35d242ab3f908eecb852dcb2d2b23a1f37b0dd631ebbcb8f11d
title: Restore Color for Read-Only Multi-Select Element Images (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniscripts_multi_select_images_no_grayscale.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_multi_select_images_no_grayscale.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49e3caf7632bee92dbe858d388206d97b7316e3709e1724c1693619004270211
description: For the managed package runtime, read-only Multi-Select element images render in grayscale. To restore color for these images, create a .css file, save it as a static resource, then reference it in the Custom Lightning Stylesheet File Name property in Omniscript Setup.
products:
  - Omnistudio
release: "264"
---
# Restore Color for Read-Only Multi-Select Element Images (Managed Package)

For the managed package runtime, read-only Multi-Select element images render in grayscale. To restore color for these images, create a .css file, save it as a static resource, then reference it in the Custom Lightning Stylesheet File Name property in Omniscript Setup.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Create a ReadOnlyRestoreColor.css file with this code:
    
    ```
    .omni-read-only [data-omni-input] .slds-img-item_select-container, 
    .omni-read-only [data-omni-input] input[type=checkbox], 
    .omni-read-only [data-omni-input] input[type=radio], 
    .omni-read-only [data-omni-input] input[type=range] {
    	filter: brightness(1.25) grayscale(0) !important;
    }
    ```
2. From Setup, in the Quick Find box, enter static, then click **Static Resources**.
3. Click **New**.
4. In Name, enter ReadOnlyRestoreColor.
5. Click **Browse**, then select the ReadOnlyRestoreColor.css file.
6. Save your changes.
7. From the App Launcher, find and select **Omnistudio**, then click **Omniscripts**.
8. In the list of Omniscripts, Find and expand your Omniscript, then click the version.
    
    The Omniscript opens in the Omniscript Designer.
9. In the Omniscript Designer, click **Setup**.
10. Expand **Styling Options**.
11. In Custom Lightning Stylesheet File Name, enter ReadOnlyRestoreColor.