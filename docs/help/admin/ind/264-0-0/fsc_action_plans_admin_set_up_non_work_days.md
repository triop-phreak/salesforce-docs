---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a98b27fd8dac02caa55f83f39a815460622e1a76551c11e1a8843255a86567d4
title: Set Up Nonwork Days for Action Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_action_plans_admin_set_up_non_work_days.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_admin_set_up_non_work_days.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a768b2ee75067c543115a1f6ed78fff366209d54083fd43b5b5da99599497c3
description: To use the option to skip nonwork days when setting task completion dates, add details to the default business hours record and for company-wide holidays.
products:
  - Manufacturing
release: "264"
---
# Set Up Nonwork Days for Action Plans

To use the option to skip nonwork days when setting task completion dates, add details to the default business hours record and for company-wide holidays.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Government Cloud with Lightning Scheduler, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=action_plans_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

1. Set up working days.
    1. From Setup, enter Business Hours in the Quick Find box, then select **Business Hours**.
    2. Next to the default record, click **Edit**.
    3. Set your time zone.
    4. Set your business hours for each working day. To indicate a nonworking day, leave the day’s start and end time fields blank.
        
        Action Plans considers any day with any amount of working time to be one complete working day for the skip nonwork days calculation.
    5. Save your changes.
2. Set up company-wide holidays.
    1. From Setup, enter Holidays in the Quick Find box, then select **Holidays**.
    2. Click **New**.
    3. Add the holiday details.
        
        Do not select Recurring Holiday. Action Plans does not consider recurring holidays when determining the nonwork days to skip when calculating task completion dates.
    4. Save your changes.
    5. Repeat for each holiday you want to add.

#### See Also

- [_Salesforce Help:_ Set Business Hours](https://help.salesforce.com/s/articleView?id=service.customize_supporthours.htm&type=5&language=en_US)