---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd13e727c728595f4f588cc307b4d6c89215cbe4efd85980acd093e1bee58923
title: chatter:userPhotoUpload
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-chatter-userphotoupload.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-chatter-userphotoupload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c8b24344b0299a4fa94056ce788cf80b1589cabe89afc730611050d0a442608
products:
  - Salesforce Platform
---

# chatter:userPhotoUpload

Uploads a user’s photo to their Chatter profile page. To use this component, you must enable Chatter in the org. Users must belong to either Standard User, Portal User, High Volume Portal User, or Chatter External User profiles.

## Attributes

|Attribute Name|Attribute Type|Description|Required?|API Version|Access|
|--------------|--------------|-----------|---------|-----------|------|
|`id`|String|An identifier that allows the component to be referenced by other components in the page.| |14.0|global|
|`rendered`|Boolean|A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true.| |14.0|global|
|`showOriginalPhoto`|Boolean|Displays the photo in its original format instead of the default cropped format.| |28.0||

