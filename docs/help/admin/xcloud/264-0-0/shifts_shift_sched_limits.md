---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b85a45ddb771ee45ca491315a2ce611d6056cafc7909ac348ff3b6dfce2583f0
title: Mitigate Risks and Plan Around System Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shifts_shift_sched_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shifts_shift_sched_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 207445e7c96807bbc9d8c08b4452ad21a9b3b13a8eb524720e0389ccf6dd625c
description: Review considerations and platform limits before setting up shift scheduling.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Mitigate Risks and Plan Around System Limits

Review considerations and platform limits before setting up shift scheduling.

## Routing and Access Considerations

- **Work Routing:** Set up job profiles to map to Omni-Channel queues for support routing, or align job profiles directly with Work Types and skill requirements for field operations.
- **Viewing Assignments:** Workers view assigned schedules from the Shifts related list on their service resource record, through Home in Frontline Workforce Management, or in the mobile app.

## General Limits

 
| Limit | Details |
| --- | --- |
| Maximum number of service resources per user | 1 per service resource type |
| Maximum number of service resource preferences | 1 per service resource |
| Maximum number of core object records | Platform behavior; 2,000 records can be viewed without searching |
| Maximum number of service resources per service territory | Up to 2,000 service resources per service territory displayed in the Schedule Manager UI. Additional service resources can exist in the system, but filtering or searching is required to view resources beyond 2,000. |

## Scheduling Limits

 
| Limit | Details |
| --- | --- |
| Maximum number of shifts that can be batch assigned (using Assign) | 200 shifts at once |
| Maximum number of shifts on which Mass Shift Update can assign and update status | The number of shifts within a 90-day timespan. We recommend that you select fewer than 50,000 shifts. |
| Maximum number of scheduling rules and constraints | 50 scheduling rules and 50 scheduling constraints |
| Maximum historical data in adherence metrics (Frontline Workforce Management only) | Up to the past 365 days |