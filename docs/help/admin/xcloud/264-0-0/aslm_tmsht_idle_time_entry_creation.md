---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fee2113d91af19ba7a6f7a9d36e8b8dc2e1e99520c2785df332d6209144c0b7a
title: Idle Time Entry Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_idle_time_entry_creation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_idle_time_entry_creation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f62eb9a71c434a478403f6d6543715c05701aa644b06e1546dc3174c148d2f54
description: Administrators can configure the automatic time rounding feature to create idle time entries instead of closing gaps between consecutive timesheet entries. When enabled, gaps within the configured threshold generate a new idle time entry rather than extending the previous entry. This capability is useful for tracking breaks or transition time between tasks. The Time Gap Threshold accepts values from 0 to 480 minutes (8 hours), with validation to prevent excessively high values.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Idle Time Entry Creation

Administrators can configure the automatic time rounding feature to create idle time entries instead of closing gaps between consecutive timesheet entries. When enabled, gaps within the configured threshold generate a new idle time entry rather than extending the previous entry. This capability is useful for tracking breaks or transition time between tasks. The Time Gap Threshold accepts values from 0 to 480 minutes (8 hours), with validation to prevent excessively high values.

Some key terms:

- **Threshold**: The threshold is the maximum gap duration (in minutes) that the system automatically processes when a timesheet is submitted. Gaps smaller than or equal to the threshold are either filled with idle time entries or closed by adjusting entry times, depending on your settings. Gaps larger than the threshold remain unprocessed and require manual review. For example, with a 45-minute threshold, a 30-minute gap is automatically processed, but a 60-minute gap is not.
- **Gap**: A gap is the unaccounted time between the end of one timesheet entry and the start of the next timesheet entry on the same shift. For example, if a technician finishes a service appointment at 10:30 AM and starts the next appointment at 11:00 AM, the 30-minute period in between is a gap that may represent travel time, breaks, or idle time.
- **Time Gap Threshold**: Specifies the maximum gap duration (in minutes) that the system automatically processes when timesheets are submitted. The system only processes gaps between consecutive timesheet entries that are equal to or less than this threshold. Gaps larger than the threshold remain unprocessed and require manual review by supervisors. For example, your field service organization sets the threshold to 30 minutes. A technician creates three entries: 8:00 AM–10:00 AM (Work Order A), 10:20 AM–12:00 PM (Work Order B), and 1:30 PM–3:00 PM (Work Order C). The system processes the 20-minute gap between the first two entries because it's below the 30-minute threshold, but flags the 90-minute gap (lunch break) for supervisor review because it exceeds the threshold.

#### See Also

- [Enable Timesheets and Labor Cost Optimization](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_enable_timesheets_and_labor_cost_optimization.htm&language=en_US)