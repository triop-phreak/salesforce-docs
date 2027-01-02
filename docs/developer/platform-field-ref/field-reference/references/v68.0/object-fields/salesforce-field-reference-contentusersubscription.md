---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 784d111a0d387945c8f5bdff321e938fcdb4c4bd1ada70a3c31da8828cb7686c
title: ContentUserSubscription
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contentusersubscription.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contentusersubscription.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c01319afdab746ea517da109248b5c76f5e5f61fdc7cacaf9379b20c5eda7477
products:
  - Salesforce Platform
---

# ContentUserSubscription

Represents a subscription for a user following another user. This object is available in API version 42.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContentUserSubscription](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentusersubscription.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Id`|ContentUserSubscription ID|id| |18| | |
|`SubscribedToUserId`|User ID|reference| |18| | |
|`SubscriberUserId`|User ID|reference| |18| | |

