---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52ae802ff1a516a76bee2180b5079dabdb72eef46d759ba77202807a6dd54512
title: Configure Calendar Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_calendar_parameters_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_calendar_parameters_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d49adbeb0f8215eb2cddd5008358df90eb2ca6ae0e01b02b6908874e1e6cc7d4
description: Customize the calendar experience by configuring the parameters for the calendar display, account search, business hours, routines, and event indicators. You can apply these settings across your organization or to specific user profiles.
products:
  - Life Sciences
release: "264"
---
# Configure Calendar Parameters

Customize the calendar experience by configuring the parameters for the calendar display, account search, business hours, routines, and event indicators. You can apply these settings across your organization or to specific user profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115709e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115709e68 ">To set up the Calendar feature:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115709e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select **Planner**, and then select **Planner Settings**.
3. For Apply Settings To, select whether you want to apply the settings to all the profiles in your org or to a specific profile.
    1. To apply the settings to all the profiles in your org, select **Org Default**.
    2. To apply the settings to a specific profile in your org, select **Profile**.
4. Customize your calendar by configuring these general settings as needed. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d115709e143-option" id="d115709e147">First Day of Work Week</th>

            <td style="vertical-align:top;" headers="d115709e143-desc d115709e147">Select the first day of the calendar work week. If left empty, this defaults to
              Monday.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d115709e143-option" id="d115709e156">Day View Fieldset for Visit</th>

            <td style="vertical-align:top;" headers="d115709e143-desc d115709e156">Enter the API name of a field set from the Visit or Provider Visit object. The first
              two fields from the fieldset appear on the visit tiles in the Day view.<p>Note: We recommend
                that you configure only text fields on the Visit tiles for the Day view. To show non-text
                type field values, create a formula field with the Text return type.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d115709e143-option" id="d115709e167">Search Accounts By Field</th>

            <td style="vertical-align:top;" headers="d115709e143-desc d115709e167">Enter an Account field name to search and sort accounts. <p>Note: On the Life Sciences
                Cloud Mobile app, this field is used sorting only. </p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d115709e143-option" id="d115709e178">Account Type Icon</th>

            <td style="vertical-align:top;" headers="d115709e143-desc d115709e178">Specify the icon type for Visit tiles. Enter HCP, HCO, or Record Type to display the
              corresponding icons. Leave the field blank to omit icons.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d115709e143-option" id="d115709e187">Assessment Task Display Name</th>

            <td style="vertical-align:top;" headers="d115709e143-desc d115709e187">Enter the API name of a Text or Formula field from the Assessment Task object to use
              as the display name.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d115709e143-option" id="d115709e197">Colleague Visit Field</th>

            <td style="vertical-align:top;" headers="d115709e143-desc d115709e197">Enter the name of a formula field from the Visit object to show colleague's
              visits.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d115709e143-option" id="d115709e206">Show colleague's visits in calendar grid </th>

            <td style="vertical-align:top;" headers="d115709e143-desc d115709e206">Select to highlight shared visits in the calendar background when a user drags an
              account onto the calendar grid.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d115709e143-option" id="d115709e215">Hide customer address</th>

            <td style="vertical-align:top;" headers="d115709e143-desc d115709e215">Select to hide addresses in the account list. Hidden addresses can still be
              searched.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d115709e143-option" id="d115709e224">Show the last visit date for an account </th>

            <td style="vertical-align:top;" headers="d115709e143-desc d115709e224">Select to show the last visit date when a user expands an account.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d115709e143-option" id="d115709e233">Show visits to attendees </th>

            <td style="vertical-align:top;" headers="d115709e143-desc d115709e233">Select to show visits across all attendee territories.<p>Note: On the Life Sciences
                Cloud Mobile app, visits are filtered by primary account territory sharing. If the primary
                account isn't shared with the territory, the visit is hidden from the calendar.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d115709e143-option" id="d115709e244">Enable Time Off Territory Adjustment </th>

            <td style="vertical-align:top;" headers="d115709e143-desc d115709e244">Select to allow resizing time off territory events on the Life Sciences Cloud Mobile
              app.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d115709e143-option" id="d115709e254">Enable Advanced Account Search</th>

            <td style="vertical-align:top;" headers="d115709e143-desc d115709e254">Select to enable advanced account search in Calendar.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d115709e143-option" id="d115709e263">Enable preview for denormalized visits</th>

            <td style="vertical-align:top;" headers="d115709e143-desc d115709e263">Select to preserve original visit data (denormalized data) in the visit preview for
              signed or completed visits.<p>Note: If changes are made to an address, primary account,
                attendee, product detail, item, sample, or DTP after a visit is signed or submitted, the
                visit preview continues to show the original details.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d115709e143-option" id="d115709e274">Work Day Start Time</th>

            <td style="vertical-align:top;" headers="d115709e143-desc d115709e274">Set the default start time for the calendar grid. Enter the time in hh:mm
              format.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d115709e143-option" id="d115709e283">Hourly Slots Viewable on Calendar</th>

            <td style="vertical-align:top;" headers="d115709e143-desc d115709e283">Enter a value between 3 and 16 to set the default zoom level and enable calendar zoom.
              Leave the field blank to disable zoom.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d115709e143-option" id="d115709e292">Time Format</th>

            <td style="vertical-align:top;" headers="d115709e143-desc d115709e292">Set the time display format for the calendar. Enter h:mm for 12-hour standard time or
              HH:mm for 24-hour time.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d115709e143-option" id="d115709e301">Share calendar events with mirror territory users</th>

            <td style="vertical-align:top;" headers="d115709e143-desc d115709e301">Select to enable shared calendar functionality, allowing users to view visits from
              their mirror (shared) territory on the calendar. <p>Note: This requires mirror territory
                configuration. For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_configure_mirror_territory.htm&amp;language=en_US" target="_blank">Configure Mirror Territory</a>.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d115709e143-option" id="d115709e317">Allow users to create an event by clicking on the calendar grid</th>

            <td style="vertical-align:top;" headers="d115709e143-desc d115709e317">Select to allow users to create events by clicking an empty time slot.</td>

          </tr>
        </tbody></table>
5. Configure the general event settings.
    
    - To allow users to add employees to general events, select **Is Feature Enabled**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Make sure that you add the Attendees field to the Event page layout.
6. Manage user routines by enabling these settings as needed.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d115709e353-option" id="d115709e357">Enable Routine</th><td style="vertical-align:top;" headers="d115709e353-desc d115709e357">Select to enable the routine feature so users can save and apply predefined sets of visits for recurring schedules.</td></tr><tr class=""><th style="vertical-align:top;" headers="d115709e353-option" id="d115709e366">Allow users to share routines</th><td style="vertical-align:top;" headers="d115709e353-desc d115709e366">Select to let users share routines from the Account tab.</td></tr><tr class=""><th style="vertical-align:top;" headers="d115709e353-option" id="d115709e375">Allow users to create a routine that spans across multiple days</th><td style="vertical-align:top;" headers="d115709e353-desc d115709e375">Select to allow users to create multi-day routines. This feature is available in Day, Work Week, and Week views.</td></tr><tr class=""><th style="vertical-align:top;" headers="d115709e353-option" id="d115709e384">Don’t rollback changes when there’s an error saving a routine</th><td style="vertical-align:top;" headers="d115709e353-desc d115709e384">Control how schedule conflicts are handled when a routine is applied. When selected, valid visits are created while conflicting visits are skipped. When deselected, no visits are created if any schedule conflict occurs.</td></tr></tbody></table>
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Sharing is restricted to subordinate territories of a user's assigned territory. If a user is assigned to both a parent and a subordinate territory, the subordinate territory isn't available for sharing.
7. In the Business Hours Settings section, assign business hours for each activity type.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d115709e404-option" id="d115709e408">Global Business Hours</th><td style="vertical-align:top;" headers="d115709e404-desc d115709e408">Set the organization's standard working hours for all calendar activities. Also used to calculate working days for activity plans.</td></tr><tr class=""><th style="vertical-align:top;" headers="d115709e404-option" id="d115709e417">Business Hours for Visits</th><td style="vertical-align:top;" headers="d115709e404-desc d115709e417">Set the working hours for scheduling visits. If left blank, this defaults to the Global Business Hours.</td></tr><tr class=""><th style="vertical-align:top;" headers="d115709e404-option" id="d115709e426">Business Hours for General Events</th><td style="vertical-align:top;" headers="d115709e404-desc d115709e426">Set the working hours for creating general events. If left blank, this defaults to the Global Business Hours.</td></tr><tr class=""><th style="vertical-align:top;" headers="d115709e404-option" id="d115709e435">Managed Event Business Hours for Planner</th><td style="vertical-align:top;" headers="d115709e404-desc d115709e435">Set the working hours for creating field events. If left blank, this defaults to the Global Business Hours.</td></tr></tbody></table>
    
    Before assigning the business hours, [define your organization's business hours](https://help.salesforce.com/s/articleView?id=service.customize_supporthours.htm&language=en_US) in Salesforce setup.
8. If needed, you can customize the default colors of event types. In the Event Indicators section, entering a Hex color code for each event type.
    - Planned Visit
    - Confirmed Visit
    - Completed Visit
    - Time Off Territory
    - General Event
    - Holiday
    - Assessment Task
9. In the Account Record Types section, move the account record types you want to display in the calendar account list to the Selected Values list. If you don’t select any record types, the values in Account Record Type APIs are displayed. For details, see [Customize How Accounts Are Displayed in Lists and Filters](https://help.salesforce.com/s/articleView?id=ind.lsc_lists_filters_account_search_preferences.htm&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The record type filters shown in the calendar include the values selected in Account Record Types, Account Record Type APIs, and the default values, which are All, HCO, and HCP. HCP includes accounts where the **IsPersonAccount** field on the account object equals **True**. HCO includes accounts where the **IsPersonAccount** field equals **False**.
10. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Each calendar view (Day, Work Week, Week, and Month) shows up to 300 visits. If a view contains more than 300 visits, the excess visits aren't shown on the calendar. Plan your scheduling volumes accordingly to avoid reaching this limit.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important Calendar settings such as **Show visits to colleagues** and **Share calendar events with mirror territory users** control only how the calendar shows visits. They aren't security controls and can't hide records that the sharing model has already granted. Visit visibility is governed by the Visit object's org-wide default and sharing, including the sharing created by the VisitChangedEventShareHandler trigger handler. For more information, see [Enable Visit Sharing](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_enable_visit_sharing.htm&release=264.0.0&type=5 "Turn on visit sharing so that field reps can view previous interactions other reps have had with accounts in their territories.").