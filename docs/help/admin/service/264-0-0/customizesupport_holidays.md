---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 745eda1e14434d2bc5609f2d25b83b2364e4d0807e27a1a056834c7bef02d7c8
title: Set Up Support Holidays
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/customizesupport_holidays.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.customizesupport_holidays.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c90412f7b0128bdc6120ddd302c3ebd2c6e409d0eedf1c09aed8f50c37a2e2e
description: Holidays let you specify the dates and times your customer support team is unavailable. After you create a holiday, you can associate it with business hours to suspend business hours and escalation rules during holiday dates and times.
products:
  - Service Cloud
release: "264"
---
# Set Up Support Holidays

Holidays let you specify the dates and times your customer support team is unavailable. After you create a holiday, you can associate it with business hours to suspend business hours and escalation rules during holiday dates and times.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64658e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64658e60 ">To set holidays:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64658e60 ">Manage Business Hours Holidays</td>

          </tr>
        </tbody>
      </table>

For example, you could create a holiday called New Year’s Day that begins at 8 p.m. on December 31 and ends at 9 a.m. on January 2. Escalation rules and entitlement milestones wouldn’t apply during the holiday.

1. From Setup, enter Holidays in the Quick Find box, then select **Holidays**.
2. Click **New**, or click **Clone** next to the name of an elapsed holiday.
    
    You can only clone elapsed holidays.
3. Type a name for the holiday.
4. Type a date for the holiday.
    
    If you want the holiday to span more than one day:
    
    1. Select the Recurring Holiday checkbox.
    2. Enter the first day of the holiday in the Start Date field.
    3. Deselect the No End Date checkbox in the End Date field.
    4. Enter the last day of the holiday in the End Date field.
5. Optionally, you can:
    
    - Specify the exact times at which the holiday takes place by deselecting the All Day checkbox next to the Time field and entering the exact times.
    - Select the Recurring Holiday checkbox to schedule the holiday to recur during specific dates and times:
        - In the Frequency field, select the frequency at which the holiday recurs. When you click the Daily, Weekly, or Monthly fields, more options display that allow you to refine frequency criteria.
        - In the Start Date and End Date fields, specify the dates during which you wish the holiday to recur.
            
            The following error message displays if you select a start date and end date that does not correspond with the frequency you selected: The recurring holiday has no occurrence.
6. Click **Save**.
7. Click **Add/Remove** on the Business Hours related list.
8. Use the **Add** and **Remove** to choose the business hours you want to associate with the holiday. You can associate the holiday with multiple business hours.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note All users, even those without the “View Setup and Configuration” user permission, can view holidays via the API.

- **[Guidelines for Creating Support Holidays](https://help.salesforce.com/s/articleView?id=service.customizesupport_holidays_guidelines.htm&release=264.0.0&type=5)**  
    Holidays let you specify the dates and times your customer support team is unavailable. There are a few guidelines to keep in mind as you set up and work with holidays.

#### See Also

- [Set Business Hours](https://help.salesforce.com/s/articleView?id=service.customize_supporthours.htm&release=264.0.0&type=5 "Specify the hours when your support team is available to serve customers. This helps make your department’s processes, such as escalations and milestones, more accurate.")