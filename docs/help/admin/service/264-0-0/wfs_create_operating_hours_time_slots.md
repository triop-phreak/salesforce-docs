---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9eb1551c61f2ce2f1199a1af0af15802b4f44295de6c2910b0c505cdc3076546
title: Create Operating Hours and Time Slots
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_create_operating_hours_time_slots.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_create_operating_hours_time_slots.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: def6f6240f9ae9975bbc0f326204ec7750827177ee76723765024de383783b1b
description: Define when your team is available to work and the time slots customers can schedule.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Create Operating Hours and Time Slots

Define when your team is available to work and the time slots customers can schedule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18806e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18806e64 ">To create operating hours and time slots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18806e64 ">Workforce Scheduling Admin</td>

          </tr>
        </tbody>
      </table>

Operating Hours hold a set of time slots, and each slot names a day, a start time, and an end time. Taken together, operating hours define when work can be scheduled for your resources.

1. From Salesforce Go, search for and select **Workforce Scheduling Data & Permissions**.
2. Click **Create Operating Hours and Slots** and then **New Operating Hours**.
3. Enter the details that identify the operating hours and its slots.
    
    - Name: the name of the operating hours.
    - Description: what this operating hour covers.
    - Time Zone: the time zone of the operating hours.
4. For the day to which you want to add operating hours, click **Add Hours**.
    
    - Click ![Add Hours](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_add_hours_icon.png) to add additional hours to a specific day.
    - Select the Start Time and End Time.
    - Specify the Scope as either **Field** or **On-site**.
    - If you select the Scope as Field, then also select the Time Slot Type as **Normal** or **Extended**. Select **Extended** to represent overtime shifts.
    - Add Hours to additional days and then click **Copy to All** to copy the operating hours to other days too.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)
    
    Note Ensure that the time slots of the on-site and field time slots don't overlap.
5. Save your operating hours.
    
    You can now assign the operating hours and its time slots to a service territory.