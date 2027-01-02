---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b5c6c0cde07f9e1a3adc9e979855584a8948badf75a6bef30046e50f2713c07
title: ConnectApi.ManagedContentVariantStatusOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-variant-status.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-variant-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 048975dd8ace0e973b48228bac502a42aaca33b58da2956017435db8b0d29911
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentVariantStatusOutput

Information about a managed content variant's status in the authoring space.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`label`|String|Localized label for the status.|60.0|
|`status`|[`ConnectApi.​ManagedContent​VariantStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapimanagedcontentvariantstatus)|Status of the managed content variant. Values are:<ul><li>`Draft`—Content isn’t published.</li><li>`Published`—Content is published and available for use in your live sites.</li><li>`Revised`—Content that’s published and edited. Publish this content to make the changes available for use in your live sites.</li></ul>|60.0|

**See Also**  


-   [ConnectApi.ManagedContentDocument](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-document.md)
-   [ConnectApi.ManagedContentVariant](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-variant.md)

