---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 825a73e9771b0f388f6efccfa71d58f11648cf0396103b57d67e5353361795ed
title: Managing Connected Apps
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/exchange/managing-connected-apps.md
canonical_url: https://docs.mulesoft.com/exchange/managing-connected-apps
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d649dde50f6a1288f841b67b8ee232821f18c0e9ac3b5028ed10acb7783df459
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
---
product: Exchange
---

# Managing Connected Apps

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Connected apps are applications that allow external applications to securely interact with the
Anypoint Platform APIs by providing controlled access to its resources using OAuth 2.0
authentication protocols, without the need to share user credentials directly. For more information,
see [Connected Apps in Anypoint Platform](https://docs.mulesoft.com/access-management/connected-apps-overview).

When an asset is created using a connected app and is published to Exchange, the creator of the
asset is automatically set as the owner of the connected app.

Control whether or not to assign owner roles when creating assets using a connected app to avoid
going over the maximum role
[limit](https://docs.mulesoft.com/access-management/troubleshooting-anypoint-platform-access#access-management-limits).

When enabled, when creating new assets using a connected app, roles aren’t assigned to connected app
owners. When disabled, roles are assigned by default.

1.  From the navigation bar, select **Settings** and select **Asset Deletion & Connected Apps
    Management**.

2.  In **Connected Application Owner Configuration**, enable or disable the option.

## See Also

[Connected Application Authentication](https://docs.mulesoft.com/exchange/connected-app-authentication)
