---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c36ffecbc4c57f0dafd6c4c9dbb1fb7c44d8b8927995b58c6e63906971cf235
title: Non-Profiled Participant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_non_profiled_participant.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_non_profiled_participant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a2316f1e3e8bd13fb1c64952b428457cb2c8791866170fc610fd493810a6b17
description: Complete the prerequisites for adding non-profiled participants. Create the participant values that correspond to non-profiled attendees and configure the related list settings.
products:
  - Life Sciences
release: "264"
---
# Non-Profiled Participant

Complete the prerequisites for adding non-profiled participants. Create the participant values that correspond to non-profiled attendees and configure the related list settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80465e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80465e68 ">To add a related list for non-profiled attendees:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80465e68 ">Life Science Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Prerequisite:

- Create the picklist value in the Managed Event Participant object’s Participant Type field that represents non-profiled participants.

## Create the Related List for Non-Profiled Attendees

To enable users to quickly add participants who don’t have a record in the system, configure the write-in’s related list settings on the Managed Event record page.

1. From the App Launcher, find and select **Managed Events**.
2. Select a record.
3. From the top-right corner of the page, click ![Gear](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_gear.png), and then select **Edit Page**.
4. Go to the Attendees tab.
5. In the searchbox, find and select the Related List-Life Sciences custom component.
6. Move the component onto the Attendees tab.
7. In the properties pane, add the following information for the Non-Profiled section.
    1. In Object API Name, enter MngEventParticipant.
    2. In Field Set API Name, enter the API name of the custom field set you created for adding experts, such as, lsc4ce\_\_Add\_Non\_Profiled\_Participants.
    3. In Label API Name, enter Non-Profiled Attendees.
    4. Add an icon, such as standard:contact.
        
        To view the standard icon options, see [Icon Library](https://www.lightningdesignsystem.com/2e1ef8501/p/83309d-icons).
    5. In Action Handler API Name, enter MngEventNonProfiledUpdateDeleteHandler.
    6. In Where Clause, enter MngEventId='{recordId}' AND EventMgmtParticipantType.StandardType='NonProfiledAttendee' AND MngEventParticipant.RecordType.DeveloperName = 'NonProfiledRecordType'.
        
        Replace NonProfiledRecordType with the developer name of the record type for non-profiled participants.
    7. In New Action Handler API Name, enter AddNonProfiledAttendee.
    8. In New Action Record Types, enter the developer name of the Managed Event Participant record type you created for the non-profiled participant, such as NonProfiledRecordType.
    9. In Relationship Field API Name, enter MngEvent.MngEventParticipantId.
    10. In View All Component API Name, enter StandardViewAll.
    11. Select **Show record count**.
    12. Save and activate your changes.

#### See Also

- [Configure Org-Wide Settings for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_org_wide_settings.htm&release=264.0.0&type=5 "Configure the Admin Console settings, such as transaction and logistics rules, that apply universally in your Salesforce org.")
- [Create Related Lists for Life Sciences](https://help.salesforce.com/s/articleView?id=ind.lsc_related_lists_set_up.htm&release=264.0.0&type=5 "Add a Life Sciences Customer Engagement related list to the page layout for Life Sciences objects, standard Salesforce objects, and custom objects. The related list appears in Life Sciences Cloud on desktop and in the mobile app.")
- [Post-Event Tasks](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_post_event_tasks.htm&release=264.0.0&type=5 "After the event has concluded, it’s time to complete the close-out tasks. Record the actual expenses incurred during the event, and allocate the expenses to the participants. Enter the details of the attendees who don’t have an existing record in the system. Finally, launch a survey to provide your feedback for the event.")