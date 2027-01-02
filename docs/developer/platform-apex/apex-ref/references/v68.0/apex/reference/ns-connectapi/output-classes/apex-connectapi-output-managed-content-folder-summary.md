---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbb274df90e502f38b6f94a24a01172a3309917bd499abd8366b2a2b03962eab
title: ConnectApi.ManagedContentFolderSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-folder-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-folder-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70abf5cb88758a4ed9b29a4d1b3df94c32d8bb872c91d824a5d02041c2bfab57
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentFolderSummary

Information about the managed content folder.

| Property Name | Type   | Description                                                                                                                                                                                                                                        | Available Version |
| ------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `id`          | String | ID of the managed content folder in the authoring space.                                                                                                                                                                                           | 60.0              |
| `name`        | String | Name of the managed content folder. Returned only in the response to creating managed content.                                                                                                                                                     | 68.0              |
| `path`        | String | Path of the managed content folder relative to the workspace root, for example `/Marketing/Campaigns/Q1`. The workspace root is `/`. Can be used as `folderPath` when creating content. Returned only in the response to creating managed content. | 68.0              |
| `resourceUrl` | String | Resource URL of the managed content folder.                                                                                                                                                                                                        | 60.0              |

**See Also**

- [ConnectApi.ManagedContentDocument](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-document.md)
- [ConnectApi.ManagedContentVariant](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-variant.md)
- [ConnectApi.ManagedContentDocumentClone](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-document-clone.md)
