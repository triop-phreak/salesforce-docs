---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84036cb991bf6db54be7765073a8e3de76099812d542541cd5213b5540f0c9b9
title: Create Service Territories in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_create_service_territories.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_create_service_territories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 367f93668f228af8490438b2eaec6cf8d3f90752a85bed1031a6f4f31cf72a68
description: Create service territories to organize your service resources and ensure that the service resources are assigned to appointments near their home branch.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Create Service Territories in Salesforce Scheduler

Create service territories to organize your service resources and ensure that the service resources are assigned to appointments near their home branch.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60935e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60935e66 ">To view the Service Territories tab and service territories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60935e66 ">Read on service territories</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60935e66 ">To create or clone service territories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60935e66 ">Create on service territories</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60935e66 ">To edit service territories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60935e66 ">Edit on service territories</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60935e66 ">To delete service territories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60935e66 ">Delete on service territories</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60935e66 ">To view service territory locations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60935e66 ">Read on service territories</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60935e66 ">To create, update, or delete service territory locations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60935e66 ">Edit on service territories</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60935e66 ">To view service territory members:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60935e66 ">Read on service territories</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60935e66 ">To create, update, or delete service territory members:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60935e66 ">Edit on service territories</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60935e66 ">To assign operating hours to service territories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60935e66 ">Edit on service territories</td>

          </tr>
        </tbody>
      </table>

Service territories typically represent geographical areas where your resources work. However, you can create functional territories, such as loan processing or account onboarding. You can also organize service territories into hierarchies.

Associate each service territory (location) to a work type (appointment template) via a service territory work type. This ensures that each template is associated with the appropriate branch.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_tip.png)

Tip If you build a hierarchy of service territories, create the highest-level territories first. A hierarchy of service territories can have up to 10,000 territories.

1. On the Service Territories tab, click **New**.
2. Enter a name and description for your territory, such as a branch location.
3. Select **Active** to be able to add members to the territory or associate it with appointments.
4. Enter an address.
    
    This address is the location of the appointment as used in the location search in the appointment flow.
5. If your territory is part of a larger territory, select a parent territory if necessary.
6. Select operating hours for the territory, which indicate when appointments within the territory take place.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_important.png)
    
    Important When you use Shift Management, service territory’s operating hours are used only if you select the Use service territory’s operating hours with shifts scheduling policy. For more information, see [Define Shift Rules in Scheduling Policy](https://help.salesforce.com/s/articleView?id=platform.ls_use_shifts_to_determine_time_slots.htm&release=264.0.0&type=5 "To use shifts instead of the service territory member’s operating hours when determining available time slots, enable shift-specific rules in the scheduling policy.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note Select a set of operating hours without any concurrent time slots. Any concurrent time slots in the service territory’s operating hours aren’t available for selection during appointment scheduling. Only the concurrent time slots in the service territory member’s operating hours are available.
7. Save your changes.
8. To assign resources to your territory, use the Service Territory Members related list or click **Assign Service Resources**.
    
    Service territory members are resources who are available to work within the territory. If you haven’t created resources yet, you can also define a resource’s territories from the resource’s detail page.
    
    Resources use their territory’s operating hours by default, but you can define different hours for resources.
    
    When you add a member, indicate whether the territory is the member’s primary or secondary territory. The primary territory is typically the territory where they work most often—for instance, near their home branch—while secondary territories are territories where they can be assigned to appointments if needed. A resource can have only one primary territory for a date range. There’s no restriction on the number of secondary territories for the resource.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_example.png)

Example

Create a hierarchy of territories to represent the areas where your team works in California. Include a top-level territory named California, three child territories named Northern California, Central California, and Southern California, and a series of third-level territories corresponding to California counties. Assign resources to each county territory to indicate who is available to work in that county.

Salesforce Scheduler uses coordinates to show service territories when users create appointments. The Geocodes for Service Territory Address data integration rule generates coordinates (latitude and longitude) based on the service territory address. To view the coordinates for service territories:

- Click the Setup icon, and then select **Developer Console**.
- In Query Editor, enter `SELECT Name,Latitude,Longitude from ServiceTerritory`.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note To view the latest data, click **Refresh Grid**.
- Click **Execute**.

If coordinates don’t appear, confirm that the data integration rule is active. Then, update the address fields of the service territory so that the data integration rule generates the coordinates.