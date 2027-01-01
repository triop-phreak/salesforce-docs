---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24a7ee99f1cad562fe734a854da90c5426d44d9f0f0e4897061efd956d6d9c0b
title: Add Event Participants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_manage_events_participants.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_participants.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d175ddc6f008cf36c7da6eccc1acda1cc81f27e01a08863f5fbd259602a01a6
description: Add the participants of a managed event, including regular attendees, colleagues and coorganizers, experts who are trained on the event topic, and ad hoc participants.
products:
  - Life Sciences
release: "264"
---
# Add Event Participants

Add the participants of a managed event, including regular attendees, colleagues and coorganizers, experts who are trained on the event topic, and ad hoc participants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99538e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99538e68 ">To add attendees, colleagues, and experts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99538e68 ">
              <p>Life Sciences Field Sales Representative permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;"> Life Sciences Core permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

## Considerations for Attendee Search

In the New Attendees window, Event Management searches for attendees to add to an event in the following ways.

- Aligned accounts list: By default, the system searches for accounts aligned to your territory. You can see all the available attendee options in the Aligned Accounts list. You can switch to a list you created to see accounts that fulfill a specific criteria, or filter the search by healthcare professional (HCP), healthcare organization (HCO), or all. Your admin can turn on lists and filters by selecting the Enable lists and filters in the New Attendee modal checkbox in the Event Management profile-level settings.
- Use specific fields to filter the search by. Your admin enables this setting by creating a field set and configuring the same in the New Attendees Search Field Set in the Admin Console.
- View specific fields in the columns of the search results. Your admin enables this setting by creating a field set and configuring the same in the New Attendees Display Field Set in the Admin Console.
- Use the Add All button to invite all the attendees in the search results. Your admin configures this button’s visibility by selecting the Show the Add All button in the New Attendees modal checkbox in the Event Management profile-level settings.
- Quickly find an HCP from a specific HCO. In the search results, if an HCO has any affiliated HCPs, the search result is indicated with a ![Affiliation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/hcp_hco_affiliation.png) symbol. This function makes it easier to select an attendee who’s affiliated with an HCO. Your admin configures this setting using the Show HCP-HCO affiliation for attendees field in the Admin Console.
- Use the Search Before Create function before creating an account to add as an attendee. Your admin configures this setting by selecting the Enable Advanced Search to find accounts to invite checkbox in the Event Management profile-level settings.

## Add an Attendee Type Participant

Search for healthcare professionals and healthcare organizations to add to an event.

1. From the iPad's homepage, go to the Managed Event tab in the top scroll bar, and select the record for which you want to add an attendee.
2. Go to the Attendees tab of the Managed Event record.
3. Flick to scroll to the section that represents attendees, and tap **New**.
4. Select a list or filter to search for attendees.
    
    Alternatively, use Advanced Search to search for an account before creating and adding it.
5. Tap **Invite** next to an account that you want to add to an event.
6. If needed, click **Add All** to add all the accounts in the search results in bulk.
7. Save your changes.
    
    The attendee is added to the attendee related list.
8. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note You can upload consent documents only from the Web.
    
    To add consent documents, click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/sample_dropdown_object_icon.png) next to the attendee record, and tap **Upload Consent Documents**.
    1. In the consent window, select the consent type for which you’re uploading the consent document.
    2. Tap **Next**.
    3. Select a file to upload.
    4. Save your changes.

## Considerations for Colleague Search

In the New Colleagues window, Event Management searches for colleagues to add to an event in the following ways.

- Use specific fields to filter the search by. Your admin enables this setting by creating a field set and configuring the same in the New Colleagues Search Field Set in the Admin Console.
- View specific fields in the columns of the search results. Your admin enables this setting by creating a field set and configuring the same in the New Colleagues Display Field Set in the Admin Console.
- The New Colleagues window uses system-generated filters to only display colleagues whose preferred country matches the current user’s preferred country. However, the system-generated preferred-country filter only works if the following conditions are met.
    - Advanced Search is enabled.
    - Your admin configures preferred country picklist values for User Additional Info’s Preferred Country field.
    - Your admin can remove the filter by unselecting the Toggle the system-generated Preferred Country filter field in the Admin Console.

## Add a Colleague to an Event

Choose a user to add as a colleague to an event. The user details must be defined in a User Additional Info record.

After you select a user, you choose the event management participant type role mapping between colleague participant types and participant roles of any kind. In the New Colleagues window, the mapping options show the custom picklist values for the participant types and roles.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note After you select an organizer-type colleague, you can’t edit or remove the record.

1. On your iPad, from the Attendees tab of the Managed Event record, flick to scroll to the section that represents colleagues.
2. Tap **New**.
    
    The New Colleagues window shows all the managed event participants of type User.
3. Select a user to add them as a colleague.
    
    This action shows all the event management participant type role mappings values where the type is colleague, while the role can be of any type.
4. Save your changes.

## Considerations for Expert Search

Before you add experts to a managed event, make sure that your admin has set up the expert search field sets and configurations in the Admin Console. Also make sure that your org has an Event Management participant type with the Expert standard type, a participant role with the Expert standard role, and a mapping record between the two. Your admin must also create Expert records, Subject records, and Expert Subject records, with event dates falling within the Expert Subject record’s start and end dates.

### Expert Eligibility

When you search for experts to add to an event, the system may run eligibility checks depending on your org’s configuration. Eligibility checks are active when the event is assigned a subject with the compliance type as Speaker Bureau and you have field-level access to the Compliance Type field on the Subject object.

When eligibility checks are active:

- The search results show only experts who are trained on the subject associated with the event.
- The system verifies that the expert has completed the required training for the subject.
- The Add Experts via Advanced Search button is not available.

### Account Search for Experts

When eligibility checks aren’t active, you can use the Add Experts via Advanced Search button to search through person accounts aligned to your territory and add an associated expert.

### Account Access

The system checks whether you have record-level access to the account linked to an expert before adding the expert to the event.

### Compliance Checks for Experts

The system checks whether an expert has recently attended another event on the same subject within a defined period. Depending on how your admin has configured the compliance settings:

- Block — the expert cannot be added to the event.
- Warn — the expert is added, but you see a warning.

This applies both when adding experts during event planning and when adding them to an event that’s already in progress.

The system also checks whether the expert’s linked account has an active product restriction for any product associated with the event. If a restriction exists and override is not enabled, the expert cannot be added to the event.

### Expert Creation

Expert creation depends on whether the account has a Healthcare Provider record set as primary provider. If the account has Healthcare Provider records, but none of them are primary providers, the expert creation fails.

## Add an Expert Type Participant

Add a speaker or an expert to an event.

1. On the iPad, from the Managed Event record, go to the Attendees tab.
2. Flick to scroll to the section that represents experts.
3. In the Expert section, tap **New**.
4. In the search results, tap **Invite** next to the account you want to add as an expert.
5. Save your changes.

## Add an Expert via Account Search

When the expert eligibility search criteria are not met, you can add experts by first running an account search. The search shows the person accounts aligned to your territory.

The expert eligibility search criteria is not met when you lose field-level access to Subject’s Compliance Type field or if the event doesn’t have a subject assignment where the subject’s compliance type is Speaker Bureau.

1. On the mobile, from the Managed Event record, go to the Attendees tab.
2. Flick to scroll to the section that represents experts, and tap **New**.
3. In the New Experts window, tap **Add Experts Via Account Search**.
4. In the search results, select the account you want to add as an expert.
    
    This action creates an Expert record and a Managed Event Participant record for the managed event you want to add the expert to. The system assigns the Nominated status to the Expert record, and also selects the Speaker checkbox in the Healthcare Provider record. If the Healthcare Provider record has a parent organization account, the record is added as the primary organization in the Expert record.
5. Save your changes.

After adding the attendees, from the workflow path on the Managed Event record, submit the record for approval.

#### See Also

- [Event Management Participant](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_participant.htm&release=264.0.0&type=5 "Set up the complete participant framework for managed events by configuring event types, participant types, roles, and type-role mappings. Enable recruitment and management of attendees, colleagues, experts, write-ins, and non-profiled attendees, with dedicated search configurations, related lists, and compliance validations. Control event scale through attendee invitation quotas and manage record access through territory-based and user-level sharing rules.")