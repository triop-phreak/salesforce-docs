---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d57a2f02529b97fe51dd4e07a0000d64db21dec1f775922087b494365472d96
title: Previewing Omniscripts (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_previewing_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_previewing_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e14e1b24c344f383c9964d9d003139b35e198a24859911842606ba4100856b0c
description: For the managed package runtime, preview your Omniscript by clicking Preview to launch your script. When using an LWC Omniscript, click LWC Preview. From the Preview panel, you can navigate through the steps of the Omniscript, use the Debug console to view an action's request and response data, change the preview layout, or view the JSON data. The Preview view defaults to Lightning Universal Page. To change the layout, click the drop-down menu and select your desired layout from the available list.
products:
  - Omnistudio
release: "264"
---
# Previewing Omniscripts (Managed Package)

For the managed package runtime, preview your Omniscript by clicking **Preview** to launch your script. When using an LWC Omniscript, click **LWC Preview**. From the **Preview** panel, you can navigate through the steps of the Omniscript, use the Debug console to view an action's request and response data, change the preview layout, or view the JSON data. The Preview view defaults to Lightning Universal Page. To change the layout, click the drop-down menu and select your desired layout from the available list.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

Before previewing an Omniscript that uses custom Lightning web components, you must activate it. If the Omniscript isn’t active, custom Lightning web components don’t render in Preview. If you deploy changes to a custom Lightning web component embedded in an active Omniscript, the Omniscript displays the changes.

Supported Player Layouts:

- Lightning Universal Page
- Lightning
- Newport
- Lightning Mobile (iPad)
- Lightning Mobile (iPhone)
- Newport Mobile (iPad)
- Newport Mobile (iPhone)

For information on how to test data in an Omniscript, see [Test Angular Omniscript Data in the Omniscript Data Panel (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_test_angular_omniscript_data_in_the_omniscript_data_panel.htm&release=264.0.0&type=5 "For the managed package runtime, test data while previewing an Angular Omniscript by using the Omniscript Data panel.").