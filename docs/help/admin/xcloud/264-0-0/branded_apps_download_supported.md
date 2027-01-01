---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fc819551fd1fc9d3a831b1a33e35e15568e958e0cff692dcb9baa7a4b8f954d
title: Supported Download Types in Mobile Publisher for Experience Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_download_supported.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_download_supported.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07a63801fe55f306bb8686264f849dddc5e34dedacb29005d23eab030221ca9e
description: Give your app users the ability to download and save files to their personal devices. Mobile Publisher apps support several types of downloads.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Supported Download Types in Mobile Publisher for Experience Cloud

Give your app users the ability to download and save files to their personal devices. Mobile Publisher apps support several types of downloads.

These download types are available.

- Specific-object downloads. You can create downloads from these objects: Attachment, ContentDocument, ContentVersion, Document, and KnowledgeArticleVersion. Available for authenticated and guest users on iOS and Android apps.
- Chat-transcript downloads from [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.reimagine_miaw.htm&language=en_US) via a Binary Large Object (BLOB). Available for authenticated iOS users only.
- Third-party downloads, such as links from Google Drive or Box.com. Available for authenticated and guest users on iOS and Android apps.
- Dynamically generated download links.

You can specify whether a download link requires user authentication. If a download link allows unauthenticated downloads, a user can download the file without logging in to your Mobile Publisher app.

If you have any other document storage or dynamically generated content, Mobile Publisher recommends storing the document in one of the supported objects and providing the user a link to that object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note iOS devices support the ability to preview files before downloading them, but Android devices don’t have this functionality by default. On Mobile Publisher for Experience Cloud Android apps, you can preview a file only in the notification that the file download is complete.

Also, downloaded files on Android devices don’t save to the system’s downloads folder by default. To add a downloaded file to the system’s downloads folder, an app user must move the file to the system folder.

#### See Also

- [Attachment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/api/sforce_api_objects_attachment.htm)
- [ContentDocument](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/api/sforce_api_objects_contentdocument.htm)
- [ContentVersion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/api/sforce_api_objects_contentversion.htm)
- [Document](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/api/sforce_api_objects_document.htm)
- [KnowledgeArticleVersion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/api/sforce_api_objects_knowledgearticleversion.htm)