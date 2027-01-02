---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70b615f31ec1d293a6d8fa69d8ec581283a188aabed5a9deba1b0437804b7265
title: ConnectApi.ManagedContentSpaceFolderItemContentSummaryV2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-space-folder-item-content-summary-v2.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-space-folder-item-content-summary-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e334473169568b559ffb43e7c411bb0bef93d51cc77e36924856bd9525a43ce
products:
  - Salesforce Platform
---
# ConnectApi.ManagedContentSpaceFolderItemContentSummaryV2

Content-specific details of a folder item in a managed content space folder.



| Property Name             | Type                                                                                                                   | Description                                                                                                                    | Available Version |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ----------------- |
| `contentKey`              | String                                                                                                                 | Content key of the managed content, such as MCA4CCV5QS2BAB5H7YRCRPTCWGZQ.                                                      | 69.0              |
| `contentType`             | [`ConnectApi.ManagedContentTypePublicSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-type-public-summary.md)          | Type of managed content.                                                                                                       | 69.0              |
| `isPublished`             | Boolean                                                                                                                | Specifies whether this content is published (`true`) or not (`false`).                                                         | 69.0              |
| `language`                | [`ConnectApi.ManagedContentLanguageSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-language-summary.md)               | Language summary of the managed content.                                                                                       | 69.0              |
| `managedContentVariantId` | String                                                                                                                 | ID of the primary managed content variant.                                                                                     | 69.0              |
| `mimeType`                | String                                                                                                                 | Mimetype for media content.                                                                                                    | 69.0              |
| `sourceContext`           | [`ConnectApi.ConnectManagedContentSourceContext`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectmanagedcontentsourcecontext) | Context in which the content was created. Values are: <ul><li>`AgenticContent`</li><li>`DigitalAssetManagerProvider`</li></ul> | 69.0              |
| `status`                  | [`ConnectApi.ManagedContentVariantStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapimanagedcontentvariantstatus)               | Status of the managed content variant. Values are: <ul><li>`Draft`</li><li>`Published`</li><li>`Revised`</li></ul>             | 69.0              |

**See Also**

- [ConnectApi.ManagedContentSpaceFolderItemV2](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-space-folder-item-v2.md)
