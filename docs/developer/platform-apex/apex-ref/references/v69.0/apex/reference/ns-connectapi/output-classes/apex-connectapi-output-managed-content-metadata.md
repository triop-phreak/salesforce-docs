---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f386217b6c3b035aa639b7380fcfbf332ad57795ebccb5f815a1a20901c03a7
title: ConnectApi.ManagedContentMetadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-metadata.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33d7527b1179c24251064464f0fbb3b9d055053e685f7c5de87cb4f87d87cd5f
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentMetadata

Single managed content item that was exposed as metadata.

| Property Name        | Type   | Description                                                                                                                          | Available Version |
| -------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------ | ----------------- |
| `contentKey`         | String | Resolved content key.                                                                                                                | 68.0              |
| `fullyQualifiedName` | String | Full Metadata API name of the created DigitalExperience component, such as `<spaceDeveloperName>.<contentTypeFqn>/<contentApiName>`. | 68.0              |
| `managedContentId`   | String | Resolved managed content ID.                                                                                                         | 68.0              |
| `resourceURL`        | String | URL of the exposed managed content.                                                                                                  | 68.0              |

**See Also**

- [ConnectApi.ManagedContentMetadataCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-metadata-collection.md)
