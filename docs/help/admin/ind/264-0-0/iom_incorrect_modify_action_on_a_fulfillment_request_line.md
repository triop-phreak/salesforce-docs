---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4227e4b19fc8e079b53db9761b55cce72556eb8d07da1a005a3b2530fd6712f1
title: Incorrect Modify Action on a Fulfillment Request Line
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/iom_incorrect_modify_action_on_a_fulfillment_request_line.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.iom_incorrect_modify_action_on_a_fulfillment_request_line.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c53037a1928906a8742d76abd6e52efb08f9af712181c93354808833331a5c15
description: There's been no change, but a FRL is still showing the Modify action. This situation can happen for a couple of reasons, described in this topic.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Incorrect Modify Action on a Fulfillment Request Line

There's been no change, but a FRL is still showing the Modify action. This situation can happen for a couple of reasons, described in this topic.

- The ServiceAccountId or BillingAccountId on the Inventory item is different from the asset.
- One of the child FulfilmentRequestLines has been deleted or added. In this case, the parent FulfilmentRequestLine action becomes Modify.