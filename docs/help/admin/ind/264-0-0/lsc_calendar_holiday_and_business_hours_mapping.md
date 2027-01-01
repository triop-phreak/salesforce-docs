---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b2399d6cedac1e7b04408f77dff3f6288a539a2b2ecb4cae0db1d6e4b2cd904
title: Map Business Hours to Holidays
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_calendar_holiday_and_business_hours_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_calendar_holiday_and_business_hours_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0da844013cbcd0331d30af7f1885fbe43eec3dc536cf6a4accf827abe7fe920a
description: Map holidays to your business hours to prevent users from scheduling visits, time off territory events, or managed events during holidays.
products:
  - Life Sciences
release: "264"
---
# Map Business Hours to Holidays

Map holidays to your business hours to prevent users from scheduling visits, time off territory events, or managed events during holidays.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118106e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118106e68 ">To map business hours to holidays:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118106e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you map business hours to holidays, complete these tasks.

- [Create a Holiday](https://help.salesforce.com/s/articleView?id=service.customizesupport_holidays.htm&type=5&language=en_US)
- [Create Business Hours](https://help.salesforce.com/s/articleView?id=service.customize_supporthours.htm&type=5&language=en_US)

1. From the App Launcher, find and select **Admin Console**.
2. Select **Planner**, and then select **Business Hours and Holiday Mapping**.
3. Click **New** and then complete the required fields.
    1. Give a name for the mapping.
    2. Select a business hour.
    3. Select a holiday.
4. Save your changes.

To enforce holiday validation rules for visits, time off territory events, and managed events, ensure that the following trigger handlers are enabled:

- VisitHolidayValidationHandler
- TUDHolidayValidationHandler
- MngEventDateTimeValidationHandler