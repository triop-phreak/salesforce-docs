---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b765483e6cefc8b9aaa15764a7cfc222abb833ef528512ac783d29ed308859a6
title: WorkflowNotification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-workflownotification.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-workflownotification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd049c82f6ec831414255a7a360e30abec96d096c657cfccbbd9d150610cfc16
products:
  - Salesforce Platform
---
# WorkflowNotification

## Parent Type

This type extends WorkflowAction and inherits its fields.

## Fields

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is protected (true) or unprotected (false). Protected components in a managed package can't be referenced by subscriber org customizations.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

### notificationType

- **Type:** NotificationDefinitionType (enumeration of type string)
- **Required:** No

### referenceObject

- **Type:** NotificationTriggerObject (enumeration of type string)
- **Required:** No

### refObjectApiName

- **Type:** string
- **Required:** No

### relatedObjectApiRef

- **Type:** string
- **Required:** No

### status

- **Type:** NotificationStatus (enumeration of type string)
- **Required:** Yes

### triggerEventType

- **Type:** NotificationTriggerType (enumeration of type string)
- **Required:** Yes

### usageType

- **Type:** NotificationUsageType (enumeration of type string)
- **Required:** Yes

