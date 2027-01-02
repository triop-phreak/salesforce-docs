---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d631c5186c3c56dce6f31235fa451b3e5d3d08302da4ccb788e29916e9e05c2f
title: ContentDocumentSubscription
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contentdocumentsubscription.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contentdocumentsubscription.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6fcae1227102c4866754bbd4d31d0baf049c7767174b29861dc85ff657c2d7e2
products:
  - Salesforce Platform
---

# ContentDocumentSubscription

Represents a subscription for a user following or commenting on a file in a library. This object is available in API version 42.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContentDocumentSubscription](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentdocumentsubscription.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContentDocumentId`|Document ID|reference| |18| | |
|`Id`|ContentDocumentSubscription ID|id| |18| | |
|`IsCommentSub`|Is Comment Subscription|boolean| | | | |
|`IsDocumentSub`|Is Document Subscription|boolean| | | | |
|`UserId`|User ID|reference| |18| | |

