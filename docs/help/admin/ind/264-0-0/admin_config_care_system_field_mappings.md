---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fa176d6149fb703bc8d84e0d7a54fab16f8a184d194c146e0d82fc491dd6696
title: Map External Program Enrollment Fields to Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_config_care_system_field_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_config_care_system_field_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69c0bc58f8afb7e3e06c0884f6eeaaedeabd811f5e3210513d686c3f1823df37
description: To use the Care Program Enrollments API to create program enrollment records, create mappings from source system fields to Salesforce target entities and attributes.
products:
  - Life Sciences
release: "264"
---
# Map External Program Enrollment Fields to Your Org

To use the Care Program Enrollments API to create program enrollment records, create mappings from source system fields to Salesforce target entities and attributes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Care System Field Mapping, and then select **Care System Field Mapping**.
2. Click **New Care System Field Mapping**.
3. Enter these values:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87824e95">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87824e98">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d87824e95 ">
                  <samp class="parmname">Label</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87824e98 ">The label for this care system field mapping.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d87824e95 ">
                  <samp class="parmname">Name</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87824e98 ">The unique name used by the API.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d87824e95 ">
                  <samp class="parmname">Source System</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87824e98 ">
                  <p style="margin-bottom:0;">Name of the system from which the record was sourced.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d87824e95 ">
                  <samp class="parmname">Target Object</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87824e98 ">Name of the parent entity for the external ID.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d87824e95 ">
                  <samp class="parmname">External ID Field</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87824e98 ">
                  <p style="margin-bottom:0;">The ID of the field in the external system.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d87824e95 ">
                  <samp class="parmname">IsActive</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87824e98 ">Select to activate this configuration and make it available to users.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d87824e95 ">
                  <samp class="parmname">Role</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87824e98 ">
                  <p style="margin-bottom:0;">The role the entity field represents.</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Save your work.