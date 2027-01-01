---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2173b4e978ff2a0a2efca816e573e02da3ed271b8e99457ad3367c6dc5f2466f
title: Assign a Permission Set for Appointment Assistant Real-Time Location
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_appointment_assistant_create_perm_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_create_perm_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75fe81b9f5009967e86fbd387f54608d02ba1dae3c7a14f705ece6ffb2c0551b
description: You can use this permission set for the Field Service mobile workers and the Field Service admins. For Appointment Assistant Real-Time Location, each mobile worker needs the Appointment Assistant license to share their location with customers when they’re on their way to the appointment.
products:
  - Field Service
release: "264"
---
# Assign a Permission Set for Appointment Assistant Real-Time Location

You can use this permission set for the Field Service mobile workers and the Field Service admins. For Appointment Assistant Real-Time Location, each mobile worker needs the Appointment Assistant license to share their location with customers when they’re on their way to the appointment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service Appointment Assistant managed package and permission set license are required.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23577e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23577e78 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23577e78 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Permission Sets**.
2. Create a permission set.
    1. Click **New**.
    2. For Label, enter the name of the permission set, for example, Appointment Assistant.
    3. Click the API Name field to populate it.
    4. For License, select **Field Service Appointment Assistant**.
        
        ![The Permissions Sets page is opened.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_aa_2_permission_sets.png)
        
        The Field Service Appointment Assistant license is an add-on license. If the license isn’t available for selection, ask your account executive for help.
3. Save the permission set.
4. Enable the permission set.
    1. From Setup, in the Quick Find box, enter Users, and then select **Permission Sets**.
    2. Open the Appointment Assistant permission set that you created.
    3. In System, click **System Permissions**.
    4. Click **Edit** and enable the Field Service Appointment Assistant permission.
        
        ![The Permissions Sets page is opened.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_aa_3_system_permissions.png)
    5. Save your changes.
5. Assign this permission set to each mobile worker.