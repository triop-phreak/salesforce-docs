---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76058d12f9fdee0a7a50a7e596a7718891c4a099a987e4196323dbe858660079
title: Set Up Holidays for Service Territories in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_scheduler_holidays.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_scheduler_holidays.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e087edb96a870a8b9c3e5a729a57db0b6ece7b2ff2c8590c1e56d13255779dd
description: Create holidays to represent days during which a service territory is non-operational. For example, all dealer showrooms and service centers in United States are closed on July 4. Territory managers can link this holiday to all applicable service territories so that they can avoid bookings for test drives and vehicle services on this day. You can create both planned and unplanned holidays.
products:
  - Automotive
release: "264"
---
# Set Up Holidays for Service Territories in Automotive Cloud

Create holidays to represent days during which a service territory is non-operational. For example, all dealer showrooms and service centers in United States are closed on July 4. Territory managers can link this holiday to all applicable service territories so that they can avoid bookings for test drives and vehicle services on this day. You can create both planned and unplanned holidays.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101277e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101277e63 ">To create holidays:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101277e63 ">Manage Business Hours Holidays</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Holidays, and then select **Holidays**.
2. Click **New**.
3. Enter a name for the holiday such as Fourth of July.
4. Enter a description.
5. Select a date.
6. If the holiday is applicable for the whole day, select **All Day**.
7. If a holiday is time-based, deselect **All Day**, and then enter the start and end time for the holiday.
8. Deselect **Recurring Holiday** because Salesforce Scheduler doesn’t support recurring holidays.
9. Click **Save**.
10. On the Holidays page, you can also click **Clone** next to the name of an elapsed holiday and duplicate an expired holiday.

Territory managers can associate holidays with operating hours for a service territory. To learn more about how holidays are considered by the scheduling flow, see [Considerations for Holidays](https://help.salesforce.com/s/articleView?id=platform.ls_considerations_holidays.htm&type=5&language=en_US).