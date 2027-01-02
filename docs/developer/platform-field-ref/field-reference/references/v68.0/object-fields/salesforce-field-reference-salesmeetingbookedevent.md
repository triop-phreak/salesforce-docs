---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0fd0cada4716dc4b7fb02bc60c675ee4da5508937b079567266fd1e337a9722
title: SalesMeetingBookedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-salesmeetingbookedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-salesmeetingbookedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66e02061a341a42ace0b85e53eb39cb22b70ef529efea81351bbefaca5043ace
products:
  - Salesforce Platform
---

# SalesMeetingBookedEvent

Notifies subscribers when a lead books a sales meeting via an inbound web agent or other service. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see SalesMeetingBookedEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`Orchestrator`|Orchestrator|string| |15| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`Target`|Target|string| |15| | |

