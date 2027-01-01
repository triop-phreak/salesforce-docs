---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5975b6e25738eed29943e8c4e6e3940802cded4bb2fe57af102008dcf8b1bea
title: Event Logistics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_event_logistics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_event_logistics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e17442db1c4bb5d85f90fde4119ef974c5fa5b57bedd3de7a899596fd13052b
description: Define the assets that facilitate the smooth orchestration of an event. Event logistics includes services that ensure that participants have access to the information and tools they require to attend an event, such as event venue, conference rooms, speakers, and technicians.
products:
  - Life Sciences
release: "264"
---
# Event Logistics

Define the assets that facilitate the smooth orchestration of an event. Event logistics includes services that ensure that participants have access to the information and tools they require to attend an event, such as event venue, conference rooms, speakers, and technicians.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116341e64">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116341e64 ">To create managed event resources and managed event resource preferences:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116341e64 ">
            <p>Life Sciences Field Sales Representative permission set</p>
            <p>AND</p>
            <p style="margin-bottom:0;"> Life Sciences Core permission set</p>
          </td>

        </tr>
      </tbody>
    </table>

Managed event resources represent the primary choice of the logistical provider for an event resource. Resources can be of different types, such as:

- venue locations, like hotels or hospitals;
- equipment to run the event, such as projectors and audiovisual tools;
- supplies for the event, like notepads and markers;
- catering services and refreshments.

Managed Event Resource Preferences is a child of the Managed Event Resource object and it represents alternate resource options. For example, for a managed event resource called Hotel Astro California, multiple managed event resource preferences can exist, such as Hotel Astro San Diego and Hotel Astro San Jose.

The Status fields of a Managed Event Resource object and the Managed Event Resource Preference object indicate whether the location is confirmed for an event. When the user confirms the status of a Managed Event Resource record or a Managed Event Resource Preference record, the event’s location is stamped with the address and location of the selected resource or the resource preference.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note An event can happen either in a hospital or at a physical location, but not in both of these types of places.

## Prerequisites

- Activate the following trigger handlers:
    - MngEventResourceValidationHandler
    - MngEventResourceLocationHandler
    - MngEventResourcePrefLocationHandler
- Define the following event logistic configurations in the profile-level settings for field events:
    - Venue Resource Type
    - Healthcare Organization Resource Type
    - Managed Event Resource Confirmed Status
    - Managed Event Resource Preference Confirmed Status
- Create dynamic enum values for event resources.
    - Managed Event Resource’s Resource Type field and Status field
    - Managed Event Resource Preference’s Resource Type field and Status field.

#### See Also

- [Set Up an Event](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_set_up_event.htm&release=264.0.0&type=5 "Draft an event plan, along with its associated records, such as compliance requirements, subject assignment rules, and event resources.")
- [Post-Approval Tasks](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_post_approval_tasks.htm&release=264.0.0&type=5 "After your manager approves your plan, add the estimated expense for the event and finalize the logistics provider. Then, send out invites to attendees. Monitor their responses and update their record statuses accordingly.")