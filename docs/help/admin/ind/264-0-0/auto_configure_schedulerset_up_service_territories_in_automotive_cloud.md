---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ad313e306c601c8de51d37d956d490350b01817f099d3a53ece1756c2ad4286
title: Set Up Service Territories in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_configure_schedulerset_up_service_territories_in_automotive_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_configure_schedulerset_up_service_territories_in_automotive_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b62b2a2bedf28259e1e5d597d8050bf45cd4f36c0387f6851d9f2d460d40a973
description: A service territory represents a dealer’s location where the service resources work. For example, create a parent territory named California, and three child territories named Northern California Neo Showroom, Central California Neo Showroom, and Southern California Neo Showroom. You can then organize your workforce by assigning resources to each territory to indicate who is available to work in that dealer location. You can also associate asset-type service resources such as the showroom cars used for test drives to a territory. Also associate work types with a service territory to standardize the types of jobs performed at that location. For example, add the General Vehicle Checkup work type to the Southern California Neo Showroom territory.
products:
  - Automotive
release: "264"
---
# Set Up Service Territories in Automotive Cloud

A service territory represents a dealer’s location where the service resources work. For example, create a parent territory named California, and three child territories named Northern California Neo Showroom, Central California Neo Showroom, and Southern California Neo Showroom. You can then organize your workforce by assigning resources to each territory to indicate who is available to work in that dealer location. You can also associate asset-type service resources such as the showroom cars used for test drives to a territory. Also associate work types with a service territory to standardize the types of jobs performed at that location. For example, add the General Vehicle Checkup work type to the Southern California Neo Showroom territory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98161e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98161e63 ">To create a service territory:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98161e63 ">Create access on Service Territory</td>

          </tr>
        </tbody>
      </table>

1. To create a service territory, follow these steps:
    1. In the Salesforce Scheduler Setup app, on the Service Territories tab, click **New**.
    2. Enter a name for your territory, such as New York.
    3. Enter a description.
    4. To add members to the territory or associate it with appointments, select **Active**.
    5. Enter an address. This address is used in the location search in the appointment flow.
    6. If your territory is part of a larger territory, select a parent territory if necessary.
    7. For Operating Hours, select active operating hours for this territory.
    8. Click **Save**.
2. To assign service resources to the service territory, follow these steps:
    1. Go to the Related tab of a service territory.
    2. Click **New** on the Service Territory Members related list and add one resource at a time, or click **Assign Service Resources** and add multiple resources.
    3. Click the plus icon beside all relevant resources and click **Next**.
        
        If you want to schedule test drives for this territory, select both Asset and Technician type of service resources.
    4. For each of the service resources that you selected, select a territory type. The default is primary.
    5. Optionally, set start and end dates for any or all of the specified service resources.
    6. Click **Save**.
3. To assign work types to the service territory, follow these steps:
    1. Go to the Related tab of a service territory.
    2. Click **New** on the Service Territory Work Types related list and link an existing work type with the territory.
    3. Click **Save**.
4. To edit operating hours and holidays associated with the territory, follow these steps:
    1. On the Operating Hours card on the service territory record page, click **Edit**.
    2. Edit the name or time zone of the related operating hours record.
    3. Edit the day, start time, or end time in the Set Service Appointment Windows section.
    4. Click **Add Row** if you want to add another day and time slot.
    5. Click **Save**.
    6. On the Operating Hours card on the service territory record page, click **New** for Upcoming Holidays.
    7. Search for and select a holiday.
    8. Click **Save**.
    9. If you want to view the complete list of holidays (upcoming and elapsed), click **View All**.
    10. Click **Save**.