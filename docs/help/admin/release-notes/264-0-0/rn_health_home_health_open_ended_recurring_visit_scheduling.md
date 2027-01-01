---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1395ece48dc13103888f93f728d4329e75a79bcb7a434ba5ff8516ca9d9ae734
title: Automate Open-Ended Recurring Home Healthcare Visit Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_health_home_health_open_ended_recurring_visit_scheduling.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_health_home_health_open_ended_recurring_visit_scheduling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8126a5676f6398fb417fd2fbd37e86a3b0c44b533ccee506b0132cfbbbd2a7f3
description: Schedule open-ended recurring home healthcare visits without a defined end date using the Home Healthcare Visit Scheduling agent. To save your team time, a background batch job automatically schedules the next set of visits as an open-ended care service visit plan nears the end of its current schedule, eliminating repetitive manual entry and ensuring continuous patient care.
products:
  - Cross Cloud
release: "264"
---
# Automate Open-Ended Recurring Home Healthcare Visit Scheduling

Schedule open-ended recurring home healthcare visits without a defined end date using the Home Healthcare Visit Scheduling agent. To save your team time, a background batch job automatically schedules the next set of visits as an open-ended care service visit plan nears the end of its current schedule, eliminating repetitive manual entry and ensuring continuous patient care.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Health Cloud, Home Health, and Agentforce for Health Cloud add-on licenses. Each user needs the Agentforce for Health Cloud add-on license to use the agent.

**Who:** This feature is available to users with the Context Service Runtime, Data Cloud User, Health Cloud Foundation, Manage Home Health, Home Health Assistive Agent, and Prompt Template User permission sets.

**How:** From Setup, go to Home Health Settings, and under Set Up Agentforce for Home Health, turn on Auto Scheduling of Open-ended Recurring Visits. Create a custom notification to alert schedulers if a batch job fails, and configure the Start Recurring Visit Scheduling Batch Job flow.

#### See Also

- [_Salesforce Help:_ Agentforce for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce.htm&language=en_US)
- [_Salesforce Help:_ Set Up Auto Scheduling for Open-Ended Recurring Visits](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_set_up_auto_scheduling_open_ended_recurring_visits.htm&language=en_US)