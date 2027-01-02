---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79fcd13b7646c70aee13540fdd4fac98a4432ccb51e5c9d559ccd8a98eb95485
title: MetadataWarningsHeader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/header/sforce-api-header-metadatawarningsheader.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-header-metadatawarningsheader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 700ba58b88363634092cad8e1962d95ecd500f982c3abbc8506a39a8b5b6c7ac
products:
  - Salesforce Platform
---

# MetadataWarningsHeader

Allows you to save metadata even if warnings are returned.

## Version

This header is available in API version 35.0 and later.

## API Calls

`delete()`, `update()`, `upsert()`

## Fields

### ignoreSaveWarnings

- **Type**: boolean
- **Description**: If `true`, you can save metadata such as a flow even if there are warnings, but not if there are errors.

See Also

[Allow Metadata Save Operations to Complete with Returned Warnings](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_metadata_save_warning.htm)
