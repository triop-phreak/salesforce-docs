---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83b9784b99ad831d3fa6411d35171b6d619cfef5e817fdd2fc3f7e2efa288d2b
title: Rollback Orchestration Items Not Associated with an Order Item or Fulfillment Request Line
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/iom_rollback_orchestration_items_not_associated_with_an_order_item_or_fulfillment_request_line.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.iom_rollback_orchestration_items_not_associated_with_an_order_item_or_fulfillment_request_line.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05afc526cc60a2939e12845a7bef45def3914427ac1607a71b4fbbe895458dfd
description: This issue can happen when orchestration scenarios still evaluate to True during the Cancel order submission.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Rollback Orchestration Items Not Associated with an Order Item or Fulfillment Request Line

This issue can happen when orchestration scenarios still evaluate to True during the Cancel order submission.

Even if an orchestration scenario evaluated to true during the original order submission, verify that that's still the case during the Cancel order submission.