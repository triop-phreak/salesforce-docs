---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 352990fac2c1b70ac6f768212c201a2b994efa394dc50bb096db6d9a9ff9f9ba
title: Non-Standard Shifts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shifts_nonstandard_shifts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shifts_nonstandard_shifts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 702a023cf2226e179b13378b0d3aff91b102dd7aa327d9ae2747ce6164993fb0
description: Non-standard shifts are shifts not sought by workers for various reasons, such as inconvenient hours or increased workload. Identifying and marking shifts as non-standard helps the planner assign shifts in a more equitable and balanced way, which can reduce worker dissatisfaction and attrition.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Non-Standard Shifts

Non-standard shifts are shifts not sought by workers for various reasons, such as inconvenient hours or increased workload. Identifying and marking shifts as non-standard helps the planner assign shifts in a more equitable and balanced way, which can reduce worker dissatisfaction and attrition.

## Mark Shifts as Non-Standard

Planners can mark shifts and shift templates as non-standard.

- To mark a shift as non-standard, select the **Non-Standard** checkbox when creating or editing a shift.
- To mark a shift template as non-standard, select the **Non-Standard** checkbox when creating or editing a shift template.

## Identify Non-Standard Shifts

All shifts marked as non-standard are flagged in the various views. For example, in the schedule view, non-standard shifts are flagged with a red pin icon.

In the table view, non-standard shifts are flagged under the **Non-Standard** column, which can be grouped and brought to the top of the view.

## Limit Non-Standard Shifts

Planners can restrict how many non-standard shifts are assigned to each worker.

- Specify the maximum number of non-standard shifts in a scheduling constraint on each service resource or service territory.
- Create a scheduling rule of the Limit Non-Standard Shifts type.

When assigning a worker, the scheduling logic looks for workers who haven't reached their limit for non-standard shifts.

#### See Also

- [Create Shift Templates](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_shift_templates.htm&release=264.0.0&type=5 "Create shifts more quickly with templates. Insert a template of prepopulated fields instead of manually completing fields in the shift creation pane.")