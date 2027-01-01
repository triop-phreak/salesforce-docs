---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ab2fe0b689a13ab6512c74b4dcaeeb1b40eac65e487dd36f6fe49d15b7c0ebd
title: Event Subject Assignment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_subject_assignment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_subject_assignment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4155a5d05b4d1e96bca2f6893318fcd3e3c0fafa98ff1910584a94a1aead3e34
description: Link topics and products to managed events to drive expert eligibility checks, enforce subject compliance, and automatically generate the associated Managed Event Products records.
products:
  - Life Sciences
release: "264"
---
# Event Subject Assignment

Link topics and products to managed events to drive expert eligibility checks, enforce subject compliance, and automatically generate the associated Managed Event Products records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Subject assignment is driven by the same rules that govern [expert eligibility verification](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_considerations_expert_participant_setup.htm&release=264.0.0&type=5 "Configure expert search and eligibility validation to ensure only qualified, compliant experts are added to an event, including training checks, attendance history conflicts, and account access verification.").

## Configure a Quick Action Button to Assign Subjects

Simplify subject assignment to and removal from an event by overriding the standard New quick action button in the Subject Assignment object. The button adds the ModifySubjectAssignment Lightning component to the subject assignment modal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104399e103">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104399e103 ">To configure a quick action button:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104399e103 ">Life Sciences Commercial Admin permission set</td>

              </tr>
            </tbody>
          </table>

1. From the object management settings for Subject Assignment, go to Buttons, Links, and Actions.
2. Click![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_dropdown_icon_width_20px.png) next to the New button, and then select **Edit**.
3. In the Override Properties section, make the following changes.
4. In Lightning Experience Override, select Lightning component, and then select lsc4ce:ModifySubjectAssignment.
5. Save your changes.

## Subject Assignment Field Sets

Configure field sets to streamline and refine subject search.

Subject assignment uses the following two field sets:

- A field set to configure the fields that are displayed in the columns of search results. This field set is configured in the Subject Display Field Set field in the profile-level Admin Console settings for Event Management.
- A field set to configure the fields with which you filter the search results. This field set is configured in the Subject Search Field Set field in the profile-level Admin Console settings for Event Management.

Create the two field sets in the Subject object. Make sure you add fields that have no lookup relationships. Go through the list of supported data types that you can include in the field sets.

For display purposes:

- String
- Picklist
- Date or DateTime
- Currency
- Number
- Boolean
- Email
- Phone
- URL
- Percent
- TextArea

For search purposes:

- String
- Picklist
- Phone
- Email
- URL

For filter purposes:

- String
- Picklist
- Date or DateTime
- Currency
- Number
- Boolean

## Change Subject Deletion Rules in the Event Workflow Path

Restrict users from removing subjects assigned to an event.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104399e326">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104399e326 ">To edit the stage operation actions:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104399e326 ">Life Sciences Commercial Admin permission set</td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select the Workflow Configuration tile.
3. In the left navigation pane, select **Workflow Path**.
4. Select **Managed Event Workflow**.
    
    The Managed Event Workflow path opens.
5. In the Draft stage, next to Draft Managed Event Default Operation, click ![Edit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/edit_workflow_action.png).
6. In the Edit Stage Operation window, deselect the Delete checkbox.
7. Save your changes.

## Subject Assignment Admin Console Configurations

Get to know all the Admin Console profile-level settings that control expert eligibility and subject compliance in Event Management. Also, learn more about how subject compliance works.

| Field Name |   |
| --- | --- |
| Check eligibility for subject presentation | This setting ensures that only those experts who have undergone due training can present on the assigned subject at an event. When this setting is enabled, it prevents the addition of subjects on which the expert speaker isn’t trained to present. |
| Attendance History Subject Conflict Check in Days | The number of days the system must check in the participant’s attendance history to confirm that the participant hasn’t already attended an event with the same subject. |
| Attendance Statuses for Subject Compliance | The status value of a participant’s attendance of a past event that qualifies them for the subject compliance check. |
| Participant Subject Compliance Check Actions | The action to be taken if a colleague, expert, attendee, or non-profiled participant fails subject compliance validation on account of attending an event on the same subject in the recent past. The actions you can configure are Block, Warn, and None. |
| Write-In Participant Subject Compliance Check Actions | The action to be taken if a write-in participant fails subject compliance validation on account of attending an event on the same subject in the recent past. The actions you can configure are Block, Warn, and None. |
| Subject Compliance External ID List | The API name of the text field on the Subject record where you add the list of external IDs of compliance subjects. |

How Subject Compliance Works

- Subject compliance prevents changing the event’s start time if an attendee has attended an event with the same subject in the new proposed time frame. If you select Block, the system rejects the date change. If you select warn, the date change is accepted but with a warning, and a participant discrepancy reason is created. This compliance check is skipped if the Attendance History Subject Conflict Check in Days and the Attendance Statuses for Subject Compliance fields are empty.
- If an event is associated with a restricted subject product, the system will throw an error when you try to add a healthcare provider associated with the restricted product as a participant. If the start date of the managed event has already passed, the system allows you to add the participant with a warning. It will create a Managed Event Participant Discrepancy record with a discrepancy reason, such as, Managed Event contains restricted product. If the managed event start date is in the future, the system prevents you from adding the participant.

## Create Subject Records

Define subjects or topics that managed events are associated with.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104399e547">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104399e547 ">To create Subject records:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104399e547 ">Life Sciences Commercial Admin permission set</td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Subjects**.
2. Click **New**.
3. Enter a name for the subject.
4. In Usage Type, select **Managed Event**.
    
    Only the Subject records that have usage type as Managed Event can be assigned to an event.
5. For Compliance Type, select **Speaker Bureau**.
6. Select **Active**.
7. Save your changes.

By default, the internal and external sharing settings for the Subject object are set to Private. To share records with other users, make sure you [update the internal and external sharing settings](https://help.salesforce.com/s/articleView?id=platform.security_sharing_owd_about.htm&type=5&language=en_US) to Public Read/Write.

#### See Also

- [Set Up an Event](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_set_up_event.htm&release=264.0.0&type=5 "Draft an event plan, along with its associated records, such as compliance requirements, subject assignment rules, and event resources.")
- [Create a Lightning Component Action](https://help.salesforce.com/s/articleView?id=platform.lightning_component_actions_create.htm&type=5&language=en_US)
- [Create and Edit Field Sets](https://help.salesforce.com/s/articleView?id=platform.fields_editing_field_sets.htm&type=5&language=en_US)
- [Get Your Org Ready for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_get_org_ready.htm&release=264.0.0&type=5 "Prepare for smooth implementation by completing the prerequisite tasks to set up your org.")
- [Configure Profile-Level Settings for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_profile_level_settings.htm&release=264.0.0&type=5 "To define event management configurations, compliance checks, participant search, and eligibility criteria, set up the event management Admin Console settings. You can apply the settings to a specific profile or the entire org.")
- [Event Management Workflow](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_workflow.htm&release=264.0.0&type=5 "Configure the event lifecycle, role-based actions, and record permissions with Life Sciences workflows. Use the Managed Event object's Status field and add the Life Sciences Event Workflow component to the Managed Event record page.")