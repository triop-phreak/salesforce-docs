---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fcd9f474a3ab4866cff9ac725dca8a4defb53c996dea150494b6a441980e50a
title: Order In Progress
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_order_in_progress.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_order_in_progress.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90578abc3cc1e90e7a84dad33c56afe6830ae05c88fa727ab27e3f549c063152
description: This notification is sent when an order is created and submitted to the order management system. The order management system might send the Order In Progress notification message when processing the order. It can also send the fields container in the notification message, which contains any data that must be updated in the order record.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Order In Progress

This notification is sent when an order is created and submitted to the order management system. The order management system might send the Order In Progress notification message when processing the order. It can also send the **fields** container in the notification message, which contains any data that must be updated in the order record.

```
[
  {
    "orderId": "8021U000000hv6T",
    "state": "In Progress",
    "PONR": true,
    "fields": {
        "meta": {
            "updateMethod": "directfieldupdate"
      },
      "vlocity_cmt__JeopardyStatus__c": "Green"
    }
  }
]
```

Sample Apex code for invoking the Order In Progress notification:

```
Map<String, Object> orderInputMap = (Map<String, Object>) JSON.deserializeUntyped('{"orderId": "8013i000000qvWhAAI","state": "Rejected","fields": {"JeopardyStatus__c": "Green"}}');
OdinService.notify(new List<Object> { orderInputMap });
```