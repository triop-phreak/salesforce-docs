---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8d34ee3ae1b02e16c3dedb1ae6702f374c3801e3073ba50468142a71b391f8d
title: What Is Encrypted with Chatter Encryption?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_what_chatter.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_what_chatter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81aba932a5a1fa968ee2687c84282bc547cac41e651fd72bf1e0a11b1ae9098c
description: Chatter Encryption is an application tier encryption that covers data in feed posts and comments, questions and answers, link names, and URLs. It also includes poll choices and questions and content from your custom rich publisher apps.
products:
  - Security
  - Cross Cloud
release: "264"
---
# What Is Encrypted with Chatter Encryption?

Chatter Encryption is an application tier encryption that covers data in feed posts and comments, questions and answers, link names, and URLs. It also includes poll choices and questions and content from your custom rich publisher apps.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

When you use Chatter encryption when Database Encryption is on, the Chatter encryption happens first using its own tenant secret.

The revision history of encrypted Chatter fields is also encrypted. If you edit or update an encrypted Chatter field, the old information remains encrypted.

Chatter encryption shares the tenant secret used for Fields (Probabilistic) and Files and Attachments.

#### See Also

- [Chatter Data](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_chatter_about.htm&language=en_US)