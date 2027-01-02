---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8cb88403489e3ac912691a23a6ecd4955db3491105ad3ae6d3dcd28bb6e880ae
title: LightningOutApp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-lightningoutapp.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-lightningoutapp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f18906c025af354cd771c93017350c2cf07800f9ae5b033325bf05354f703c4
products:
  - Salesforce Platform
---
# LightningOutApp

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

LightningOutApp components are stored in the **lightningOutApp** directory. Files use the **.lightningOutApp** file extension.

## Fields

### allowedDomains

- **Type:** AllowedDomains
- **Required:** No

### applicationName

- **Type:** string
- **Required:** Yes

### components

- **Type:** Components
- **Required:** No

### isEnabled

- **Type:** boolean
- **Required:** Yes

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is protected (true) or unprotected (false). Protected components in a managed package can't be referenced by subscriber org customizations.

### runtime

- **Type:** LightningOutAppRuntimeType
- **Required:** No

