---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fd239f5750b37d263dbdf0793cc73a79cb552e2dc7a7fd5d3ca13f221942950
title: Data Extension Sends in MobilePush
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_data_extension_sends_in_mobilepush.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_data_extension_sends_in_mobilepush.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f037c1932682c60050df4046f077ee8c91028d22397a97167edcf4061668b3a
description: Improve audience segmentation and filtering for your MobilePush messages with attributes and information stored in data extensions. When you send to a data extension, you can reach audiences in multiple channels and use existing data extensions for sends rather than creating lists from scratch. You can further personalize messages using data from your data extension that is not included in the Contact data.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Data Extension Sends in MobilePush

Improve audience segmentation and filtering for your MobilePush messages with attributes and information stored in data extensions. When you send to a data extension, you can reach audiences in multiple channels and use existing data extensions for sends rather than creating lists from scratch. You can further personalize messages using data from your data extension that is not included in the Contact data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note You do not have to select an app when you create your MobilePush data extension. The app is selected during the send process.

1. Create a data extension in Contact Builder with your preferred contacts.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)
    
    Note To use data extensions in MobilePush, mark your data extension as sendable and use Subscriber Key for the send relationship.
2. In MobilePush, select the data extension audience type when you create your message (Schedule and Automation only). If using Journey Builder, select data extension as your entry source.

#### See Also

- [Data Extensions in Contact Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_data_extensions.htm&language=en_US)
- [https://help.salesforce.com/s/articleView?id=mktg.mc\_cab\_data\_extensions\_manage.htm](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_data_extensions_manage.htm&language=en_US)
- [Create a Push Notification Send Logging Data Extension](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_push_sendlog.htm&language=en_US)
- [Email Studio List Versus Email Studio Data Extension](https://help.salesforce.com/s/articleView?id=mktg.mc_es_list_versus_data_extension.htm&language=en_US)