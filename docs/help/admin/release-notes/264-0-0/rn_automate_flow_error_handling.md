---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9eec5363fcbb0d0a1fb31a67d4ce35316147b51ee04e048d152a31858e293081
title: Flow Error Handling Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_error_handling.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_error_handling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 183fd3c0f32ee1baf09dcdce574a4af035ede6f6d4f3457277e6e239176a6df2
description: Catch field length violations when you save a flow, before they cause run-time failures. Find missing required fields in Create Records elements at save time. Reduce limit failures in scheduled flows with dynamic batch sizing. Automatically retry flows that hit record lock contention.
products:
  - Cross Cloud
release: "264"
---
# Flow Error Handling Updates

Catch field length violations when you save a flow, before they cause run-time failures. Find missing required fields in Create Records elements at save time. Reduce limit failures in scheduled flows with dynamic batch sizing. Automatically retry flows that hit record lock contention.

- **[Catch Field Length Violations When You Save a Flow](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_catch_field_size_violations_264.htm&release=264.0.0&type=5)**  
    Avoid run-time failures by validating field length constraints when you design and save a flow. If a Create Record or Update Record element sets a record field to a text value that's too long, Flow Builder shows a warning. By identifying the specific field and the value that exceeds the limit, this validation helps you catch configuration errors before they cause run-time failures.
- **[Catch Missing Required Fields When You Save a Flow](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_catch_missing_required_fields_264.htm&release=264.0.0&type=5)**  
    It's now easier to identify missing required fields in Create Records elements when you save a flow. Flow Builder warns you when a Create Records element that uses a record variable is missing an assignment for a required field. Previously, Flow Builder didn't indicate which required fields were missing from a Create Records element. You discovered missing fields only when the flow ran and failed.
- **[Reduce Flow Failures Caused by Record Lock Contention](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_row_lock_retry_264.htm&release=264.0.0&type=5)**  
    Flows automatically try again when they encounter a record lock error during transaction initialization. When multiple processes try to update the same record simultaneously, the flow waits 10 seconds and makes one more try. This delay gives the other process time to complete and release the lock. This change applies to schedule-triggered flows with run-time API version 62.0 or lesser.