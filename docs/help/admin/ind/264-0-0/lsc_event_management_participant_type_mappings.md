---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3939c9bb06a9028f32d42d8712dd83ba7d0c3061288551988550a156761012c6
title: Participant Type Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_participant_type_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_participant_type_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfe43c0e875f7336e5cafb1db3f3452530f66d0c461f8062046c6461b753ddaf
description: Autopopulate fields in the Managed Event Participant record when you add a participant to an event, based on the Managed Event Participant record type you specify in the custom related list for event participants. The system derives the values from the event management participant type that the record type is mapped to, and updates the Record Type, Event Management Participant Type, Event Management Participant Role, and Event Management Participant Type Role Mapping fields in the Managed Event Participant record.
products:
  - Life Sciences
release: "264"
---
# Participant Type Mappings

Autopopulate fields in the Managed Event Participant record when you add a participant to an event, based on the Managed Event Participant record type you specify in the custom related list for event participants. The system derives the values from the event management participant type that the record type is mapped to, and updates the Record Type, Event Management Participant Type, Event Management Participant Role, and Event Management Participant Type Role Mapping fields in the Managed Event Participant record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

**Original Participant Role Settings (Deprecated)**

The original participant role settings help you configure default roles for the attendee, expert, write-in, and non-profiled participant types. The default role is derived from the Event Management Participant Role’s Role field, that an attendee, expert, write-in participant, and non-profiled participant type is already mapped to.

Where: In the Admin Console, go to the Event Management tile. In the org-level settings, find the Participant Role Settings section.

Impact: Based on the participant role setting, the Event Management Participant Type Role Mapping is automatically populated in Managed Event Participant records.

**Participant Type Mappings (Enhanced Approach)**

In the enhanced approach, participant type mappings help you map the default role-participant type combination to a Managed Event Participant record type.

An Event Management Participant Type can be linked to only one Managed Event Participant record type through a single participant type mapping. If you need to support multiple record types for the same standard type (for example, two different Attendee record types), create a separate Event Management Participant Type record for each record type — each one using the same standard type (Attendee) but mapped to its own record type. In this case—where multiple Event Management Participant Type records are mapped to the same standard type to support multiple record types—make sure you specify the record type in the custom related list. Without this step, the related list button is hidden and users encounter an error.

Where: In the Admin Console’s Event Management tile, go to Participant Type Mappings, and map the Event Management Participant Type record to a Managed Event Participant record type, and set a default role for this mapping. The default roles are derived from the Event Management Participant Type Role Mapping records that the Event Management Participant Type is already mapped to.

Impact: When a user adds a participant to a managed event, they don’t have to go through multiple windows and steps to select the Managed Event Participant record type, the Event Management Participant Type, Event Management Participant Role, and the Event Management Participant Type Role Mapping records in the Managed Event Participant record. All these values are derived from the participant type mappings and autopopulated in the Managed Event Participant records.

This participant type mapping can also be created between the event management participant type and default role, without specifying the Managed Event Participant record type. In such cases, the mapping serves as an assignment between the event management participant type and the default role from the Event Management Participant Roles that the Event Management Participant Type record is already mapped to, similar to how the original Participant Role Settings functions.

Usage: When you configure the participant record type in the custom related list for attendees, colleagues, experts, write-ins and non-profiled, the mapping automatically populates the Event Management Participant Type, Event Management Participant Role, Event Management Participant Type Role Mapping and Record Type fields in the Managed Event Participant records that are created. Admins must create mappings for these 5 types of participants. For Attendees, Experts, Write-Ins, and Non-Profiled Participants, also assign a default role in the mapping — this is required for the system to auto-populate participant fields. For Colleagues, skip the default role: it's ignored by the system, since the role is assigned by the user at the time the colleague is added.

**Prerequisites and Validations**

- Create active Event Management Participant Type Role Mapping records.
- Optionally, create active record types for Managed Event Participants.
- Specify only 1 record type in the related list’s properties. Each Event Management Participant Type record can be mapped to only one Managed Event Participant record type. To support more than one record type for a given standard type, create a distinct participant type record per record type.
- Make sure the managed event type is valid for the Managed Event record where the related list is configured.

## Considerations for Participant Type Mappings

Learn more about how Event Management handles scenarios where the record type is specified in the custom related list versus when it's not.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note

- Each event management participant type can be mapped to only one Managed Event Particiant record type via a singular participant type mapping.
- Default role behavior differs by standard type and is required only for attendees, experts, write-in participants, and non-profiled participants.
- When no record type is specified, exactly one participant type mapping (with default role set) is allowed per standard type for Attendees, Experts, Write-Ins, and Non-Profiled Participants. This restriction doesn't apply to Colleagues, where multiple mappings and roles for the same standard type are allowed since role is assigned at run time.

### Record type is specified

**Attendees and Experts**

- To specify a record type in the custom related list’s properties, you must create a mapping between the event management participant type and managed event participant record type. The default role must be set for the event management participant type.
- If the record type is specified in the custom related list’s properties, the system doesn’t check for the event management participant type’s standard type.

Error Scenarios

- If there’s no participant type mapping specified for the record type, the related list button is hidden.
- If the default role is not set for the participant type-record type mapping, the users see an error in the relevant section in the Attendee tab.

**Colleagues**

- To specify a record type in the custom related list’s properties, create a mapping between the event management participant type and managed event participant record type.
- If the record type is specified in the custom related list’s properties, the system doesn’t check for the event management participant type’s standard type.
- The system doesn’t check for the default role for the colleague because the role is assigned by the user at run time. If the default role is populated, the system ignores it.
- The system shows the roles for the mapped participant types in the New Colleague window. Event organizers see the type and role combinations of the available options.

Error Scenarios

- If there’s no participant type mapping specified for the record type, the New Colleague button is hidden.

**Write-Ins and Non-Profiled Participants**

- To specify a record type in the custom related list’s properties, you must create a mapping between the event management participant type and managed event participant record type. The default event management participant role must be configured in the mapping. When the record type is specified in the custom related list, the system fetches the event management participant type, event management participant role, and the event management participant type role mapping, and populates these values in the Managed Event Participant record.
- If the record type is specified in the custom related list’s properties, the system doesn’t check for the event management participant type’s standard type.

Error Scenarios

- If there’s no participant type mapping specified for the record type, the related list button is hidden.
- If the default role is not set for the participant type-record type mapping, the users see an error in the relevant section of the Attendee tab.

### Record type isn't specified

**Attendees and Experts**

- If you don’t specify a record type in the custom related list’s properties, the system goes through the existing participant type mappings to find the event management participant type whose standard type matches the participant type of the custom related list, and for which the default role is set. For example, if you don’t specify a record type for experts, that is, the New Record Type Action field in the custom related list for experts is left blank, the system scans through the participant types whose standard type is expert and for which the default event management participant role is set.

Error Scenarios

- If more than one participant type mapping exists, users see an error.
- If the participant type mapping exists but the default role is not set, users see an error.

**Colleagues**

- If you don’t specify a record type in the custom related list’s properties, the system checks the Event Management Participant Type Role Mapping records for the event management participant types whose standard type is colleague, and shows all event management participant roles mapped to it.

**Write-Ins and Non-Profiled Participants**

- If you don’t specify a record type in the custom related list’s properties, the system checks the existing participant type-record type mappings for event management participant types whose standard type matches the attendee type of the custom related list (write-in or non-profiled) for which the default event management participant role is set.

Error Scenarios

- If there is more than one participant type mapping, you see an error message.
- If the participant type mapping doesn’t exist, you see an error message.
- If mapping exists but the default role is not set, you see an error message.

## Configure Participant Type Mappings

Configure a mapping between a participant type and a Managed Event Participant record type. Optionally, assign a default role to the participant type in the Participant Type Record Mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d38670e338">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38670e338 ">To create participant type mappings:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38670e338 ">Life Sciences Commercial Admin permission set</td>

              </tr>
            </tbody>
          </table>

When you select the event management participant type, in the Default Event Management Participant Role field, the system shows the event management participant roles that the participant type is already mapped to.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Once you create a participant type-record type mapping, you can’t update the record type. You have to delete the mapping and create a new one.

1. From the App Launcher, find and select **Admin Console**.
2. Select the Event Management tile.
3. In the left navigation pane, select **Participant Type Mappings**.
4. Click **New**.
5. Select an Event Management Participant Type record.
6. Set a default role for the participant type.
    
    Skip this step for participant types whose standard type is Colleague.
7. Select a record type.
8. Save your changes.

Next, configure the record type (developer name) in the custom related list for Attendees, Experts, Colleagues, Write-Ins, and Non-Profiled participants.