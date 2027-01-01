---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4483a5049e48d01ef2daa9dc775d2ed4bb8db0f3baa8a6b5b0c8e703e9a2ceab
title: Prerequisites to Enable Capacity-Based Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_prereqs_capacity_based_scheduling.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_prereqs_capacity_based_scheduling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73b96ae021d2d872172c4c7272b3557cf718913665e2ac7e1ebf5ca43919f29d
description: Before you use capacity-based scheduling, perform these prerequisites.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Prerequisites to Enable Capacity-Based Scheduling

Before you use capacity-based scheduling, perform these prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- Verify that none of the Shift Work Topic records have the All Topics Supported field enabled. You can use the scripts in [Update Your Shift Work Topics for Capacity-Based Scheduling](https://help.salesforce.com/s/articleView?id=platform.ls_update_shift_work_topics_for_capacity_based_scheduling.htm&release=264.0.0&type=5 "Prepare your org for capacity-based scheduling by updating the shift work topics.") to update your records.
- Use shifts to use capacity-based scheduling. See [Manage Shifts in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_manage_shifts.htm&release=264.0.0&type=5 "Shifts enable service resources to set up and update their frequently changing work hours. Service resources can set up shifts for different work hours for the same service territory, set up shifts beyond their service territory’s operating hours, and even set up shifts for more than one service territory.").
- Enable Multiple Topics for Shifts.

- **[Update Your Shift Work Topics for Capacity-Based Scheduling](https://help.salesforce.com/s/articleView?id=platform.ls_update_shift_work_topics_for_capacity_based_scheduling.htm&release=264.0.0&type=5)**  
    Prepare your org for capacity-based scheduling by updating the shift work topics.

#### See Also

- [Multiple Topics for Shifts](https://help.salesforce.com/s/articleView?id=platform.ls_multiple_topics_for_shifts.htm&type=5&language=en_US)