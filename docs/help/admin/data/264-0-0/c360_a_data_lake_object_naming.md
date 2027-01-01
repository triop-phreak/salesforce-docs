---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 092c0b58b4030d5d7198f32d57ce2d294f8b3ea64e6e5ce2095962765b1ec84d
title: Data Lake Object Naming Standards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_lake_object_naming.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_lake_object_naming.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d77d96be3e9bd8eb9b4e0f747a092619c55afa95daedb83cdf8d8941ed6c01da
description: Use these naming guidelines for data lake objects.
products:
  - Data 360
release: "264"
---
# Data Lake Object Naming Standards

Use these naming guidelines for data lake objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:22.172949002217297%">
        <col style="width:55.654101995565405%">
        <col style="width:22.172949002217297%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97281e54">Field Label</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97281e57">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97281e60">Field Type</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d97281e54 ">Data Lake Object Label</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97281e57 ">Display name of the object storing the dataset. The object label must
            be unique.</td>

          <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d97281e60 ">Required</td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d97281e54 ">Data Lake Object Label Name</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97281e57 ">
            <p>API name of the object storing the data. The name must be unique and
              no longer than 40 characters. The naming conventions are:</p>
            <ul>
              <li>Only underscores and alphanumeric characters</li>
              <li>Begin with a letter and not include spaces</li>
              <li>Can’t end with an underscore</li>
              <li>Can’t have two consecutive underscores</li>
            </ul>
          </td>

          <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d97281e60 ">Required</td>

        </tr>
      </tbody>
    </table>