---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14674047b6d2ba0e39014fd8fd42b1c9d2249f7b0960dc44c20ca6b75d19fb47
title: Expert Participant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_considerations_expert_participant_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_considerations_expert_participant_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e69f370b51869bedda096420257ac608656a5caa4c783481d64487ed3cdb5598
description: Configure expert search and eligibility validation to ensure only qualified, compliant experts are added to an event, including training checks, attendance history conflicts, and account access verification.
products:
  - Life Sciences
release: "264"
---
# Expert Participant

Configure expert search and eligibility validation to ensure only qualified, compliant experts are added to an event, including training checks, attendance history conflicts, and account access verification.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d184158e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184158e68 ">To add a related list for experts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184158e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

## How Expert Addition Works Behind the Scenes

When an account is added to an event as an expert, but the account has no associated Managed Event Participant records, the system creates an Expert record with the following values.

- Sets the status of the Expert record to Nominated.
- Sets the account as the related Account ID.
- Sets the Primary Organization as the primary HCP’s parent organization. If the parent organization account ID is null, the Primary Organization of the Expert is not populated.

When the ExpertPopulateHealthcareProviderHandler trigger handler is active, the system checks the account's Healthcare Provider records each time an Expert record is created. This applies when you create an expert via the Expert related list's New button and when you add an expert by using account search.

- If the account has a primary HCP, the expert creation succeeds, and the primary HCP is marked as a Speaker. Other HCPs aren't changed.
- If the account has only non-primary HCPs, the expert creation fails and nothing is saved.
- If the account has no HCP, the expert creation succeeds, and no HCP is updated.

If the Expert record already exists, the system links the existing record to the Managed Event Participant record and sets the primary HCP as the Speaker.

Additionally, if subject compliance checks and eligibility verification checks are enabled, the system validates the expert in the following manner.

- Checks whether the expert-linked account has previously attended an event with the same subject within a defined period, set in Attendance History Subject Conflict Check in Days.
- Checks the participant’s attendance status value to determine if they qualify for a compliance check, set in Attendance Statuses for Subject Compliance.
- Checks if the past event was on a similar subject.

## Expert Eligibility

To have the system verify whether an expert is eligible to present subjects at a managed event, select Check eligibility for subject presentation in the [profile-level Event Management settings in the Admin Console](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_profile_level_settings.htm&release=264.0.0&type=5 "To define event management configurations, compliance checks, participant search, and eligibility criteria, set up the event management Admin Console settings. You can apply the settings to a specific profile or the entire org.").

**Required Setup**

- Give users field-level access to the Compliance Type field on the Subject object.
- Create a custom checkbox field on the Expert Subject object to indicate whether an expert completed the required training. Enter the field’s API name in Expert Subject Training API Name in the profile-level Event Management settings.
- Assign the managed event a subject whose compliance type is Speaker Bureau.
- Make sure that the managed event date falls within the Expert Subject record’s effective start and end dates.

**Optional Setup**

- Create a custom text field on the Subject object for external IDs of compliance subjects. Enter the fields’ API names in Subject Compliance External ID List in the profile-level Event Management settings.
    
    If you create this field, make sure you give users field-level access to it. When Subject Compliance External ID List is configured, search results include only experts who completed the required training for all the subjects associated with the managed event.

**How Expert Eligibility Verification Works**

When eligibility verification is active, the system does the following.

- Checks the custom training field on each applicable Expert Subject record to confirm that the expert completed the required training. (Controlled by the Expert Subject Training API Name configuration.)
- Verifies that the managed event's date range falls within the Expert Subject record’s effective start and end dates.
- Includes only experts who completed training for every subject associated with the managed event in the search results. (Controlled by the Subject Compliance External ID List configuration).

When expert eligibility verification is active, the Add Experts via Advanced Search button — which allows users to scan through person accounts to add an associated expert — is unavailable.

## Account Search for Experts

When expert eligibility verification is not active, the Add Experts via Advanced Search button is available. This button enables users to scan through all available person accounts aligned to the current user’s territory to find an expert. Activate this functionality by selecting the Enable the Add Experts Via Account Search button in the New Experts modal checkbox in the profile-level Admin Console settings.

## Compliance Checks for Experts

As part of compliance validations, the system checks whether the expert has recently attended an event on the same subject within a defined period of time. Configure the following fields in the profile-level Admin Console settings to control this behavior.

- Attendance History Subject Conflict Check in Days: The number of days in the past that the system checks for subject conflicts in the participant’s attendance history.
- Attendance Statuses for Subject Compliance: The participant’s attendance status values that qualify them for a compliance check.
- Participant Subject Compliance Check Actions: The action to take if a participant fails the compliance check. The options are Block, Warn, and None. The Block action prevents the expert from being added to the event; the Warn action allows the expert to be added but with a warning.
- Write-In Participant Subject Compliance Check Actions: The action to take if a write-in participant fails the compliance check. The options are Block, Warn, and None. If you try to add an expert to a managed event that’s already in progress and the expert has a subject conflict, the Block action prevents the expert from being added, whereas the Warn action allows the expert to be added with a warning.

The system also checks whether the expert’s linked account has an active product-account restriction for any product associated with the managed event. If a matching restriction exists and override is not enabled, the expert is blocked from being added to the event.

## Prerequisites

- Optionally, create a custom text field on the Subject object to store compliance subject external IDs. Enter the fields’ API names in Subject Compliance External ID List setting in the Event Management settings in the Admin Console.
- Create a custom checkbox field on the Expert Subject object that represents whether the expert completed the required training for the subject.
- Create the following field sets:
    - To display fields of your choice in the Expert related list on the Managed Event record page, create a field set in the Managed Event Participant object.
    - To display fields of your choice as columns in the search results for Expert search, create a field set in the Expert object.
    - To define the fields used for the filter function in the New Experts window, create a field set in the Expert object.
- Create Expert records, Subject records, and Expert Subject records to link each expert with their subject. Make sure that the managed event falls within the Expert Subject record’s effective start and end dates.
- Make sure the following records are in place:
    - Event Management Participant Type with Expert standard type.
    - Event Management Participant Role with Expert standard role.
    - Event Management Participant Type Role Mapping linking the Expert type and role to the relevant Managed Event Type.
    - A Subject record with Compliance Type set to Speaker Bureau. Users must have field-level access to the Compliance Type field in the Subject object.
    - A Subject Assignment record that links a managed event with the subject that has Compliance Type set to Speaker Bureau.
- To disable eligibility checks, remove field-level security on the Subject’s Compliance Type field, or ensure that no Subject Assignment records with Compliance Type set to Speaker Bureau are linked to the event.

## Admin Console Fields Related to Expert Setup

| Broader Purpose | Fields in the Admin Console | Description |
| --- | --- | --- |
| Expert Eligibility | Check eligibility for subject presentation | The checkbox activates the subject-presentation eligibility verification when the other required conditions are met. |
| Expert Search | New Experts Display Field Set | The field set that controls the Expert object’s fields that are displayed as search result columns in the New Experts window. |
| Expert Search | New Experts Search Field Set | The field set you created in the Expert object for the New Experts window’s search function. |
| Expert Eligibility | Subject Compliance External ID List | Enter the API name of the text field on the Subject object in which you add the semicolon-separated list of the external IDs of compliance subjects. |
| Expert Eligibility | Expert Subject Training API Name | Enter the API name of the custom boolean field in the Expert Subject object that represents that the expert has undergone valid training for the subject. |
| Compliance Check | Attendance Statuses for Subject Compliance | Configure the status values of a participant’s attendance of a past event that qualifies them for the subject compliance check. |
| Compliance Check | Participant Subject Compliance Check Actions | Configure the action to be taken if a participant’s subject compliance fails validation. The values you can specify are Block, Warn, and None. |
| Compliance Check | Write-In Participant Subject Compliance Check Actions | Configure the action to be taken if a write-in participant’s subject compliance fails validation. The values you can specify are Block, Warn, and None. |
| Compliance Check | Attendance History Subject Conflict Check in Days | Enter the number of days in the past that the system must check in the participant’s attendance history to confirm that the participant hasn’t already attended an event with the same subject. |
| Account Search | Enable the Add Experts Via Account Search button in the New Experts modal | Select this checkbox to use account search for adding experts. This shows the person accounts matching the search conditions and the territory alignment, and sets the Expert status as Nominated. |

## Create the Related List for Experts

To enable users to quickly add experts to a managed event, configure the expert's related list settings on the Managed Event record page.

1. From the App Launcher, find and select **Managed Events**.
2. Select a record.
3. From the top-right corner of the page, click ![Gear](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_gear.png)\[Gear\], and then select **Edit Page**.
4. Go to the Attendees tab.
5. In the searchbox, find and select the Related List-Life Sciences custom component.
6. Move the component onto the Attendees tab.
7. In the properties pane, add the following information for the Expert section.
    1. In Object API Name, enter MngEventParticipant.
    2. In Field Set API Name, enter the API name of the custom field set you created for adding experts, such as, lsc4ce\_\_Add\_Experts.
    3. In Label API Name, enter Experts.
    4. Add an icon, such as standard:knowledge.
        
        To view the standard icon options, see [Icon Library](https://www.lightningdesignsystem.com/2e1ef8501/p/83309d-icons).
    5. In Action Handler API Name, enter UpdateDeleteMngEventExperts.
    6. In Where Clause, enter MngEventId='{recordId}' AND EventMgmtParticipantType.StandardType='Expert' AND MngEventParticipant.RecordType.DeveloperName = 'ExpertRecordType'.
        
        Replace ExpertRecordType with the developer name of the record type for expert participants.
    7. In New Action Record Types, enter the developer name of the Managed Event Participant record type you created for the expert participant, such as ExpertRecordType.
    8. In New Action Handler API Name, enter ModifyMngEventExpertList.
    9. In Relationship Field API Name, enter MngEvent.MngEventParticipantId.
    10. In View All Component API Name, enter StandardViewAll.
    11. Select **Show record count**.
    12. Save and activate your changes.

## Create an Expert

Define an Expert record to establish a healthcare professional as a qualified speaker for managed events, and indicate whether they are trained on a subject.

If the ExpertPopulateHealthcareProviderHandler trigger handler is active, make sure the account's Healthcare Provider record is marked as the primary provider. If the account has Healthcare Provider records but none is primary, the Expert record can't be saved.

1. From the App Launcher, find and select **Experts**.
2. Click **New**.
3. Enter a name for the expert.
4. Select the account associated with the expert.
5. Select the primary organization associated with the account.
6. Select the status as Nominated.
7. For Type, select the value that represents the speaker.
8. Select **Active**.
9. In the custom boolean field you created for training status, indicate whether the expert is trained on a subject.
10. Save your changes.

## Create an Expert Subject

Associate an expert with a subject by creating an Expert Subject record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Make sure the Expert Subject record is active on or before the start date of the managed event, and the record expires on or after the end date of the managed event.

1. From the App Launcher, find and select **Expert Subjects**.
2. Click **New**.
3. Enter a name for the expert subject.
4. Select an Expert record.
5. Select the Subject record the expert is trained in.
6. Add the effective start and end dates.
7. Save your changes.

#### See Also

- [Get Your Org Ready for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_get_org_ready.htm&release=264.0.0&type=5 "Prepare for smooth implementation by completing the prerequisite tasks to set up your org.")
- [Configure Profile-Level Settings for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_profile_level_settings.htm&release=264.0.0&type=5 "To define event management configurations, compliance checks, participant search, and eligibility criteria, set up the event management Admin Console settings. You can apply the settings to a specific profile or the entire org.")
- [Create Related Lists for Life Sciences](https://help.salesforce.com/s/articleView?id=ind.lsc_related_lists_set_up.htm&release=264.0.0&type=5 "Add a Life Sciences Customer Engagement related list to the page layout for Life Sciences objects, standard Salesforce objects, and custom objects. The related list appears in Life Sciences Cloud on desktop and in the mobile app.")
- [Add Event Participants](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_participants.htm&release=264.0.0&type=5 "Add the participants of a managed event, including regular attendees, colleagues and coorganizers, experts who are trained on the event topic, and ad hoc participants.")