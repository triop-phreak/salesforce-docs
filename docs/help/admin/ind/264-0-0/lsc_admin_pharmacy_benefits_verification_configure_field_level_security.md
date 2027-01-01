---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0beeda536ef457f43748b50d7ad74fa68fcd1da3ef38325bcf3112674249b109
title: Field-Level Security Configuration for Pharmacy Benefits Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_configure_field_level_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_configure_field_level_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a4b72cab1419f591a7c3ecb27e8d744fbfe5167176febcd4e62dcb977966f4d
description: To verify pharmacy benefits, users need access to certain fields that aren’t available to them by default.
products:
  - Life Sciences
release: "264"
---
# Field-Level Security Configuration for Pharmacy Benefits Verification

To verify pharmacy benefits, users need access to certain fields that aren’t available to them by default.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

You must manually grant your users access to these fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38531e67">Object</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38531e70">Field</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d38531e67 ">Care Benefit Verify Request</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38531e70 ">Authorized Prescription</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38531e70 ">Coverage Benefit</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38531e70 ">Original Prescription</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38531e70 ">Prescriber </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38531e70 ">Provider</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38531e70 ">Request Date</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38531e70 ">Status</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38531e70 ">Status Reason</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d38531e67 ">Coverage Benefit</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38531e70 ">Care Benefit Verify Request</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38531e70 ">Final Coverage Status Code</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d38531e67 ">Medication Request</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38531e70 ">Fill Duration Unit</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38531e70 ">Fill Quantity Unit</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38531e70 ">Initial Fill Duration</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38531e70 ">Initial Fill Quantity</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Set Field-Level Security for a Field on All Profiles](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&type=5&language=en_US)