---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7d2b1af3473bffe99ae60764e96f6aaaa4d9f12972f55ff7debe5480e4965b9
title: Enabling the AllTriggers Custom Setting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_enabling_the_alltriggers_custom_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_enabling_the_alltriggers_custom_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e23e07842cab5bfab7d2bb8d561c07f87cd34cf6bfe76e0b77cb4c13c0533b18
description: To use ​Salesforce Industries Communications, Media, and Energy, the AllTriggers custom setting must be set to on. These triggers generate global keys.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Enabling the AllTriggers Custom Setting

To use ​Salesforce Industries Communications, Media, and Energy, the AllTriggers custom setting must be set to on. These triggers generate global keys.

1. From Setup, in the **Quick Find** box, enter Custom Settings.
2. Click **Custom Settings**.
3. Next to Trigger Setup, click **Manage**.
    
    If you don't see Trigger Setup, click the **more** link at the bottom of the page until it is displayed.
4. Click **AllTriggers**. If AllTriggers is not present, create the entry:
    
    - Click **New**.
    - On the **Trigger Setup Edit** page, enter the following information:
        
        - **Name** is AllTriggers
        - Select **Trigger On**.
5. Ensure the **Trigger On** checkbox is selected.
    
    If it is not, click **Edit** and select **Trigger On**.
6. Click **Save**.