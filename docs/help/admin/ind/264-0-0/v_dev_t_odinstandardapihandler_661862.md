---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3309ad8b2e7715d83c78a990cddc56ed66054999ceb19b1c523bfd53f51b0e3
title: OdinStandardAPIHandler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_odinstandardapihandler_661862.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_odinstandardapihandler_661862.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae13f005ff1bfd0a7559dbd7fb6a4b8f642e86f7b8d4ef828b22388451e2bf32
description: "OdinStandardAPIHandler is one of the implementations supported by the OdinAPIHandler interface. It helps to manage the synchronous communication between CPQ and the order management system. It is used in the following Cart-Based APIs:"
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# OdinStandardAPIHandler

OdinStandardAPIHandler is one of the implementations supported by the OdinAPIHandler interface. It helps to manage the synchronous communication between CPQ and the order management system. It is used in the following Cart-Based APIs:

- checkout: Uses OdinAPIHandler's submitOrder method, which queries for data to prepare a request to the order management system, handles the response (Accepted, Rejected, or Provisionally Accepted), and updates the order and order items.
- : Uses OdinAPIHandler's freezeOrder method, which creates a freeze order request to the order management system, handles the response (Freeze Request Accepted or Freeze Request Rejected), and updates the order and order items.
- : Uses OdinAPIHandler's unfreezeOrder method, which creates an unfreeze order request to the order management system, handles the response (Unfreeze Request Accepted), and updates the order and order items. With CME Winter '20 and later releases, unfreezeOrder also supports the Unfreeze Rejected response.

## Interface

OdinAPIHandler

## Related Implementations

OdinAPIAutoAssetizeHandler