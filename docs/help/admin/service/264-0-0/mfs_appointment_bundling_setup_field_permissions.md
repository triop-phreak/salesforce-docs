---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fe6c46bf5e7e6a7f85233bb4bf50cfc0b7af28f38fa5b278c6982fefe46d254
title: Add Field Permissions for Mobile Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_appointment_bundling_setup_field_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_appointment_bundling_setup_field_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 233f9abbf26195c8a0ba56648dd3133bfde07b93ed510ba31067e2c97ada4a97
description: Give mobile users read access to fields on the Service Appointment object.
products:
  - Field Service
release: "264"
---
# Add Field Permissions for Mobile Users

Give mobile users read access to fields on the Service Appointment object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d168339e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d168339e75 ">To add field permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d168339e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Permission Sets**.
2. Open the permission set used for mobile users.
3. From Apps, click **Object Settings**.
4. Open the **Service Appointments** object.
5. Click **Edit**.
6. Give Read access to the **Bundle**, **Bundle Member**, and **Related Bundle** fields.
7. Save your changes.