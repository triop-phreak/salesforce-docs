---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 944f430fdf7f672dc50e0842cd3755c3bac381b0ab980172d2397d716c2208a2
title: Create Permission Sets for Appointment Assistant Contactless Signature
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_appointment_assistant_cs_create_perm_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_cs_create_perm_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b188d784299fe6199e812180c734ba8bbeca43a08c0503f8edc7b9ab24f6f3d
description: You can use this permission set for the Field Service mobile workers and the Field Service admins. For Appointment Assistant Contactless Signature, each mobile worker needs the Field Service Appointment Assistant permission set license to share the service report with the customer.
products:
  - Field Service
release: "264"
---
# Create Permission Sets for Appointment Assistant Contactless Signature

You can use this permission set for the Field Service mobile workers and the Field Service admins. For Appointment Assistant Contactless Signature, each mobile worker needs the Field Service Appointment Assistant permission set license to share the service report with the customer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service Appointment Assistant managed package and permission set license are required.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15294e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15294e78 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15294e78 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Permission Sets**.
2. Create the permission set.
    1. Click **New**.
    2. For Label, enter the name of the permission set, for example, Appointment Assistant.
    3. Click the API Name field to populate it.
    4. For License, select **Field Service Appointment Assistant**.
        
        ![The Permissions Sets page is opened.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_aa_2_permission_sets.png)
        
        The Field Service Appointment Assistant license is an add-on license. If the license isn’t available for selection, ask your account executive for help.
    5. Save the permission set.
3. Enable the permission set.
    1. Open the Appointment Assistant permission set that you created.
    2. In System, click **System Permissions**.
    3. Click **Edit**, and enable the Field Service Appointment Assistant permission.
        
        ![The Permissions Sets page is opened.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_aa_3_system_permissions.png)
    4. Save your changes.
4. Assign the permission set to each mobile worker.