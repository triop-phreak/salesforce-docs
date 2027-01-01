---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8845262016584ee6b4b1cffb980768b2eb0509439f16c1803d83b5a28eba5416
title: Customize the Save for Later Error Message (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_customize_the_save_for_later_error_message.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_customize_the_save_for_later_error_message.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e600b0e99524e94df3d4b77898a7a7ef7bc43092f1ff2fddcacd12ee8597f0b9
description: For the managed package runtime, exclusive to LWC Omniscripts, create custom error messages with the error handling framework.
products:
  - Omnistudio
release: "264"
---
# Customize the Save for Later Error Message (Managed Package)

For the managed package runtime, exclusive to LWC Omniscripts, create custom error messages with the error handling framework.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

When multiple users are updating the same saved Omniscript instance, the first user that saves the Omniscript becomes the owner of that instance. The user that is unable to save the Omniscript receives an error that informs them that they need to refresh the Omniscript. Customize the error message users receive by using the **Error Messages** property. For more information, see [Customize Omniscript Error Messages (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_customize_omniscript_error_messages.htm&release=264.0.0&type=5 "For the managed package runtime, the error message handler enables you to replace default error messages from remote apex calls with more user-friendly error messages when errors occur in Omniscript. The Error Messages handler property is available in File elements, Image elements, all Action elements, Omniscript Script Configuration, and Setup.").

1. In the Omniscript's Script Configuration, expand the **Error Messages** section, and click **Add Custom Error Message**.
2. Leave the **Path** value blank. The error message is in the Omniscript's root path.
3. In the **Value** field, enter this default error message text: This saved Omniscript has been updated since resuming. To see the latest updates, please exit and resume the saved Omniscript again.
4. In the **Message** field, enter a custom error message.
5. Save and Activate the Omniscript.
6. (Optional) Test the Omniscript by taking these steps:
    
    1. Open the Omniscript and save an instance.
    2. Resume the saved Omniscript instance in two separate tabs.
    3. In one of the instances, add additional information and save the Omniscript.
    4. In the other instance, try to add information and save the instance to view the custom error.