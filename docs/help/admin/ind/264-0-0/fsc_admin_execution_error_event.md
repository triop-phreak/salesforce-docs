---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 763af6e66180eda11c9531a38a61715318a42f83a51d8c9ec5f5a16b58fca64c
title: Record Association Execution Error Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_execution_error_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_execution_error_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62769661e01c20ffb69163242f35490ec6777f6f6702d280eee788c07b69f939
description: The record association builder automatically creates records when an active association criteria is met. If the record creation fails, a Record Association Execution Error Event record is created with details about the failure.
products:
  - Financial Services
release: "264"
---
# Record Association Execution Error Event

The record association builder automatically creates records when an active association criteria is met. If the record creation fails, a Record Association Execution Error Event record is created with details about the failure.

The error event provides the following information:

- Error Type: Specifies the types of error that occurred.
- Error Detail: The information about the error and its solution.
- Association Type: The type of association criteria that was triggered from the error event.
- Associated Record: The Additional information about the branch unit related record and the event.

- **[Build a Flow to Subscribe to Record Association Execution Error Events](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_execution_error_subscribe.htm&release=264.0.0&type=5)**  
    Build a flow to send an email when a Record Association Execution Error Event is published.