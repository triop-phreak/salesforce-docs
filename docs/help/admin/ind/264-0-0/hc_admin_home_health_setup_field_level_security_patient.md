---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b37659c8d0a2bc9b04d6eb63d4485d2da876508963224c0d4be8a99ae43ba6a
title: Update the Field-Level Security Permissions for Patients
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_setup_field_level_security_patient.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_setup_field_level_security_patient.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3dea2bdf2c8f4bff835d9e668442f732bf519a9053ee3762f87a95ea6f6a6509
description: To help your patients easily view and manage home healthcare details on the Home Health patient portal, clone the Home Health Patient permission set and enable field level access for the required fields.
products:
  - Health
release: "264"
---
# Update the Field-Level Security Permissions for Patients

To help your patients easily view and manage home healthcare details on the Home Health patient portal, clone the Home Health Patient permission set and enable field level access for the required fields.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d197751e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197751e62 ">To clone and update permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197751e62 ">
              <p style="margin-bottom:0;">Manage Profiles and Permission Sets</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Click **Clone** next to the Home Health Patient permission set.
3. Enter a name, an API name, and a description for the cloned permission set.
4. Save your changes.
5. On the Permission Sets page, select the cloned permission set, and go to Object Settings.
6. Go to each object mentioned in [Field Level Access for Patients](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_patient_field_level_security.htm&type=5&language=en_US) and enable the mentioned access.
7. Save your changes.
8. To assign the cloned permission set to care coordinators, go to Manage Assignments, and click **Add Assignments**.
9. Select the relevant users, and click **Assign**.
10. Click **Done**.

Your patients can now manage their home visits.

- **[Field-Level Access for Patients](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_patient_field_level_security.htm&release=264.0.0&type=5)**  
    Enable the field level access for these fields when you set up the permissions for your patients.