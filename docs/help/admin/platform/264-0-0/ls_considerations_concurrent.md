---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc2e75c9a925f9906a5038e8e690e0a1ba51723ddff558890f96eec4fe389c79
title: Considerations for Concurrent Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_considerations_concurrent.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_considerations_concurrent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49a52e517c3a412ca1e4943a0c943a338b4832e233bb5017c3f00da128d1b1a2
description: Here are some things to keep in mind when you implement concurrent scheduling.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Considerations for Concurrent Scheduling

Here are some things to keep in mind when you implement concurrent scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- Concurrent time slots are applicable only to service territory members; they aren’t applicable to service territories or work types. As a result, when viewing a service territory or work type record, you don’t see the concurrent time slots in their operating hours. And during appointment scheduling, only the concurrent time slots in the service territory member’s operating hours are available for selection. Any concurrent time slots in the work type’s or service territory’s operating hours aren’t available.
- The minimum number of concurrent appointments is 2; the maximum is 1,000.
- For concurrent scheduling to work smoothly, we recommend that you set Estimated Duration in all work types to Appointment Start Time Interval. For example, if you’ve set your Appointment Start Time Interval scheduling policy rule to 30 minutes, set Estimated Duration in your work types to 30 minutes.
- After a concurrent appointment is scheduled, deleting service resources, modifying work type durations, or modifying the appointment to remove assigned service resources can result in unexpected behavior.
- After a concurrent appointment is scheduled for a time slot, if you change the appointment start time or end time, then Salesforce Scheduler doesn’t show the time slot even if the maximum number of appointments isn’t reached. The changes to start time and end time don’t affect already-scheduled concurrent appointments.