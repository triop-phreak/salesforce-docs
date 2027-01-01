---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 749ba444f906c3827f9c9d3f860c6bb07a8ecf562d8ce94c716e45e376c9d472
title: Roll Back Platform Event Trigger Transactions on Unhandled Exceptions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_roll_back_platform_event_trigger_transactions_on_unhandled_exceptions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_roll_back_platform_event_trigger_transactions_on_unhandled_exceptions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b87d29725bbcb204449d51063aed4c9bf442b805d1b099e1493338c342f274bd
description: This update rolls back the transaction of a platform event Apex trigger when it throws an unhandled exception, so that partially written records are no longer committed.
products:
  - Cross Cloud
release: "264"
---
# Roll Back Platform Event Trigger Transactions on Unhandled Exceptions

This update rolls back the transaction of a platform event Apex trigger when it throws an unhandled exception, so that partially written records are no longer committed.

**Where:** This change will apply to Developer, Professional, Enterprise, and Unlimited editions.

**When:** This change will be enforced with the Spring '27 release.