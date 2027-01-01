---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d065676eb9c023849b0f0136a72c503c6ad5eedae5f3960c86aed9d899409a5
title: Understand Schedule Tab Details for Visits and Interactions in Workforce Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_mobile_config_schedule_list_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_mobile_config_schedule_list_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2503c099394f6b13c97a2b6382c0bf4cbb7d795d54146996efbfaf35f31c8a0
description: Review information about the Schedule tab and compact layout before you set it up. This layout option lets your mobile workers see visit and interaction fields on the Schedule tab. Workers can scan a mixed day of field visits and on-site appointments and see who they’re meeting, where, and what kind of work before they open a record.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Understand Schedule Tab Details for Visits and Interactions in Workforce Scheduling

Review information about the Schedule tab and compact layout before you set it up. This layout option lets your mobile workers see visit and interaction fields on the Schedule tab. Workers can scan a mixed day of field visits and on-site appointments and see who they’re meeting, where, and what kind of work before they open a record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Considerations and Limitations

- The primary compact layout sets the Schedule tab details for visits and interactions in orgs that use Workforce Scheduling. Orgs that don't use Workforce Scheduling continue to use the service appointment list view or search layout.
- The schedule list stays in chronological order by the service appointment's **Scheduled Start** field. Mobile workers filter the list with the date picker. The service appointment list view still controls which service appointments are included. Linking a visit or an interaction doesn't add a separate list or change that filter.
- When a mobile worker taps a visit or an interaction, the Field Service mobile app opens the guided experience when one is configured. Otherwise, the app opens that record's **Details** and **Related** tabs. When a mobile worker taps a service appointment that isn't linked to a visit or an interaction, the app opens the parent work order or work order line item.
- On the schedule item's actions menu, record details and record edit open the related visit or interaction. Call and text actions use the contact on the service appointment. Directions use the service appointment address. A status change updates the service appointment.
- Resource absences continue to appear when **Display Resource Absences in the Schedule page** is turned on in Field Service Mobile Settings.
- Appointment bundling isn't supported for visits or interactions.

## Set Up Schedule Tab Details for Visits and Interactions

Configure the primary compact layout on the Schedule tab so mobile workers see who they're meeting, where, and what kind of work before they open a record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28419e157">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28419e157 ">To create and assign compact layouts:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28419e157 ">Customize Application</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28419e157 ">To give mobile workers access to the fields on the layout:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28419e157 ">Manage Profiles and Permission Sets</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28419e157 ">To turn on Workforce Scheduling:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28419e157 ">Workforce Scheduling Admin</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28419e157 ">To turn on field scheduling:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28419e157 ">Workforce Scheduling Admin</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28419e157 ">To turn on on-site scheduling:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28419e157 ">Workforce Scheduling Admin</td>

              </tr>
            </tbody>
          </table>

Before you begin, turn on [Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_set_up_workforce_scheduling.htm&release=264.0.0&type=5 "Turn on Workforce Scheduling, configure how it schedules work, and build the business data that scheduling depends on.") and [field scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_enable_field_scheduling.htm&release=264.0.0&type=5 "Make field scheduling available across your org and set the options that shape appointments requiring worker travel to constituent locations, such as homes, businesses, or inspection sites."). For interactions, also turn on [on-site scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_enable_on_site_scheduling.htm&release=264.0.0&type=5 "Make on-site scheduling available across your org and set the options that shape appointments at your branches."). To use the Field Service mobile app, users need the Field Service Mobile user license. See [Give Mobile Workers Access to the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_worker_access.htm&release=264.0.0&type=5 "Assign Workforce Scheduling and Field Service Mobile licenses and permissions so workers can view work, get scheduled, and log in.").

1. From Setup, in the Quick Find box, go to Object Manager, and then select **Visit**.
2. Select **Compact Layouts**.
3. Create a compact layout, or edit the layout you want mobile workers to see.
4. Add the field you want as the title of each schedule.
5. Add up to three more fields for the body of the item. Put the fields in the order you want them to appear.
6. Save the layout.
7. Select **Compact Layout Assignment,** and then select **Edit the assignment.**
8. For each visit record type, select this layout as the primary compact layout.
9. Save your changes.
10. Assign a layout to every record type your mobile workers use. The Field Service mobile app uses the primary compact layout assigned to that visit’s record type.
11. Repeat these steps for Interaction.
12. If mobile workers also see service appointments that aren’t linked to a visit or an interaction, repeat the steps for Service Appointment.
    
    Service appointments that aren’t linked to a visit or an interaction keep the Schedule tab setup in the Field Service Mobile App. Don’t assign a service appointment with a compact layout for those rows.

#### See Also

- [Find Object Management Settings](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt.htm&type=5&language=en_US)
- [Set Up the Schedule Tab in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_schedule_list.htm&type=5&language=en_US)