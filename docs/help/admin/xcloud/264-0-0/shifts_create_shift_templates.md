---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d32dd70ddd62ca7fdb7249fd5c41ca26b0c5718253eb348793d110e9ebdcff73
title: Create Shift Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shifts_create_shift_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_shift_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af49354152434139fdbafdae8ac16ddec654f0e8fdf4019aad30462749f1f683
description: Create shifts more quickly with templates. Insert a template of prepopulated fields instead of manually completing fields in the shift creation pane.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Create Shift Templates

Create shifts more quickly with templates. Insert a template of prepopulated fields instead of manually completing fields in the shift creation pane.

Shift templates serve as building blocks for scheduling and assigning shifts to service resources. After creating shift templates, you can use them to create shifts rapidly. Templates fill in information such as start and end times, the job profile, and status.

Build and curate a library of shift templates, and then use them to create shifts.

1. From the **App Launcher**, select **Shift Templates**.
2. From the Shift Templates page, click **New**.
3. Enter field values.
    
    Each template requires a duration of at least 1 hour. Shift templates must start and end on the quarter hour. For example, 10:00, 10:15, 10:30, and 10:45 are valid times.
4. Specify if the template defines **Non-Standard** shifts.
    
    Non-standard shifts are those shifts that workers consider inconvenient or less desirable.
5. Click **Save**. Or to save and continue creating shift templates, click **Save & New**.

#### See Also

- [Non-Standard Shifts](https://help.salesforce.com/s/articleView?id=xcloud.shifts_nonstandard_shifts.htm&release=264.0.0&type=5 "Non-standard shifts are shifts not sought by workers for various reasons, such as inconvenient hours or increased workload. Identifying and marking shifts as non-standard helps the planner assign shifts in a more equitable and balanced way, which can reduce worker dissatisfaction and attrition.")