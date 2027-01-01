---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bff8781134a0b59755f76ae2733cd35512bb18340c93ebdc912aa48f70a660bf
title: Enable Custom Settings for MuleSoft
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_enable_custom_settings_for_mulesoft.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_enable_custom_settings_for_mulesoft.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b248bf1b5dadcfd19817ef7d9df85b46631359e1dbc056271f94bbabf382bb11
description: Custom settings are similar to custom objects. Application developers can create custom sets of data and associate custom data with an organization, profile, or specific user. All custom settings data is exposed in the application cache. This enables efficient access without the cost of repeated queries to the database.
products:
  - Media
release: "264"
---
# Enable Custom Settings for MuleSoft

Custom settings are similar to custom objects. Application developers can create custom sets of data and associate custom data with an organization, profile, or specific user. All custom settings data is exposed in the application cache. This enables efficient access without the cost of repeated queries to the database.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features: | MediaCloudPlus Runtime |

1. From Setup, in the Quick Find box, enter custom and click **Custom Settings**.
2. Select **Media Configuration** from the list.
3. Click **Manage**.
    
    You're directed to a page listing ad server configurations.
4. To add a set of data, click **New**.
5. To add a Digital Ad Server, enter these:
    1. For Name, enter isMuleOn-Digital.
    2. For Description, enter the description for custom settings.
    3. Make sure that the Setup Value is selected.
6. To add a Linear Ad Server, enter these:
    1. For Name, enter isMuleOn-TV.
    2. For Description, enter the description for custom settings.
    3. Make sure that the Setup Value is selected.
7. Save your changes.