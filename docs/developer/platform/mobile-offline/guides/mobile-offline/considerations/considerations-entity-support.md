---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb537f96d1e55b66d2f354e434c5e97b48ee4b3c651f5e7a127b3e90f80cffd3
title: Entity Support
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/considerations/considerations-entity-support.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/considerations-entity-support.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcc2f12b6bda59478d44eb43c863cce0301c5d36dce902c6192d8c2bd9ff4fab
products:
  - Mobile App
---

# Entity Support

LWC Offline uses the UI-API to access entity data. The UI-API supports a long list of standard entities, and all custom entities.

For a complete list of supported entities, see [Supported Objects](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started_supported_objects.htm) in the _User Interface API Developer Guide_.

ContentDocument, ContentVersion, and associated entities, used as part of file uploading features, have limited support. For reliable file uploads in offline scenarios, especially for images, use the `unstable_createContentDocumentAndVersion` API from the `lightning/mobileCapabilities` module. This approach avoids sync queue issues and file size limitations. See [this sample implementation](https://github.com/forcedotcom/LWC-Mobile-Samples/blob/main/projects/UploadAndAnnotateImages/force-app/main/default/lwc/imageCapture/imageCapture.js) for the recommended pattern.

The following entities aren’t fully supported by UI-API, but are commonly used in Field Service. Support for them is incomplete.

- Case (not supported in related lists)
- LinkedArticleTask (recurrence isn’t supported)
- WorkOrder (not supported in related lists)
- WorkOrderStatus (not supported in related lists)
- WorkOrderLineItem (not supported in related lists)

**See Also**

- [_User Interface API Developer Guide:_ Supported Objects](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started_supported_objects.htm)

- [_User Interface API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/)
