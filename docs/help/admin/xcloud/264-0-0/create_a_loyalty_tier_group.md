---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd020c9a9e40d157303f78c0d87f4eba7ec292e585f8bc9bf6c59e53b395b7c5
title: Create a Loyalty Tier Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/create_a_loyalty_tier_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.create_a_loyalty_tier_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a325a5a3f13b28fa9600687f4a0842d2d053952f4cc2d51516ac1b0f20f65b16
description: Create a loyalty tier group for the hierarchical grouping of the tiers in your loyalty program.
products:
  - Loyalty Management
release: "264"
---
# Create a Loyalty Tier Group

Create a loyalty tier group for the hierarchical grouping of the tiers in your loyalty program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

1. In the Loyalty Programs tab, open your program name.
2. On the Setup tab, under Loyalty Tier Groups, click **New**.
3. Enter a name and description for the tier group.
    
    Use only alphanumeric characters in the tier group name.
4. Select **Active**.
5. Select a tier model:
    
    |  |  |
    | --- | --- |
    | Fixed | The qualifying period starts and ends on preset dates that are the same for all members. |
    | Anniversary | The qualifying period starts on the day each member enrolls and ends on the member’s enrollment anniversary. |
6. Enter a Period Quantity and a Period Duration Type for the tier period.
7. For Extend Expiration, select an option:
    
    |  |  |
    | --- | --- |
    | No Extension | Doesn't extend the expiration date. |
    | Till End of Month | Extends the tier’s expiration date to the last day of the month that it falls in. |
    | Qualifying Points Reset Date | Extends the tier’s expiration date to the first qualifying points reset date on or after the original expiration date. For example, a member’s Gold tier is set to expire on February 10, 2021. Qualifying points reset every year on December 31, starting December 31, 2020. With this option, the tier expires on December 31, 2021. |
    | Member Enrollment Anniversary | Extends the tier’s expiration date to the first member enrollment anniversary on or after the original expiration date. For example, a member enrolled on June 12, 2020 is in the Gold tier, which is set to expire on July 16, 2021. With this option, the tier expires on June 12, 2022. |
8. If you want to mark this tier group as the primary tier group, select **Primary**.
    
    If a program has multiple tier groups, members see their tier from the primary tier group.
9. If you don’t want to show this tier group to members, select **Hidden To Members**.
10. Enter the date, frequency, and period after which members’ qualifying point balance is automatically reset to zero. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d37394e212-option" id="d37394e216">Fixed Model</th>

            <td style="vertical-align:top;" headers="d37394e212-desc d37394e216">
              <p>Members’ qualifying points are reset on a specific date after a period that you
                specify.</p>
              <p>In the Qualifying Points Reset Date field, specify the date on which the qualifying
                point balance is reset for members. In the Qualifying Points Reset Frequency and
                Qualifying Points Reset Period fields, set how often points reset. For example, if
                the reset date is December 31, 2023, the reset frequency is 2, and the reset period
                is Years, then members’ points are reset on December 31, 2023 and then on December
                31, 2025.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d37394e212-option" id="d37394e231">Anniversary Model</th>

            <td style="vertical-align:top;" headers="d37394e212-desc d37394e231">
              <p>Members’ qualifying points are reset on the member’s enrollment anniversary, after
                a period that you specify.</p>
              <p>In the Qualifying Points Reset Frequency field and the Qualifying Points Reset
                Period, set how often points reset. For example, if a member enrolled on April 2,
                2021, the reset frequency is 2, and the reset period is Years, then members’ points
                are reset on April 2, 2023 and then on April 2, 2025.</p>
            </td>

          </tr>
        </tbody></table>
11. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note If you add a tier group after members are assigned a tier, manually create the associated Loyalty Member Tier records.