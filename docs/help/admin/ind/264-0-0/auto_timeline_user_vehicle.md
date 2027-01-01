---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd92657abade07a0dcd8ad0d7e8dbd0b36d5f22c485e75f27cd3474c6e40f862
title: Add and Edit Timeline Records on Vehicle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_timeline_user_vehicle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_timeline_user_vehicle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95e92079ef8189e85bbab16201bb50cc988fe30f065aabfd990786e62aadda8e
description: View records and key activities associated with a vehicle on a Timeline. You can add and edit records without losing the context of the vehicle and you can sort and filter past and upcoming events by time and event type. You can also switch between multiple timelines. You can view up to 2000 records on a single timeline.
products:
  - Automotive
release: "264"
---
# Add and Edit Timeline Records on Vehicle

View records and key activities associated with a vehicle on a Timeline. You can add and edit records without losing the context of the vehicle and you can sort and filter past and upcoming events by time and event type. You can also switch between multiple timelines. You can view up to 2000 records on a single timeline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114292e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114292e63 ">To use Timeline:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114292e63 ">Automotive Foundation User permission set.</td>

          </tr>
        </tbody>
      </table>

Make sure your admin has added the Timeline component to the Vehicle page layout that’s assigned to you.

1. Open a Vehicle record.
2. Click the **Timeline** component.
3. To create a record, click **New** and select the event or record type.
4. View the following information:
    - Timeline name along with a picker that allows you to switch between timelines.
    - Name of a record along with other information such as the created date, status, and other fields that the admin configured.
    - Segments that divide the records into past, current, and upcoming records.Party Relationship Groups
5. To get a more detailed view of an event or record, expand the event or record.
6. To add or remove event types from your view, use the Event Type filter.
7. To view events from a broader or narrower range of dates, use the Date Range filter.
8. Click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_dropdown.png) to edit, delete, or clone records.
    
    The actions depend on how the admin has configured the timeline.

![Timeline on a Vehicle record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_vehicle_timeline_records_on_vehicle.png)

#### See Also

- [_Salesforce Help_: Configure Timelines for Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_configure_vehicle_timeline_parent.htm&release=264.0.0&type=5 "Track key events and activities related to a vehicle with the Timeline component on a Vehicle record page. A user can get information about upcoming, past, and current activities related to a vehicle from one timeline. Timeline eliminates the necessity of searching for information in multiple places by showing a vehicle’s entire activity history in one place. Customize the timeline as per your company’s requirements and ensure that each user finds the most relevant and useful information.")