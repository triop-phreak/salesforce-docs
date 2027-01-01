---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b807c3b9f0e99b43e1ea057260a563c96a94d9a6a575eb38e08a3dc777c9b329
title: Recordset Filter Criteria Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_recordset_filter_criteria_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_recordset_filter_criteria_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f9917f4f3fd5dfea70f8e094508d8e9e7a4f0282d4c197100fb28909e89f68d
description: Recordset filter criteria and recordset filter criteria rules have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.
products:
  - Field Service
release: "264"
---
# Recordset Filter Criteria Fields

Recordset filter criteria and recordset filter criteria rules have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## Recordset Filter Criteria

Filter criteria store service appointment field criteria used for shift scheduling.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d170558e81">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d170558e84">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d170558e81 ">Active</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d170558e84 ">Marks the recordset filter criteria available for use with the source object. For
              example, active criteria can be used to filter shifts in scheduling and
              optimization.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d170558e81 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d170558e84 ">Notes or context about the recordset filter criteria.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d170558e81 ">Filtered Object</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d170558e84 ">
              <p>Defines which object contains the records to be filtered. Possible values are:</p>
              <ul>
                <li>Asset</li>
                <li>Service Appointment</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d170558e81 ">Owner Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d170558e84 ">The owner of the recordset filter criteria.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d170558e81 ">Recordset Filter Criteria Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d170558e84 ">The name of the recordset filter criteria.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d170558e81 ">Source Object</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d170558e84 ">
              <p>(Read only) Defines which object contains the link to the filter criteria. Possible
                values are:</p>
              <ul>
                <li><code>Shift</code></li>
                <li><code>Maintenance Work Rule</code></li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Recordset Filter Criteria Rules

 
| Field Name | Description |
| --- | --- |
| Logical Operator | Defines if the criteria is valid if all conditions are true or at least one of the conditions is true |
| Add lead-time to usage-based work rules | Allows you to create counter-based usage and duration-based usage rule types. |
| Criteria Field | The Service Appointment or Asset field used in the filter condition rule. |
| Recordset Filter Criteria | The ID of the linked recordset filter criteria. |
| Recordset Filter Criteria Rule Number | (Read only) Auto-generated number that identifies the filter condition rule. |
| Operator | The criteria used to compare the Criteria Field to the Value field. |
| Value | The value of the service appointment field to match on. |
| Usage Rate | Stores the daily usage rate of the asset. The unit for the usage rate must be per day. |
| Add Condition | Adds another rule to the criteria. |

#### See Also

- [Create Criteria-Based Maintenance](https://help.salesforce.com/s/articleView?id=service.fs_rfc_create_any_criteria.htm&release=264.0.0&type=5 "Create recordset filter criteria using standard or customized fields on assets to identify thresholds that trigger maintenance work.")
- [Guidelines for Recordset Filter Criteria](https://help.salesforce.com/s/articleView?id=service.fs_rfc_considerations.htm&release=264.0.0&type=5 "Field Service filter criteria let you match records in one object against records in another. For example, you can choose criteria to filter which service appointments can be scheduled during a shift.")
- [Create Usage-Based Maintenance](https://help.salesforce.com/s/articleView?id=service.fs_create_usage_based_rfc.htm&release=264.0.0&type=5 "Use maintenance work rules to create work orders and schedule preventive maintenance based on asset usage.")