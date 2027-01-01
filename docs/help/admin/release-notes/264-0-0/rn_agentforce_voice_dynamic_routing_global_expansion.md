---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e592a7fa80c69bf6d87dcd3cdef9bd684c6349c02f5035252074b64b543394f3
title: Global Expansion for Agentforce Voice with Dynamic Routing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_voice_dynamic_routing_global_expansion.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_voice_dynamic_routing_global_expansion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d3edf33672abfda1efe07957c09f071cbf33ce17da67598cec7fa8f5ab94c43
description: To expand the reach of Dynamic Routing, we are continuously adding local phone numbers in more countries throughout this release.
products:
  - Cross Cloud
release: "264"
---
# Global Expansion for Agentforce Voice with Dynamic Routing

To expand the reach of Dynamic Routing, we are continuously adding local phone numbers in more countries throughout this release.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions, and [Salesforce Voice add-ons](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&language=en_US&type=5).

**When:** This table lists the dates on which we added local numbers for additional countries.

 
| Country | Available On |
| --- | --- |
| Brazil, Canada, Philippines, and United States | December 4, 2026 |
| Chile, Hong Kong, South Korea, and Thailand | November 6, 2026 |
| Columbia and Singapore | October 8, 2026 |
| Japan | September 3, 2026 |
| Ireland, Israel, and Mexico | August 14, 2026 |

**How:** To connect to the voice-enabled agent, call the `reserveRoutableNumber` API, and then forward the call to the local number.

#### See Also

- [_Developer Guide_: Reserve a Routable Number](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-reserve-routable-number.html)