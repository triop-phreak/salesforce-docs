---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28eeb950813df3724cacb49d2f07dcc06b4cffc49798e92e40a78ef05aef7b2f
title: Configure Calendar Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_calendar_events_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_calendar_events_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca17c62086a4209de604719064901b08af88b0f629476fa8abcc1950b32aa94d
description: Create the required calendar event types to enable scheduling and planning in the Life Sciences Customer Engagement app. These predefined types allow users to easily create and manage events directly from the Calendar.
products:
  - Life Sciences
release: "264"
---
# Configure Calendar Events

Create the required calendar event types to enable scheduling and planning in the Life Sciences Customer Engagement app. These predefined types allow users to easily create and manage events directly from the Calendar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121173e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e68 ">To create calendar events:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select **Planner**, and then select **Calendar Events**.
3. Click **New**, and then complete the fields using the information provided in this table.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:11.11111111111111%">
              <col style="width:11.11111111111111%">
              <col style="width:11.11111111111111%">
              <col style="width:11.11111111111111%">
              <col style="width:11.11111111111111%">
              <col style="width:11.11111111111111%">
              <col style="width:11.11111111111111%">
              <col style="width:11.11111111111111%">
              <col style="width:11.11111111111111%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121173e148"><strong>Event Label</strong></th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121173e152"><strong>Developer Name</strong></th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121173e156"><strong>Event Indicator Color (HEX)</strong></th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121173e160"><strong>DML Instance Class</strong></th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121173e164"><strong>Optional</strong></th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121173e169"><strong>Object</strong></th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121173e173"><strong> Override Event Indicator Color</strong></th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121173e177"><strong>Active</strong></th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121173e181"><strong>Modal Title Custom Label Field</strong></th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Event Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e148 ">Time Off Territory</td>

                <td data-label="Developer Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e152 ">TimeOffTerritory</td>

                <td data-label="Event Indicator Color (HEX)" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e156 ">#FF5D2D</td>

                <td data-label="DML Instance Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e160 ">CalendarTerritroyUserDowntimeDML</td>

                <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e164 ">false</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e169 ">TerritoryUserDowntime</td>

                <td data-label="Override Event Indicator Color" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e173 ">ColorTimeOffTerritory</td>

                <td data-label="Active" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e177 ">true</td>

                <td data-label="Modal Title Custom Label Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e181 ">Event_TimeOffTerritory</td>

              </tr>
              <tr class="">
                <td data-label="Event Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e148 ">General Event</td>

                <td data-label="Developer Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e152 ">Event</td>

                <td data-label="Event Indicator Color (HEX)" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e156 ">#01C3B3</td>

                <td data-label="DML Instance Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e160 ">CalendarEventDML</td>

                <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e164 ">false</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e169 ">Event</td>

                <td data-label="Override Event Indicator Color" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e173 ">ColorGeneralEvent</td>

                <td data-label="Active" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e177 ">true</td>

                <td data-label="Modal Title Custom Label Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e181 ">Event_GeneralEvent</td>

              </tr>
              <tr class="">
                <td data-label="Event Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e148 ">Completed</td>

                <td data-label="Developer Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e152 ">Completed</td>

                <td data-label="Event Indicator Color (HEX)" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e156 ">#A0A0A0</td>

                <td data-label="DML Instance Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e160 ">CalendarLogAVisitEventDML</td>

                <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e164 ">false</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e169 ">Visit</td>

                <td data-label="Override Event Indicator Color" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e173 ">ColorCompletedCall</td>

                <td data-label="Active" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e177 ">true</td>

                <td data-label="Modal Title Custom Label Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e181 ">EventCompletedVisit</td>

              </tr>
              <tr class="">
                <td data-label="Event Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e148 ">Planned</td>

                <td data-label="Developer Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e152 ">Planned</td>

                <td data-label="Event Indicator Color (HEX)" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e156 ">#AACBFF</td>

                <td data-label="DML Instance Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e160 ">CalendarLogAVisitEventDML</td>

                <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e164 ">false</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e169 ">Visit</td>

                <td data-label="Override Event Indicator Color" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e173 ">ColorPlannedCall</td>

                <td data-label="Active" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e177 ">true</td>

                <td data-label="Modal Title Custom Label Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e181 ">EventPlannedVisit</td>

              </tr>
              <tr class="">
                <td data-label="Event Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e148 ">Confirmed</td>

                <td data-label="Developer Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e152 ">Confirmed</td>

                <td data-label="Event Indicator Color (HEX)" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e156 ">
                  <p style="margin-bottom:0;">#0B5CAB</p>
                </td>

                <td data-label="DML Instance Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e160 ">CalendarLogAVisitEventDML</td>

                <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e164 ">false</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e169 ">Visit</td>

                <td data-label="Override Event Indicator Color" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e173 ">ColorConfirmedCall</td>

                <td data-label="Active" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e177 ">true</td>

                <td data-label="Modal Title Custom Label Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e181 ">EventConfirmedVisit</td>

              </tr>
              <tr class="">
                <td data-label="Event Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e148 ">Holiday</td>

                <td data-label="Developer Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e152 ">Holiday</td>

                <td data-label="Event Indicator Color (HEX)" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e156 ">#FFBA90</td>

                <td data-label="DML Instance Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e160 ">&nbsp;</td>

                <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e164 ">false</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e169 ">Holiday</td>

                <td data-label="Override Event Indicator Color" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e173 ">ColorHolidayEvent</td>

                <td data-label="Active" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e177 ">true</td>

                <td data-label="Modal Title Custom Label Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e181 ">Event_Holiday</td>

              </tr>
              <tr class="">
                <td data-label="Event Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e148 ">Assessment Task</td>

                <td data-label="Developer Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e152 ">AssessmentTask</td>

                <td data-label="Event Indicator Color (HEX)" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e156 ">#E4A201</td>

                <td data-label="DML Instance Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e160 ">CalendarAssessmentTaskDML</td>

                <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e164 ">true</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e169 ">AssessmentTask</td>

                <td data-label="Override Event Indicator Color" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e173 ">ColorToDo</td>

                <td data-label="Active" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e177 ">true</td>

                <td data-label="Modal Title Custom Label Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e181 ">Event_ToDo</td>

              </tr>
              <tr class="">
                <td data-label="Event Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e148 ">Managed Event </td>

                <td data-label="Developer Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e152 ">ManagedEvent</td>

                <td data-label="Event Indicator Color (HEX)" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e156 ">#4CAF50</td>

                <td data-label="DML Instance Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e160 ">CalendarMngEventDML</td>

                <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e164 ">false</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e169 ">MngEvent</td>

                <td data-label="Override Event Indicator Color" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e173 ">ColorManagedEvent</td>

                <td data-label="Active" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e177 ">true</td>

                <td data-label="Modal Title Custom Label Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d121173e181 ">Event_ManagedEvent</td>

              </tr>
            </tbody>
          </table>
4. Save your changes.