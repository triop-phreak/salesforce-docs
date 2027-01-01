---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26fe2ed80661eb05d91115d1da1809e2f45776e63192e85a16fc52c534233c69
title: Map External Fields to Health Cloud for Remote Monitoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_config_care_system_field_mappings_rm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_config_care_system_field_mappings_rm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b00759d2574738fce9338e7ff8d610d51616d59d58b14d7f4ae5abe3f23a418
description: To use APIs to create care observations from external systems, you can map source system fields to Health Cloud target objects and fields.
products:
  - Health
release: "264"
---
# Map External Fields to Health Cloud for Remote Monitoring

To use APIs to create care observations from external systems, you can map source system fields to Health Cloud target objects and fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Care System Field Mapping in the Quick Find box, then select **Care System Field Mapping**.
2. Click **New Care System Field Mapping**.
3. Enter the following:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:34.19280394419385%">
              <col style="width:65.80719605580614%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d189063e100">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d189063e103">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d189063e100 ">
                  <samp class="parmname">Label</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d189063e103 ">The label for this care system field mapping.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d189063e100 ">
                  <samp class="parmname">Name</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d189063e103 ">The unique name used by the API. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d189063e100 ">
                  <samp class="parmname">Source System</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d189063e103 ">
                  <p style="margin-bottom:0;">Name of the system from which the record was sourced.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d189063e100 ">
                  <samp class="parmname">Target Object</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d189063e103 ">Name of the parent entity for the external ID.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d189063e100 ">
                  <samp class="parmname">External ID Field </samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d189063e103 ">
                  <p style="margin-bottom:0;">The ID of the field in the external system.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d189063e100 ">
                  <samp class="parmname">IsActive</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d189063e103 ">Select to activate this configuration and make it available to users.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d189063e100 ">
                  <samp class="parmname">Role</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d189063e103 ">
                  <p style="margin-bottom:0;">The role the field represents.</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Save your changes.

#### See Also

- [Care Program Enrollments](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_careprogram_enrollment_intro.htm)
- [Care Programs for Health Cloud Empower](https://help.salesforce.com/s/articleView?id=ind.admin_component_care_programs.htm&release=264.0.0&type=5 "The Care Programs component displays the programs a user is enrolled in. If your organization has adopted the Program Management data model, you can use this to provide personalized information to users by various channels, such as an Experience Cloud site or a mobile health app.")