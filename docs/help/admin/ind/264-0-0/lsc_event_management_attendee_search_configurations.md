---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5c08b1bb14ed62d9c159635e5e72646bbf5a74180dc80d1c6b0cbd73d4ffca8
title: Attendee Participant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_attendee_search_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_attendee_search_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59ae3e8dee1ec076928a085424d911969635e2325de97a7b21fef7a76f7e0044
description: Learn about the configurations that control the display, filtering, and advanced search options in Attendee Search. Then, configure the Attendee section related list on the Managed Event's record page.
products:
  - Life Sciences
release: "264"
---
# Attendee Participant

Learn about the configurations that control the display, filtering, and advanced search options in Attendee Search. Then, configure the Attendee section related list on the Managed Event's record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d246202e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d246202e68 ">To add a related list for attendees:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d246202e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

In the New Attendees window, Event Management searches for attendees to add to an event in the following ways.

- **Aligned Accounts list:** By default, the system searches for accounts aligned to your territory. Users can see all the available attendee options in the Aligned Accounts list. They can switch to a list they created to see accounts that fulfil a specific criteria, or filter the search by HCP, HCO, or all. Enable lists and filters using the Enable lists and filters in the New Attendee modal checkbox in the Event Management profile-level settings.
- **Search filters:** Enable users to filter the attendee search by specific fields by creating a field set and configuring the same in the New Attendees Search Field Set in the Admin Console.
- **Display columns:** Enable users to view specific fields in the columns of the search results by creating a field set and configuring the same in the New Attendees Display Field Set in the Admin Console.
- **Add All button:** Configure the visibility of the Add All button, which lets users invite all the attendees in the search results, using the Show the Add All button in the New Attendees modal setting in the Admin Console.
- **HCP-HCO affiliation:** Enable users to quickly find an HCP from a specific HCO. In the search results, if an HCO has any affiliated HCPs, the search result is indicated with a \[affiliation\] symbol. This function makes it easier to select an attendee who’s affiliated with an HCO. Configure this setting using the Show HCP-HCO affiliation for attendees field in the Admin Console.
- **Search Before Create:** Enable users to use the Search Before Create function before creating an account to add as an attendee. Configure this setting by selecting the Advanced Search using the Enable Advanced Search to find accounts to invite checkbox. Also, add the Enable Search Before Create Lightning App Builder component onto the Managed Events record page’s Related tab.
- To display fields of your choice in the Attendees related list on the Managed Event record page, create a field set in the Managed Event Participant object. Add the field set in the Related List-Life Sciences custom component for Attendees.

## Create the Related List for Attendees

To enable users to quickly add attendees to a managed event, configure the attendee's related list settings on the Managed Event record page.

1. From the App Launcher, find and select **Managed Events**.
2. Select a record.
3. From the top-right corner of the page, click ![Gear](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_gear.png), and then select **Edit Page**.
4. Go to the Attendees tab.
5. In the searchbox, find and select the Related List-Life Sciences custom component.
6. Move the component onto the Attendees tab.
7. In the properties pane, add the following information for the Attendee section.
    1. In Object API Name, enter MngEventParticipant.
        
        Represents the API name of the object to fetch the data for and display in the related list.
    2. In Field Set API Name, enter the API name of the custom field set you created for adding attendees, such as, lsc4ce\_\_Add\_Attendee.
        
        Represents the field set that defines which columns to display in the related list.
    3. In Label API Name, enter Attendees.
        
        Represents the related list’s header.
    4. In Icon, enter the list header icon name, such as standard:person\_account.
        
        To view the standard icon options, see [Icon Library](https://www.lightningdesignsystem.com/2e1ef8501/p/83309d-icons).
    5. In Action Handler API Name, enter AccountAttendeesUpdateDeleteHandler.
        
        Represents the component that handles row-level update, delete, and menu actions.
    6. In Where Clause, enter MngEventId = '{recordId}' AND EventMgmtParticipantType.StandardType = 'Attendee' AND MngEventParticipant.RecordType.DeveloperName = 'AttendeeRecordType'.
        
        Replace AttendeeRecordType with the developer name of the record type for attendee participants.
        
        Represents the clause that filters the records to show.
    7. In New Action Handler API Name, enter AddAccountAttendee.
        
        Represents the underlying component that’s used in the New Attendees button.
    8. In New Action Record Types, enter the developer name of the Managed Event Participant record type you created for the attendee participant, such as AttendeeRecordType.
    9. In Relationship Field API Name, enter MngEventId.
        
        Represents the lookup field on the child object that points to the parent record, and is used by the system to add new records.
    10. In View All Component API Name, enter StandardViewAll.
        
        Represents the underlying component that’s used for the View All action.
    11. Select **Show record count**.
    12. Save and activate your changes.

#### See Also

- [Get Your Org Ready for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_get_org_ready.htm&release=264.0.0&type=5 "Prepare for smooth implementation by completing the prerequisite tasks to set up your org.")
- [Configure Profile-Level Settings for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_profile_level_settings.htm&release=264.0.0&type=5 "To define event management configurations, compliance checks, participant search, and eligibility criteria, set up the event management Admin Console settings. You can apply the settings to a specific profile or the entire org.")
- [Create Related Lists for Life Sciences](https://help.salesforce.com/s/articleView?id=ind.lsc_related_lists_set_up.htm&release=264.0.0&type=5 "Add a Life Sciences Customer Engagement related list to the page layout for Life Sciences objects, standard Salesforce objects, and custom objects. The related list appears in Life Sciences Cloud on desktop and in the mobile app.")
- [Add Event Participants](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_participants.htm&release=264.0.0&type=5 "Add the participants of a managed event, including regular attendees, colleagues and coorganizers, experts who are trained on the event topic, and ad hoc participants.")