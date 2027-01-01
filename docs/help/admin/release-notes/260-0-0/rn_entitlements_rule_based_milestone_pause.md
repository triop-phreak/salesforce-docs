---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15e6590f0e910f0d1f8a70c05092c4b941ffb91861ac7c7d3fa8acad944af4e1
title: Improve SLA Reporting by Using Rule-based Milestone Pause
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_entitlements_rule_based_milestone_pause.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_entitlements_rule_based_milestone_pause.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb8c85f73763c5590a3afa3ce667b7f2be4afc2e73c3dc70b90f61cef21d6aa5
description: Free up your service reps from the manual overhead of stopping a record when the next step is outside their purview. Admins can set rules to automatically pause milestones when the defined conditions are met. For example, a milestone can be paused automatically if the case status is “Waiting for Customer.” The milestone timer stops during the pause duration and resumes when the pause conditions change. The target date is reevaluated when the milestone unpauses. This helps with more accurate SLA reporting and clearly highlights delays.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Improve SLA Reporting by Using Rule-based Milestone Pause

Free up your service reps from the manual overhead of stopping a record when the next step is outside their purview. Admins can set rules to automatically pause milestones when the defined conditions are met. For example, a milestone can be paused automatically if the case status is “Waiting for Customer.” The milestone timer stops during the pause duration and resumes when the pause conditions change. The target date is reevaluated when the milestone unpauses. This helps with more accurate SLA reporting and clearly highlights delays.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Performance, Unlimited, and Developer editions with the Service Cloud.

**How:** From the SLA Policies page, select the SLA policy for which you want to create a milestone. On the Milestones tab, click New Milestone. In the New Milestone window, go to the Pause tab and define your milestone pause criteria. Save your milestone and activate the SLA Policy.

#### See Also

- [_Knowledge Article:_ Automatically Pause Record Milestones Based on Predefined Rules](https://help.salesforce.com/s/articleView?id=service.sla_rule_based_milestone_pause.htm&language=en_US)