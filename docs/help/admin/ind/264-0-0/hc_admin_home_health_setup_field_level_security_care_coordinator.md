---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4362e28e3e6f7f6f76d251299e4850eb435ec9551f7a4db1db813db2cf71d4c
title: Update the Field-Level Security Permissions for Care Coordinators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_setup_field_level_security_care_coordinator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_setup_field_level_security_care_coordinator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc46dc78457c05c7ff749b7d45bda56f4afa0604edcabfaed86674a0960564fd
description: To help your care coordinators easily manage quoting and budgeting, clone the Home Health Quote permission set and enable field level access for the required fields.
products:
  - Health
release: "264"
---
# Update the Field-Level Security Permissions for Care Coordinators

To help your care coordinators easily manage quoting and budgeting, clone the Home Health Quote permission set and enable field level access for the required fields.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d224621e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d224621e62 ">To clone and update permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d224621e62 ">
              <p style="margin-bottom:0;">Manage Profiles and Permission Sets</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Click **Clone** next to the Home Health Quote permission set.
3. Enter a name, an API name, and a description for the cloned permission set.
4. Save your changes.
5. On the Permission Sets page, select the cloned permission set, and go to Object Settings.
6. Go to these objects and enable Read access for these fields.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d224621e146">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d224621e149">Field</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224621e146 ">Attribute Adjustment Condition</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d224621e149 ">
                  <p>Boolean Value</p>
                  <p>Date Time Value</p>
                  <p>Date Value</p>
                  <p>Double Value</p>
                  <p>Integer Value</p>
                  <p style="margin-bottom:0;">String Value</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224621e146 ">Revenue Transaction Error Log</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d224621e149 ">
                  <p>Category</p>
                  <p style="margin-bottom:0;">Related Record</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224621e146 ">Product Classification Attribute</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d224621e149 ">Overridden Inherited Attribute</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224621e146 ">Quote</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d224621e149 ">
                  <p>Account for Quote</p>
                  <p>Bill To</p>
                  <p>Calculation Status</p>
                  <p>End Date</p>
                  <p>Grand Total</p>
                  <p>Ship To</p>
                  <p>Status</p>
                  <p style="margin-bottom:0;">Validation Result</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224621e146 ">Quote Line Item</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d224621e149 ">Quote Action</td>

              </tr>
            </tbody>
          </table>
7. Go to these objects and enable the View All access.
    - Clinical Encounter
    - Health Condition
    - Medication Request
    - Allergy Intolerances
    - Patient Immunization
    - Patient Medical Procedure
8. Save your changes.
9. To assign the cloned permission set to care coordinators, go to Manage Assignments, and click **Add Assignments**.
10. Select the relevant users, and click **Assign**.
11. Click **Done**.

Your care coordinators can now manage quoting and budgeting for patient home visits.