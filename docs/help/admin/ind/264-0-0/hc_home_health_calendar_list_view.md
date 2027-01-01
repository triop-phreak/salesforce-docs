---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 572747babacefac5dd96474f59d3e48b1b7b9e5b9337c6435b42dfb8ac46d35d
title: Review Home Visits with Calendar and List Views
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_calendar_list_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_calendar_list_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7e3e722adf9a9155cc0873802aabc32ec14aa6a093bab720cf0b76845ec1e3d
description: As a scheduler, use the Home Health Visits Lightning component to switch easily between the default calendar view and the list view. Navigate schedules efficiently and review immediate and long-term care visits easily. In the calendar view, you can quickly identify visits of different status based on color coding and instantly toggle between the day, week, 15 day, month, and year layouts. You can also manage critical updates directly from the calendar interface, such as verifying visits, filtering them, and dragging them to reschedule in supported calendar views.
products:
  - Health
release: "264"
---
# Review Home Visits with Calendar and List Views

As a scheduler, use the Home Health Visits Lightning component to switch easily between the default calendar view and the list view. Navigate schedules efficiently and review immediate and long-term care visits easily. In the calendar view, you can quickly identify visits of different status based on color coding and instantly toggle between the day, week, 15 day, month, and year layouts. You can also manage critical updates directly from the calendar interface, such as verifying visits, filtering them, and dragging them to reschedule in supported calendar views.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d133947e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133947e60 ">To review visits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133947e60 ">Manage Home Health</td>

          </tr>
        </tbody>
      </table>

The location of the user interface where you can view and manage visits depends on how your Salesforce admin configures your org. If you can’t find the user interface, ask your Salesforce admin for help.

1. In the App Launcher, find and select **Home Health**.
2. Go to the **Accounts** tab and open the patient’s record page.
3. In the **Home Visits** tab, review visits in the default calendar view. Use ![Calendar icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/home_health_calendar_view.png) and ![List icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/home_health_list_view.png) to toggle between the calendar and list views.
4. In the calendar view, do the following, as needed:
    - Switch between the **Day**, **Week**, **15 Days**, **Month**, and **Year** layouts to review home visits.
    - Use the color-coded visual cues to identify the status of each visit.
5. To reschedule a visit by dragging it in the calendar:
    
    - In the **Day** view, drag the visit to another time.
    - In the **Week** view, drag the visit to another date and time.
    - In the **15 Days** or **Month** view, drag the visit to another date. The visit retains its original start time.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note You can’t reschedule broadcast, canceled, or group visits by dragging them in the calendar. For other ways to reschedule eligible visits, see [Reschedule Visits with Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_reschedule_visits.htm&release=264.0.0&type=5 "If a patient is unavailable for a visit, you can reschedule that visit from their patient record page.").
6. To perform an available action, such as cancelling or verifying a visit, open the visit’s action menu:
    
    - In the calendar view, select the visit, and then select the required action.
    - In the list view, click ![dropdown arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/lex_icon_action_list_item_dropdown.png) for the visit, and then select the required action.
    
    You may also see custom actions configured by your Salesforce admin.
7. Filter visits using default fields.
    1. Click the ![Filter icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/filter_arc.png) icon.
    2. In the Filter window, specify values for the default filters, and click **Apply**.
        
        Visits that match the filter criteria appear on the list and calendar view.
8. Filter visits using additional fields.
    1. To add more filters, click the ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/gear_icon.png) icon.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
        
        Note You see the gear icon only when your Salesforce admin configures additional fields. To add and filter by these additional fields, reach out to your admin.
    2. In the Select Filters window, move the required fields from **Available Filters** to **Selected Filters**, and then click **Apply**.
        
        The additional filters then appear on the Filter window. To change or remove your filters, click the gear icon again, move the field back to **Available Filters**, and click **Apply**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
        
        Note The fields in the Select Filters window depend on how your Salesforce admin configured the Home Health Visits component.
    3. In the Filter window, specify values for the additional filters and click **Apply**.
        
        Visits that match the filter criteria appear on the list and calendar view. To clear your filter values, click **Clear**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
        
        Note Filters support only picklist, lookup, and date fields. You can’t filter by text or number fields.