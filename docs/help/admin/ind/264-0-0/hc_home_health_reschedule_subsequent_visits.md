---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f9a1aedd1b029e6055dc3b2d0028f1b397e2e353c9d0781c7d6dfad90e6722a
title: Reschedule Subsequent Recurring Visits with Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_reschedule_subsequent_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_reschedule_subsequent_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05ac664697447a12db79323c99b8d07785806d697601bb6eea259633183448bd
description: As a scheduler, you can reschedule a series of upcoming recurring visits in one go, depending on a patient’s availability and preferences. Home Health’s support for rescheduling a series of subsequent visits helps you increase operational efficiencies and reduce the administrative delays that arise when you manually reschedule each visit one at a time.
products:
  - Health
release: "264"
---
# Reschedule Subsequent Recurring Visits with Home Health

As a scheduler, you can reschedule a series of upcoming recurring visits in one go, depending on a patient’s availability and preferences. Home Health’s support for rescheduling a series of subsequent visits helps you increase operational efficiencies and reduce the administrative delays that arise when you manually reschedule each visit one at a time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d239193e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d239193e63 ">To reschedule recurring visits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d239193e63 ">Manage Home Health</td>

          </tr>
        </tbody>
      </table>

The location of the user interface where you can schedule visits depends on how your Salesforce admin configures your org. If you can’t find the user interface, ask your Salesforce admin for help.

1. In the App Launcher, find and select **Home Health**.
2. Go to the **Accounts** tab and open the patient’s record page.
3. In the All Home Visits section, select the visit, click the Action button, and then select **Reschedule Subsequent Visits**.
    
    Use the calendar view and filters to find specific visits.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note
    
    You can’t reschedule visits that are part of group visits.
    
    If you reschedule a dependent visit, Home Health reschedules all subsequent and dependent visits as well.
4. Select the date and time that the patient wants to reschedule the first subsequent visit.
    - If you know when to reschedule the visit, select **Specific Time** from the Scheduling Preference field and use the Start Time and End Time fields.
    - If you only know the time slots when the patient is open to visits, select **Available Hours** from the Scheduling Preference field.
5. Specify how often the visits should recur.
    1. In the Visit Frequency field, select either **Every Day** or **Days of the Week**.
    2. If you selected Days of the Week, then select the days that you want the visits to recur.
6. Select an appropriate scheduling policy. If you don’t know what scheduling policy to use, ask your Salesforce admin for help.
7. Click **Reschedule**, and then click **Finish**.

Home Health reschedules the subsequent recurring visits for the patient’s care service type. The assignment for the rescheduled visits happens in the background and Home Health notifies you when this is done.

#### See Also

- [_Salesforce Help_: Enable Latest Version of Reschedule Home Healthcare Visit Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_enable_latest_reschedule_flow.htm&type=5&language=en_US)