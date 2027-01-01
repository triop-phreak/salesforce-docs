---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7c19c65d08d423767a32544a404e7b8856cb63041856ad980b597260e9e4c30
title: Event Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_manage_events_execution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_execution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80f4cfbadf5b729a6e89e896c5cda0f6cf09c41a772c50c16a6125b3e1b0153a
description: Launch the electronic sign-in sheet on the day of the event to capture attendee signatures and meal preferences.
products:
  - Life Sciences
release: "264"
---
# Event Execution

Launch the electronic sign-in sheet on the day of the event to capture attendee signatures and meal preferences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d173215e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173215e68 ">To capture attendance, add write-in attendees, and launch a presentation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173215e68 ">
              <p>Life Sciences Field Sales Representative permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;"> Life Sciences Core permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

## Manage Event Attendance

On the day of the event, capture participant sign-in information and meal preferences, if any. The sign-in sheet is available only on the iPad.

Meal preferences denote transfer of value, and must be recorded for compliance purposes.

1. From the iPad's homepage, go to the Managed Event tab in the top scroll bar, and select the event for which you want to record the attendance.
2. On the bottom-right corner of the page, tap ![Quick action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_ipad_quick_action.png), and tap **Sign In Sheet**.
3. Tap **Sign In** next to an attendee and capture their signature.
4. Select the meal preference.
5. Save your changes.

## Add Write-In Attendees

Capture attendance details for ad hoc participants in an event. For example, if a provider brings a colleague or a spouse to the event who wasn’t invited, create write-in type participant records that are automatically converted to an account or a non-profiled attendee, based on record type and reconciliation status.

As a prerequisite, record ad hoc attendees who don’t have an account in Salesforce by creating a Party Profile record.

**Conversion to Attendee Records**

- If the attendee has an account in the system, the write-in attendee is reconciled with the account and converted into an attendee.
- If the attendee doesn’t have an account in the system, the write-in attendee is converted into a non-profiled attendee.

For information on how write-ins are converted to accounts and non-profiled attendees, see [Write-In Participants](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_write_in_participant.htm&release=264.0.0&type=5 "Help users capture attendance of write-in participants who join the event in an ad hoc manner. Event Management helps users convert write-ins to attendees or non-profiled attendees based on the linked record type and reconciliation status.").

1. On the iPad, from the Managed Event record, go to the Attendee tab.
2. Flick to scroll to the section that represents write-ins, and tap **New**.
    
    The managed event type, participant role, and participant type are preselected. Keep them as is.
3. Enter a name for the write-in.
4. In Participant, tap to add a write-in participant.
    - If the participant has an account associated with it, select Account and then select the record. Use Advanced Search, if needed.
    - If the participant isn’t linked to an account or contact in Salesforce, select PartyProfile, and then select the corresponding record.
5. Flick to scroll to the Participant Party Reconciliation Status field, and select a value, such as, Completed Profiled.
    - For a participant that has an account, choose Completed Profiled.
    - For a participant that isn't linked to an account or contact in Salesforce, choose Completed Non-Profiled.
6. Save your changes.

## Launch a Managed Event Presentation

Launch the presentation for the speaker by using the approved slide assigned to the topic. The presentations are filtered by the topic or subject aligned with the event and the user’s territory.

1. On the iPad, go to the Managed Event record for which you want to launch a presentation, and navigate to its Presentation tab.
2. In the Recommended section, view the list of recommended presentations that are related to the event’s subject.
    1. To preview individual presentations, tap ![Preview](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_ipad_preview_icon.png) next to the recommended presentation.
        
        In the Intelligent Content Player, the Recommended section’s preview function shows all the recommended presentations.
    2. Tap ![Plus](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_ipad_plus_icon.png)next to the presentation that you want to add to the event.
        
        The presentation is added to the Selected section.
3. In the Selected section, do the following steps.
    1. Tap **Preview** to see the presentation.
        
        In the Intelligent Content Player, the Selected section’s preview function shows only the selected presentation and its pages.
4. To remove the selected presentation, tap ![Bin](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_ipad_bin_icon.png) next to the presentation in the Selected section, or tap ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_ipad_checkmark_presentation_icon.png) next to the presentation in the Recommended section.

#### See Also

- [Write-In Participant](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_write_in_participant.htm&release=264.0.0&type=5 "Help users capture attendance of write-in participants who join the event in an ad hoc manner. Event Management helps users convert write-ins to attendees or non-profiled attendees based on the linked record type and reconciliation status.")
- [Integration with Presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_integration_with_presentations.htm&release=264.0.0&type=5 "Let users view recommended, subject-specific presentations, and add the relevant material to present at an event.")