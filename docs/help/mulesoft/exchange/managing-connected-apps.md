---
product: Exchange
---

# Managing Connected Apps

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Connected apps are applications that allow external applications to securely interact with the
Anypoint Platform APIs by providing controlled access to its resources using OAuth 2.0
authentication protocols, without the need to share user credentials directly. For more information,
see [Connected Apps in Anypoint Platform](../access-management/connected-apps-overview).

When an asset is created using a connected app and is published to Exchange, the creator of the
asset is automatically set as the owner of the connected app.

Control whether or not to assign owner roles when creating assets using a connected app to avoid
going over the maximum role
[limit](../access-management/troubleshooting-anypoint-platform-access#access-management-limits).

When enabled, when creating new assets using a connected app, roles aren’t assigned to connected app
owners. When disabled, roles are assigned by default.

1.  From the navigation bar, select **Settings** and select **Asset Deletion & Connected Apps
    Management**.

2.  In **Connected Application Owner Configuration**, enable or disable the option.

## See Also

[Connected Application Authentication](connected-app-authentication)
