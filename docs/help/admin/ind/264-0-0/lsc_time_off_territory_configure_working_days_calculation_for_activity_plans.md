---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bcfbf99d0a60c142cf7afdf41229bd048ef5853248cbae8894333a5f5579697
title: Configure Working Days Calculation for Activity Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_time_off_territory_configure_working_days_calculation_for_activity_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_time_off_territory_configure_working_days_calculation_for_activity_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1f5bcadb4655cf13d93652a770c5cd61bac5096ad3ccba8de4a5157ce245e8b
description: Define how working days are calculated for activity plans based on business hours, holidays, and Time Off Territory (TOT) events. These org-level settings define how TOT types are used for the working days calculation and ensure that they are included in the batch job used for recalculating working days.
products:
  - Life Sciences
release: "264"
---
# Configure Working Days Calculation for Activity Plans

Define how working days are calculated for activity plans based on business hours, holidays, and Time Off Territory (TOT) events. These org-level settings define how TOT types are used for the working days calculation and ensure that they are included in the batch job used for recalculating working days.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d213827e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d213827e68 ">To manage time off territory settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d213827e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select **Time Off Territory** and then select **Working Days Settings For Activity Plans**.
3. Configure the batch job settings.
    1. For Hours Per Workday, enter the number of daily working hours used to calculate working days.
    2. For Working Day, enter the TOT types to be considered as working hours. These hours aren’t subtracted during working day calculations. You can enter multiple values separated by semicolons. For example, Training; Civic Activity.
4. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Activity Plan Cycles Per Batch field isn’t currently used and doesn’t affect the working day calculations.

To recalculate working days, run the Calculate Working Days batch job. For instructions, see [Batch Jobs for Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_batch_jobs.htm&language=en_US).