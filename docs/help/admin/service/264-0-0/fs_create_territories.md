---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2b5b80da74dde63cfaaefcc032a7c595d9332e719ee1605f4a83ab0f682d3e7
title: Create Service Territories for Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_create_territories.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_create_territories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 478b9c4535964dc83cc7d8c3b5e33ba5d2e38be7b1e687ba0120a67a340f1960
description: Organize your field service workforce by creating service territories from Guided Setup or from the Service Territories tab. Tailor these territories to represent geographic regions—such as cities, counties, or neighborhoods—or functional areas such as field sales and field service, depending on your business needs. For utility customers, service territories can include specific business units such as Gas or Electric. The territory location is stored in the address section. If you plan to build out a hierarchy of service territories, create the highest-level territories first.
products:
  - Field Service
release: "264"
---
# Create Service Territories for Field Service

Organize your field service workforce by creating service territories from Guided Setup or from the Service Territories tab. Tailor these territories to represent geographic regions—such as cities, counties, or neighborhoods—or functional areas such as field sales and field service, depending on your business needs. For utility customers, service territories can include specific business units such as Gas or Electric. The territory location is stored in the address section. If you plan to build out a hierarchy of service territories, create the highest-level territories first.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100459e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100459e72 ">To create service territories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100459e72 ">Create on service territories</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100459e72 ">To view service territories and the Service Territories tab:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100459e72 ">Read on service territories</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100459e72 ">To edit service territories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100459e72 ">Edit on service territories</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100459e72 ">To delete service territories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100459e72 ">Delete on service territories</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100459e72 ">To view service territory locations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100459e72 ">Read on service territories</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100459e72 ">To create, update, or delete service territory locations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100459e72 ">Edit on service territories</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100459e72 ">To view service territory members:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100459e72 ">Read on service territories</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100459e72 ">To create, update, or delete service territory members:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100459e72 ">Edit on service territories</td>

          </tr>
        </tbody>
      </table>

Before you start, make a list of the territories you want to create and who works in each territory. To keep scheduling straightforward, try to create territories with no more than 50 mobile workers assigned to them. Review Guidelines for Creating Service Territories for Field Service.

You can organize service territories into hierarchies of up to 10,000 territories. We recommend creating the highest-level territories first. For example, create a San Francisco Bay Area territory with four child territories: Peninsula, North Bay, South Bay, and East Bay.

If the Field Service managed package is installed, use Guided Setup to quickly create your service territories.

1. From the App Launcher, find and open the **Field Service Admin** app, and then click the **Field Service Settings** tab.
2. Click **Go to Guided Setup**. When you launch guided setup, your Field Service permission sets are scanned to make sure that they’re up-to-date. You see a message if you’re missing a necessary permission.
3. Click **Create Service Territories**.
4. Create your territories one by one. Click a territory name to update its name, operating hours, address, and travel time buffer.
5. Operating hours indicate the working hours of mobile workers in the territory. Territory members use these hours unless different hours are specified on their service territory member records. Use the lookup to select existing operating hours, or click **New Operating Hours** to create your own.
    
    To create more complex or varying time slots, save your new operating hours and click Open Operating Hours Record below the Operating Hours field. Then, customize your time slots in the Time Slots related list.
    
    To avoid issues with appointment booking, always specify a time zone on your operating hours.
6. To account for activities other than driving, such as unloading technical gear, walking time in a building complex, or finding parking, define a travel time buffer. Valid values are 0 to 120 minutes. When an appointment in this territory is scheduled, or when the schedule changes, the buffer is added to the estimated travel time of the assigned resource. Defining a value for a territory overrides the travel time buffer you define [when setting up routing](https://help.salesforce.com/s/articleView?id=service.pfs_streetlevelrouting.htm&release=264.0.0&type=5 "Salesforce Field Service routing calculates travel times to determine the best route for mobile workers traveling to service appointments. This way, your team can work efficiently and maintain service levels. Accurate routing is essential for optimal scheduling because it provides more accurate travel time predictions so that mobile workers can complete more jobs in less time. This improved accuracy reduces travel costs and improves customer satisfaction by ensuring timely arrivals.").
    
    ![The Travel Time Buffer field in Field Service Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/travel_time_buffer.png)
    
    Travel time buffers are available only when you’re using Enhanced Scheduling and Optimization.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note The buffer doesn’t affect:
    
    - Consecutive appointments that don’t have travel times, including appointments that are offsite or at the same site.
    - Estimated travel times of capacity-based resources.
7. Drag territories within the list to create a hierarchy.
8. To update additional [fields](https://help.salesforce.com/s/articleView?id=service.fs_territory_fields.htm&release=264.0.0&type=5 "Service territories, service territory members, and service territory locations have these fields. Sometimes fields aren’t visible or editable depending on your page layout and field-level security settings.") on a service territory or attach files, select the territory name and click **Open Service Territory Record**.

If the managed package isn’t installed, create and manage service territories from the Service Territories tab.

- **[Guidelines for Creating Service Territories for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_territory_guidelines.htm&release=264.0.0&type=5)**  
    Learn how to use service territories to track where your field service team works and to organize your field workforce.

#### See Also

- [Service Territory Fields for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_territory_fields.htm&release=264.0.0&type=5 "Service territories, service territory members, and service territory locations have these fields. Sometimes fields aren’t visible or editable depending on your page layout and field-level security settings.")
- [Guidelines for Creating Service Territories for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_territory_guidelines.htm&type=5&language=en_US)