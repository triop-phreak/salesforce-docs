---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f9ac369c12597ba0fea2fd4c0bc58289de4c6e722ba620c281d23fc898364d3
title: ChatterActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-chatteractivity.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-chatteractivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ee14997b6f57789941974f081145ff78caccb2940ebf98365ebd9114a5721e7
products:
  - Salesforce Platform
---

# ChatterActivity

ChatterActivity represents the number of posts and comments made by a user and the number of comments and likes on posts and comments received by the same user. This object is available in API version 23.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ChatterActivity](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_chatteractivity.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CommentCount`|Comment Count|int|9| | | |
|`CommentReceivedCount`|Comment Received Count|int|9| | | |
|`Id`|Chatter Activity ID|id| |18| | |
|`InfluenceRawRank`|Influence Raw Rank|int|9| | | |
|`LikeReceivedCount`|Like Received Count|int|9| | | |
|`NetworkId`|Network ID|reference| |18| | |
|`ParentId`|Parent ID|reference| |18| | |
|`PostCount`|Post Count|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

