---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f801b591f2fea4e3db98ce71bf4ff68d10d4ddef4ce9663e1bd8604bd573fda7
title: Create Holidays in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_create_holiday.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_create_holiday.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b8a272b73ce7cefc422c2213a51186ee4d826019175b5fea4c68a5f7e112ecf
description: Create holidays for a day or for specific hours of a day. For example, create a holiday called Independence day for July 4 or a holiday called Christmas Eve between 2 PM and 11 PM for December 25.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Create Holidays in Salesforce Scheduler

Create holidays for a day or for specific hours of a day. For example, create a holiday called Independence day for July 4 or a holiday called Christmas Eve between 2 PM and 11 PM for December 25.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42176e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42176e66 ">To create holidays:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42176e66 ">Manage Business Hours Holidays</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Holidays, and then select **Holidays**.
2. Click **New**.
3. If you want to clone an elapsed holiday, click **Clone** next to the name of the elapsed holiday.
4. Type the holiday name, description, and date.
5. Perform an action:
    
    - If the holiday is for the whole day, select **All Day**.
    - If the holiday is for specific hours, deselect **All Day**, and then enter the start and end time for the holiday.
6. Deselect **Recurring Holiday**.
    
    Salesforce Scheduler doesn’t support recurring holidays.
7. Save your changes.