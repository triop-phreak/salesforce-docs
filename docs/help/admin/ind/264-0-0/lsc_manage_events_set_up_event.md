---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d15f8fbddb03857d1bc743f5226083cb6bffc99faf7bf8d28dcc6f07e0f47f6
title: Set Up an Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_manage_events_set_up_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_set_up_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01c45b7aa381eda3133fae329d19b7e29f1b27d5b1328de8b8ce318bb40aca2a
description: Draft an event plan, along with its associated records, such as compliance requirements, subject assignment rules, and event resources.
products:
  - Life Sciences
release: "264"
---
# Set Up an Event

Draft an event plan, along with its associated records, such as compliance requirements, subject assignment rules, and event resources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121991e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121991e68 ">To create an event, accept compliance statements, and assign a subject:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121991e68 ">
              <p>Life Sciences Field Sales Representative permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;"> Life Sciences Core permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

## Create a Managed Event

Create a managed event from the Managed Events tab or directly from your calendar.

When users create the managed event, the compliance statements get added to the event automatically. Only the organizer and coordinator of an event can select the compliance statements added to the event.

1. Create a managed event.
    1. From the iPad's homepage, go to the Managed Event tab in the top scroll bar, and tap **New**.
    2. Select a record type.
    3. Enter the event name.
        
        The Managed Event Type field is automatically populated in the backend, based on the record type-event type mappings configured by your admin. See [Configure Event Type-Record Type Mappings](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_event_type_mappings.htm&release=264.0.0&type=5 "Streamline event workflows by mapping managed event record types to managed event types. When users select a record type during Managed Event record creation, the system automatically populates the Managed Event Type lookup field, eliminating redundant data entry.").
    4. Select a managed event type, such as a speaker event.
    5. Add the start and end dates of the event.
    6. Select the managed event status, such as, Draft.
    7. Select yourself as the primary owner.
        
        If your admin selects Include manager as event approver in the org-wide Admin Console settings, your manager is automatically added as the approver of the event. If the setting is turned off, your manager is added as the coordinator for the event.
    8. Save your changes.
2. Alternatively, create managed events from the calendar. Make sure that the event is within the business hours of the organization.
    1. From the homepage of your mobile device, go to the Planner tab in the top scroll bar.
    2. In the top-right corner of the calendar, click ![Plus](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/workflow_path_add.png), and then select **Managed Events**.
        
        Alternatively, tap a time slot in the calendar to create the event.
    3. Enter a name for the event.
    4. Select a managed event type.
    5. Select the start and end times for the event.
        
        The start and end times are preselected for you if you’re creating the event from the calendar timeslot. This setting calculates the event end time based on the value defined in the Default Managed Event Duration in Minutes field in the profile-level Admin Console settings.
    6. Select a status.
    7. Save your changes.

## Accept Compliance Statements

Review and accept the compliance statements added to your event before proceeding.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Only the organizer or coordinator can accept the compliance statements.

1. From the Managed Event tab in your iPad, select the record for which you want to acknowledge the compliance statements.
2. In the Compliance Statements section, select the checkboxes that require your acknowledgment.

## Assign a Subject to the Event

You can search for and filter the Subject records by using specific Subject fields, defined by your admin in the Admin Console. The product gets auto-assigned based on the subjects or topics assigned to an event.

1. On your iPad, go to the Related tab of the Managed Event record for which you want to add a subject.
2. In the Subject Assignment section, tap **New**.
3. Enter a name for the record.
    
    The Assignment field is automatically populated with the managed event's name.
4. For Subject, in the search bar, enter keywords for the subject you want to assign to an event.
5. To refine your search, tap **Advanced Search**.
6. To filter the search results, tap **Filters**.
7. Select the field and the corresponding value that you want to filter the results with.
    
    For example, in Field, select Compliance Type. In Operator, select In. In Value, select Speaker Bureau. This configuration filters the Subject records to show only the records whose compliance type is Speaker Bureau.
8. Tap **Save**.
9. Tap the record you want to assign as the event’s subject.
10. Save your changes.

## Create a Managed Event Resource

Capture information about the primary choice for a logistics provider, such as a venue, technical equipment, catering services, and supplies needed for the event.

Only resource types that represent the venue and the healthcare (HCO) require location and address information. For resource types like catering services or refreshments, adding location and address information is optional.

The first time a venue or HCO resource is confirmed, the location is stamped onto the Managed Event record.

1. On your iPad, go to the Logistics tab of the Managed Event record for which you want to add a resource.
2. In the Managed Event Resources section, tap **New**.
3. Add a name for the event resource.
4. Select a resource type, such as venue or HCO.
5. To add a venue, do the following steps in the Location and Address section.
    1. In the Selected Location field, tap to select a record for the Account object.
    2. In the Selected Address field, tap to select a record for the Address object.
6. Alternatively, to add an HCO resource type, do the following steps in the Location and Address section.
    1. In the Selected Location field, tap the dropdown to select **Location**, and then select a corresponding Location record.
    2. In the Selected Address field, tap the dropdown to select **Contact Point Address**, and then select a corresponding Contact Point Address record.
7. Save your changes.

## Create a Managed Event Resource Preference

Provide users with the flexibility to choose from a variety of resource options. Configure managed event resource preferences to present options to the user. Associate the managed event resource preference with the parent managed event resource to indicate which resource type the options are for.

1. On your iPad, from the Logistics tab of the Managed Event record, tap the Managed Event Resource record.
2. Go to the Managed Event Resource record's Related tab.
3. In the Managed Event Resource Preference section, tap **New**.
4. Add a name for the resource preference.
5. If needed, add the rank of preference.
6. In Requested Resource, select the ID of the related resource.
7. To add a venue, do the following steps in the Location and Address section.
    1. In the Selected Location field, tap to select a record for the Account object.
    2. In the Selected Address field, tap to select a record for the Address object.
8. Alternatively, to add an HCO resource type, do the following steps in the Location and Address section.
    1. In the Selected Location field, tap the dropdown to select **Location**, and then select a corresponding Location record.
    2. In the Selected Address field, tap the dropdown to select **Contact Point Address**, and then select a corresponding Contact Point Address record.
9. Save your changes.

#### See Also

- [How Event Management Works](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_how_event_management_works.htm&release=264.0.0&type=5 "Event Management enables admins to coordinate multiple participant types, enforce compliance, and track financial spend — all within a configurable workflow framework. Find out more about how each component works.")
- [Compliance Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_compliance_management.htm&release=264.0.0&type=5 "Provide event organizers with quick access to organizational policies and regulatory requirements concerning an event. Configure compliance statements that provide regulatory guidance and require acknowledgment before the organizer can proceed with the event. Organizers can affirm their understanding and capture their acknowledgment from within the event workflow itself.")
- [Event Subject Assignment](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_subject_assignment.htm&release=264.0.0&type=5 "Link topics and products to managed events to drive expert eligibility checks, enforce subject compliance, and automatically generate the associated Managed Event Products records.")
- [Event Logistics](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_event_logistics.htm&release=264.0.0&type=5 "Define the assets that facilitate the smooth orchestration of an event. Event logistics includes services that ensure that participants have access to the information and tools they require to attend an event, such as event venue, conference rooms, speakers, and technicians.")