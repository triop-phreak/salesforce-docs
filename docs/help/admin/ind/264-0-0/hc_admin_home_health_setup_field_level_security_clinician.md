---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0d66cf3b0edc7effe43ddc4d3ef9954f2625a20c1410e4fa7beedb8efc8e305
title: Update the Field-Level Security Permissions for Clinicians, Caregivers, and Schedulers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_setup_field_level_security_clinician.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_setup_field_level_security_clinician.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29a6c0c4856351908ec1381daf63260890a5ac8047166a7858cfe100f66eca90
description: To help your clinicians, caregivers, and schedulers easily manage patient home visits, clone the Home Health Clinician, Home Health Caregiver, and Manage Home Health permission sets, and enable the field level access for the required fields.
products:
  - Health
release: "264"
---
# Update the Field-Level Security Permissions for Clinicians, Caregivers, and Schedulers

To help your clinicians, caregivers, and schedulers easily manage patient home visits, clone the Home Health Clinician, Home Health Caregiver, and Manage Home Health permission sets, and enable the field level access for the required fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on
                license
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71606e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71606e62 ">To clone and update permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71606e62 ">
              <p style="margin-bottom:0;">Manage Profiles and Permission Sets</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Click **Clone** next to the Home Health Clinician permission set.
3. Enter a name, an API name, and a description for the cloned permission set.
4. Save your changes.
5. On the Permission Sets page, select the cloned permission set, and go to Object Settings.
6. Go to each object mentioned in [Access for Clinicians](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_clinician_field_level_security.htm&type=5&language=en_US) and enable View All access for the object and Read access for the specified fields.
7. Save your changes.
8. To assign the cloned permission set to clinicians, go to **Manage Assignments**, and click **Add Assignments**.
9. Select the relevant users, and click **Assign**.
10. Click **Done**.
11. Similarly, clone the Home Health Caregiver and Manage Home Health permission sets and enable the [field level access](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_clinician_field_level_security.htm&type=5&language=en_US).

Your clinicians, caregivers, and schedulers now have the required permissions to manage patient home visits.

- **[Field-Level Access for Clinicians, Caregivers, and Schedulers](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_clinician_field_level_security.htm&release=264.0.0&type=5)**  
    Enable the field level access for these fields when you set up the permissions for your clinicians, caregivers, and schedulers.