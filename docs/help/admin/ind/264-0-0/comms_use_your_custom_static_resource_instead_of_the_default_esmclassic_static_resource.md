---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56576828bc7ee4c467e895c964b65863e1d1b5bc7fd2d29b7819c78ff125b789
title: Customize the Style Elements of Your Enterprise Sales Management User Interface (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_use_your_custom_static_resource_instead_of_the_default_esmclassic_static_resource.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_use_your_custom_static_resource_instead_of_the_default_esmclassic_static_resource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37ea0ce7b46cfdd9b31d13fcec7c4eb59aac102869581f9cd0004d886b3694ce
description: With a custom static resource file, you can change the color of tabs, the size of buttons, and so on.
products:
  - Communications
release: "264"
---
# Customize the Style Elements of Your Enterprise Sales Management User Interface (Managed Package)

With a custom static resource file, you can change the color of tabs, the size of buttons, and so on.

To customize the ESM user interface, create your own custom static resource instead of using the default ESMClassic static resource.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

1. Create a custom static resource file, and then upload it.
    
    You can also download the ESMClassic static resource file, make your required changes, and then upload it with a new name.
2. Select the static resource file that you uploaded.
3. Right-click **View File**, and then select **Copy Link Address**.
4. Copy the resource file path from the link address.
    
    For example, `/resource/1704466241000/esmClassicCustom`
5. On the CPQ Configuration Setup page, create a configuration with B2BCustomStyleSheetUrl as the key.
    1. From the App Launcher, find and select **Vlocity CMT Administration**.
    2. In the Custom Settings section, select **CPQ Configuration Setup**.
    3. At the bottom of the page, click **Add**.
    4. Enter the name of your configuration.
        
        For example, B2BCustomStyleSheetUrl.
    5. Enter the resource file path that you copied as the setup value.
    6. Save your changes.

See Also:

[Managing Static Resources](https://help.salesforce.com/s/articleView?id=platform.pages_static_resources_manage.htm&type=5&language=en_US)

[Viewing and Editing Static Resources](https://help.salesforce.com/s/articleView?id=platform.pages_static_resources_edit.htm&type=5&language=en_US)