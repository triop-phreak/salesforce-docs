---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6265bc5a7226f5870b9e15a56a96e1d9dbdfa4f20f3b01499364bb7b790a0e5
title: ConnectApi.EthocaEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/input-classes/apex-connectapi-input-ethoca-event.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-ethoca-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e95247a0ce531d6a986dfa0742ad05fbea65a0af61820238ffa37f51dc74383
products:
  - Financial Services
---

# ConnectApi.EthocaEvent

Ethoca event input class.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`eventType`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Type of event.|Required|60.0|
|`id`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the event.|Required|60.0|
|`resourceLink`|[ConnectApi.​EthocaLinks](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-ethoca-links.md)|Resource link for the event.|Required|60.0|

