---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df6495acfb9021ff5c9ea62b8869767f70a58f06adaa9a59c24c911cc75df781
title: Write-In Participant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_write_in_participant.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_write_in_participant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14c9f400162a88830d6b85e18451d0be8725843c9350fbd2798f6ccb59c64a14
description: Help users capture attendance of write-in participants who join the event in an ad hoc manner. Event Management helps users convert write-ins to attendees or non-profiled attendees based on the linked record type and reconciliation status.
products:
  - Life Sciences
release: "264"
---
# Write-In Participant

Help users capture attendance of write-in participants who join the event in an ad hoc manner. Event Management helps users convert write-ins to attendees or non-profiled attendees based on the linked record type and reconciliation status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d253023e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d253023e68 ">To add a related list for write-in attendees:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d253023e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

A write-in can already have a record in Salesforce (as an account), or can be a party profile, which represents an intermediate, non-profiled record that isn’t profiled as a standard account or contact yet. In either case, when the user adds the write-in as a participant, the system checks for the following things:

- The associated record (account versus party profile)
- The reconciliation outcome set by the user (completed profiled versus completed non-profiled)

If the write-in is linked to an Account record, and the user sets the Participant Party Reconciliation Status to Completed Profiled, the WriteInToAttendeeHandler trigger handler converts the participant’s ParticipantType from Write-In Attendee to Attendee.

If the write-in is non-profiled and is linked to a Party Profile record, and the user sets the Participant Party Reconciliation Status to Completed Non-Profiled, the WriteInToAttendeeHandler trigger handler converts the participant’s ParticipantType from Write-In Attendee to Non-Profiled Attendee.

The system doesn’t convert the write-in in the following cases.

- A write-in linked to an account and the related Managed Event Participant record has a Participant Party Reconciliation Status of Completed Non-Profiled.
- A write-in linked to a party profile and the related Managed Event Participant record has a Participant Party Reconciliation Status of Completed Profiled.
- A write-in linked to any other object, such as User.
- A write-in whose related Managed Event Participant record has a Participant Party Reconciliation Status of Pending Reconciliation.

## Prerequisites for Write-In Participants

Configure the following Admin Console settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Write-In Participant Subject Compliance Check Actions</td><td class="slds-cell-wrap">Configure the action to be taken if a write-in participant’s subject compliance fails validation. The values you can specify are Block, Warn, and None.</td></tr><tr class=""><td class="slds-cell-wrap">Write-In Participant Restricted Product Check Actions</td><td class="slds-cell-wrap">Specify the action to be taken if a write-in participant is associated with products that are restricted for the event. The values you can select are Block, Warn, and None. If you don’t select an option, the system uses the default Warn option.</td></tr></tbody></table>

Make sure the following handlers are active.

- WriteInToAttendeeHandler
- WriteInToColleagueHandler2
- WriteInToExpertHandler

## Create the Related List for Write-Ins

To enable users to quickly add ad hoc participants to a managed event, configure the write-in’s related list settings on the Managed Event record page.

1. From the App Launcher, find and select **Managed Events**.
2. Select a record.
3. From the top-right corner of the page, click ![Gear](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_gear.png), and then select **Edit Page**.
4. Go to the Attendees tab.
5. In the searchbox, find and select the Related List-Life Sciences custom component.
6. Move the component onto the Attendees tab.
7. In the properties pane, add the following information for the Write-In section.
    1. In Object API Name, enter MngEventParticipant.
    2. In Field Set API Name, enter the API name of the custom field set you created for adding write-ins, such as, lsc4ce\_\_Add\_Write\_In.
    3. In Label API Name, enter Write-In Attendees.
    4. Add an icon, such as standard:service\_resource.
        
        To view the standard icon options, see [Icon Library](https://www.lightningdesignsystem.com/2e1ef8501/p/83309d-icons).
    5. In Action Handler API Name, enter WriteInsUpdateDeleteHandler.
    6. In Where Clause, enter MngEventId='{recordId}' AND EventMgmtParticipantType.StandardType='WriteInAttendee' AND MngEventParticipant.RecordType.DeveloperName = 'WriteInRecordType'.
        
        Replace WriteInRecordType with the developer name of the record type for write-in participants.
    7. In New Action Handler API Name, enter AddMngEventWriteIn.
    8. In New Action Record Types, enter the developer name of the Managed Event Participant record type you created for the write-in participant, such as WriteInRecordType.
    9. In Relationship Field API Name, enter MngEvent.MngEventParticipantId.
    10. In View All Component API Name, enter StandardViewAll.
    11. Select **Show record count**.
    12. Save and activate your changes.

#### See Also

- [Get Your Org Ready for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_get_org_ready.htm&release=264.0.0&type=5 "Prepare for smooth implementation by completing the prerequisite tasks to set up your org.")
- [Configure Profile-Level Settings for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_profile_level_settings.htm&release=264.0.0&type=5 "To define event management configurations, compliance checks, participant search, and eligibility criteria, set up the event management Admin Console settings. You can apply the settings to a specific profile or the entire org.")
- [Configure Org-Wide Settings for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_org_wide_settings.htm&release=264.0.0&type=5 "Configure the Admin Console settings, such as transaction and logistics rules, that apply universally in your Salesforce org.")
- [Create Related Lists for Life Sciences](https://help.salesforce.com/s/articleView?id=ind.lsc_related_lists_set_up.htm&release=264.0.0&type=5 "Add a Life Sciences Customer Engagement related list to the page layout for Life Sciences objects, standard Salesforce objects, and custom objects. The related list appears in Life Sciences Cloud on desktop and in the mobile app.")
- [Event Execution](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_execution.htm&release=264.0.0&type=5 "Launch the electronic sign-in sheet on the day of the event to capture attendee signatures and meal preferences.")