---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad2c345b06ff4fae09776560d7cef72e5a56e9d8dbe5ca22586fccf70a58e2f2
title: Colleague Participant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_colleague_participant.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_colleague_participant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df8cb2b28023d3ab2dea2ffa54bcdf1c550684b18e020a64281ef7ced22a868b
description: Simplify colleague participant implementation by setting up configurations and related lists that streamline the colleague search. You can only add colleagues who are managed event participants where the participant is a user.
products:
  - Life Sciences
release: "264"
---
# Colleague Participant

Simplify colleague participant implementation by setting up configurations and related lists that streamline the colleague search. You can only add colleagues who are managed event participants where the participant is a user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84673e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84673e68 ">To add a related list for colleagues:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84673e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

In the New Colleagues window, Event Management searches for colleagues to add to an event in the following ways.

- **Search filters:** Enable users to filter the colleague search by specific fields by creating a field set and configuring the same in the New Colleagues Search Field Set in the Admin Console.
- **Display columns:** Enable users to view specific fields in the columns of the search results by creating a field set and configuring the same in the New Colleagues Display Field Set in the Admin Console.
- **Preferred Country filter:** The New Colleagues window uses system-generated filters to only display colleagues whose preferred country matches the current user’s preferred country. This filter works only if the following conditions are met:
    - Advanced Search is enabled.
    - Preferred country picklist values are set up in User Additional Info’s Preferred Country field.
- To display fields of your choice in the Colleagues related list on the Managed Event record page, create a field set in the Managed Event Participant object. Add the field set in the Related List-Life Sciences custom component for Colleagues.
- In the Admin Console, select the list of restricted participant roles that a managed event colleague can’t be assigned to in Managed Event Colleague Restricted Roles.

## Create the Related List for Colleagues

To enable users to quickly add colleagues to a managed event, configure the colleague's related list settings on the Managed Event record page.

1. From the App Launcher, find and select **Managed Events**.
2. Select a record.
3. From the top-right corner of the page, click ![Gear](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_gear.png), and then select **Edit Page**.
4. Go to the Attendees tab.
5. In the searchbox, find and select the Related List-Life Sciences custom component.
6. Move the component onto the Attendees tab.
7. In the properties pane, add the following information for the Colleague section.
    1. In Object API Name, enter MngEventParticipant.
    2. In Field Set API Name, enter the API name of the custom field set you created for adding experts, such as, lsc4ce\_\_Add\_Colleagues.
    3. In Label API Name, enter Colleagues.
        
        Represents the related list’s header.
    4. Add an icon, such as, standard:partners.
        
        To view the standard icon options, see [Icon Library](https://www.lightningdesignsystem.com/2e1ef8501/p/83309d-icons).
    5. In Action Handler API Name, enter UpdateDeleteMngEventColleagues.
    6. In Where Clause, enter MngEventId='{recordId}' AND EventMgmtParticipantType.StandardType='Colleague' AND MngEventParticipant.RecordType.DeveloperName = 'ColleagueRecordType'.
        
        Replace ColleagueRecordType with the developer name of the record type for colleague participants.
    7. In New Action Handler API Name, enter ModifyMngEventColleagueList.
    8. In New Action Record Types, enter the developer name of the Managed Event Participant record type you created for the colleague participant, such as ColleagueRecordType.
    9. In Relationship Field API Name, enter MngEvent.MngEventParticipantId.
    10. In View All Component API Name, enter StandardViewAll.
    11. Select **Show record count**.
    12. Save and activate your changes.

## Configure Users to be Added as Colleagues

To help sales reps quickly find and add colleagues to an event, first create User Additional Info records. When the sales rep adds a colleague to an event, the system creates a Managed Event Participant record in which the user is added as the participant.

1. From the App Launcher, find and select **User Additional Info**.
2. Click **New**.
3. In User, select an existing user in your org.
4. Select a preferred country.
    
    If Advanced Search is enabled, system-generated filters in the New Colleagues window show colleagues who have the same preferred country as the user.
5. Save your changes.

#### See Also

- [Get Your Org Ready for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_get_org_ready.htm&release=264.0.0&type=5 "Prepare for smooth implementation by completing the prerequisite tasks to set up your org.")
- [Configure Profile-Level Settings for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_profile_level_settings.htm&release=264.0.0&type=5 "To define event management configurations, compliance checks, participant search, and eligibility criteria, set up the event management Admin Console settings. You can apply the settings to a specific profile or the entire org.")
- [Configure Org-Wide Settings for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_org_wide_settings.htm&release=264.0.0&type=5 "Configure the Admin Console settings, such as transaction and logistics rules, that apply universally in your Salesforce org.")
- [Create Related Lists for Life Sciences](https://help.salesforce.com/s/articleView?id=ind.lsc_related_lists_set_up.htm&release=264.0.0&type=5 "Add a Life Sciences Customer Engagement related list to the page layout for Life Sciences objects, standard Salesforce objects, and custom objects. The related list appears in Life Sciences Cloud on desktop and in the mobile app.")
- [Add Event Participants](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_participants.htm&release=264.0.0&type=5 "Add the participants of a managed event, including regular attendees, colleagues and coorganizers, experts who are trained on the event topic, and ad hoc participants.")