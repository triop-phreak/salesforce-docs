---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: ef8fc0e3a1bea7a602ab75e5ddba0bc6c34d5700fcf5cb147abe556d28830f1c
title: ConnectApi.ManagedContentDocumentCloneInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_managed_content_document_clone.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_managed_content_document_clone.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2491a87805ee53c1cf7a62a9c48db8785622e79f35614a6fcbc7ce5e4d18953a
description: Managed content clone input.
---
# ConnectApi.ManagedContentDocumentCloneInput

Managed content clone input.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| apiName | String | API name of the cloned content. | Optional | 61.0 |
| contentSpaceOr​FolderId | String | ID of the target folder for the cloned content. If unspecified, defaults to the folder of the source content. | Optional | 61.0 |
| includeVariants | Boolean | Specifies whether to include variants (true) or not (false) when cloning the content. If unspecified, default is false. | Optional | 61.0 |
| title | String | Title of the cloned content. If unspecified, “clone of” is appended to the source content’s title. | Optional | 61.0 |

#### See Also

- [cloneManagedContentDocument(contentKeyOrId, ManagedContentCloneInputParam)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContent_static_methods.htm#apex_ConnectAPI_ManagedContent_cloneManagedContentDocument_1 "Clone a piece of managed content.")