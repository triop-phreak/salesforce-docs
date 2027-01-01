---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00922de6328bd0b3d32dc37d7c85026166249e21e5731c731319806cd3840303
title: Send Message Using Tags Via API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_send_message_using_tags_via_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_send_message_using_tags_via_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f008587d6b35b702029a86f28a5a9484bca1efab7d321cd4f6b4e271b512e606
description: After you implement tags in MobilePush, authenticate your app and use the messageTag REST API call to send messages based on tag values.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Send Message Using Tags Via API

After you implement tags in MobilePush, authenticate your app and use the messageTag REST API call to send messages based on tag values.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_example.png)

Example

```html
POST /push/v1/messageTag/ODM6MTE0OjA/send HTTP/1.1
Authorization: Bearer YOUR_API_TOKEN_VALUE
Content-Type: application/json
Host: www.exacttargetapis.com
Connection: close
User-Agent: Paw/2.2.2 (Macintosh; OS X/10.10.4) GCDHTTPRequest
Content-Length: 83
{"InclusionTags":["Hiking"],
"Override":"true",
"MessageText":"Hiking Only Message"}
```

#### See Also

- [Marketing Cloud Engagement API References](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apis-overview.html)