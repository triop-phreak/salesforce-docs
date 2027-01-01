---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1a1474a613bd150b2d8fc559e808039731554413cd367a0868a5ca3941d7eee
title: Unable to Obtain Exclusive Access to FulfilmentRequest records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/iom_unable_to_obtain_exclusive_access_to_fulfilmentrequest_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.iom_unable_to_obtain_exclusive_access_to_fulfilmentrequest_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb92dcdc3c659187e7b0b723ab536371fa8f652c35306db7f710cc34897ff41b
description: When a swim lane finishes, its associated FulfilmentRequest, OrderItem, and FulfilmentRequestLine records are activated. If multiple Orchestration items finish near the same time, they sometimes try to activate the same FulfilmentRequest records, and run into this exception.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Unable to Obtain Exclusive Access to FulfilmentRequest records

When a swim lane finishes, its associated FulfilmentRequest, OrderItem, and FulfilmentRequestLine records are activated. If multiple Orchestration items finish near the same time, they sometimes try to activate the same FulfilmentRequest records, and run into this exception.

Try to reduce the number of orchestration items that finish at the same time.