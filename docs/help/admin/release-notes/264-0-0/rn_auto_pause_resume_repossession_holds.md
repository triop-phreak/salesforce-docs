---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a54356a847b25e00af173b573e7ae4feaaa5337921bec4a77d03b5e519993dbe
title: Pause and Resume Vehicle Repossession with Hold Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_auto_pause_resume_repossession_holds.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_auto_pause_resume_repossession_holds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ce7fa59e497e23047d7f16abf8515241c49a5db0c8eff95c336345337fb6779
description: Place holds on active repossessions to pause enforcement actions when circumstances require it, and resume the process when the hold condition is resolved.
products:
  - Cross Cloud
release: "264"
---
# Pause and Resume Vehicle Repossession with Hold Management

Place holds on active repossessions to pause enforcement actions when circumstances require it, and resume the process when the hold condition is resolved.

Manage holds for payment arrangements, legal proceedings, bankruptcy filings, or customer disputes, and resume the repossession process when the hold condition is resolved. Hold records maintain a complete audit trail of reasons, durations, and approvals to support regulatory compliance.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Automotive Cloud and the Collections and Recovery capability.

**Who:** Users need the Automotive Foundation User, Vehicle and Asset Finance Foundation, and Industries Repossession Management permission sets.

**How:** From a repossession record in the Repossession Console app, place a hold to pause enforcement actions. Specify the hold reason, expected duration, and any conditions for release. When the hold condition is resolved, release the hold to resume the repossession workflow.