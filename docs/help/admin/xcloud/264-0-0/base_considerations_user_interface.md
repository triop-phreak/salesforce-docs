---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24d93a92e9d04284a8368567e38ef6a5e17d5a9fb0c71afe04616d153b9c0081
title: User Interface Settings Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/base_considerations_user_interface.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.base_considerations_user_interface.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da951ca24723ef44bedbb05a3420e75e44586399aee6d93db6afc453071f9c5f
description: There are important permission and navigation considerations related to enabling Quick Settings and vertical navigation.
products:
  - Cross Cloud
release: "264"
---
# User Interface Settings Considerations

There are important permission and navigation considerations related to enabling Quick Settings and vertical navigation.

- In Starter and Pro Suite editions, Quick Settings and the vertical navigation bar are turned on by default. If you upgraded from Starter or Pro Suite to another edition, these settings remain turned on unless you turn them off in Setup.
- If you turn on Quick Settings, only users with the Customize Application and Modify All Data permissions see ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-base-264-0-0-production-enus/3254a0bc-4b3d-4c4a-9d98-9ce415bf7863/base/images/setup_60.png) and can access Setup. If a user previously accessed ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-base-264-0-0-production-enus/3254a0bc-4b3d-4c4a-9d98-9ce415bf7863/base/images/setup_60.png) via the View Setup and Configuration permission, they now need the Customize Application and Modify All Data permissions to access Setup.
- All users see the vertical navigation bar if this setting is turned on. They can customize the apps they have access to and the order in which they appear.
- If the vertical navigation bar is turned on, the App Launcher icon (![icon of multiple app options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-base-264-0-0-production-enus/3254a0bc-4b3d-4c4a-9d98-9ce415bf7863/base/images/app_launcher.png)) disappears from the horizontal navigation bar. To access App Launcher, click More from the vertical navigation bar.