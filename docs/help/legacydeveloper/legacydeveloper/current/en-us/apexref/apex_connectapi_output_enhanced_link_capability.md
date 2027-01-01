---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a93d8cae3291855c6d36368c321eaeef496520980f644078d91a858e0bef1642
title: ConnectApi.EnhancedLinkCapability
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_enhanced_link_capability.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_enhanced_link_capability.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5221ffbaaf0b513ea4d58cfb84569cc36aa11bf721a0288a7a1ad4aa12c996f4
description: If a feed element has this capability, it has a link that may contain supplemental information like an icon, a title, and a description.
---
# ConnectApi.EnhancedLinkCapability

If a feed element has this capability, it has a link that may contain supplemental information like an icon, a title, and a description.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capability.htm "A feed element capability, which defines the characteristics of a feed element.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| description | String | A description with a 500 character limit. | 32.0 |
| icon | [ConnectApi.Icon](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_icon.htm#apex_connectapi_output_icon "Icon.") | A icon. | 32.0 |
| linkRecordId | String | A ID associated with the link if the link URL refers to a Salesforce record. | 32.0 |
| linkUrl | String | A link URL to a detail page if available content can’t display inline. | 32.0 |
| title | String | A title to a detail page. | 32.0 |

#### See Also

- [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capabilities.htm "A container for all capabilities that can be included with a feed element.")