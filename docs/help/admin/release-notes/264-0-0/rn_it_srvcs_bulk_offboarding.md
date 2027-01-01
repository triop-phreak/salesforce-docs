---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8de81003c3699b72022537167ba979e3dc91eee227cbdb3ae7dd78474b702ff
title: Reclaim All Employee Hardware in One Bulk Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_it_srvcs_bulk_offboarding.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_bulk_offboarding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbf4cc12e5c9f17ca32b22beeeb910bb237e2ef7109311cd249654886133b681
description: Process hardware returns for departing employees with a single action. Asset managers can initiate bulk reclamation from an employee record, multi-select employees from a list view, or upload a CSV file for asynchronous batch processing. Employees receive one consolidated email detailing all assets requiring return, instead of separate notifications for each device.
products:
  - Cross Cloud
release: "264"
---
# Reclaim All Employee Hardware in One Bulk Action

Process hardware returns for departing employees with a single action. Asset managers can initiate bulk reclamation from an employee record, multi-select employees from a list view, or upload a CSV file for asynchronous batch processing. Employees receive one consolidated email detailing all assets requiring return, instead of separate notifications for each device.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with the IT Service add-on.

**Who:** To run list view or CSV-based offboarding, you need the Hardware Asset Management - Asset Manager permission.

**Why:** Offboarding employees with assets like laptops, monitors, and phones previously required separate reclaim processes. These separate processes created administrative overhead and confused employees with multiple return notifications. Bulk reclamation generates one parent service request per batch. It creates one child service request and return order per employee, listing assets as line items. Employees receive one consolidated email with all assets requiring return and a link to select their return method and confirm shipping or drop-off details. The batch processing architecture handles large offboarding events of 100 or more employees without triggering the system limits that previously caused timeouts.