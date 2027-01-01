---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 366cdc0e846411de6264ee2c26b04d9855e184f07b8abd9e68b796f3faa926e8
title: Set Field-Level Security for Pharmacy Benefits Reverification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_reverification_set_field_level_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_reverification_set_field_level_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27d7201ab824ea24d8ab9558e61be323c226d6a52a5048f8780c87b2c9d23756
description: To use the full functionality of the Care Benefit Verify Request Data Processing Engine (DPE), you must provide field-level access to specific fields for the Analytics Cloud Integration user profile.
products:
  - Life Sciences
release: "264"
---
# Set Field-Level Security for Pharmacy Benefits Reverification

To use the full functionality of the Care Benefit Verify Request Data Processing Engine (DPE), you must provide field-level access to specific fields for the Analytics Cloud Integration user profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d214282e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d214282e66 ">To set field-level security</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d214282e66 ">
              <p>Manage Profiles and Permission Sets </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

To use DPE, the Analytics Cloud Integration User profile must be available in your org.

1. In Setup, go to Object Manager.
2. Find and select the Care Benefit Verify Request object, and then click **Fields & Relationships**.
3. For each Care Benefit Verify Request field in the table, update the field-level security by selecting Visible and deselecting Read-Only for the Analytics Cloud Integration User profile.
    
    Then repeat these steps for the Care Program Enrollee object.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d214282e132">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d214282e135">Field</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" rowspan="18" style="vertical-align:top;" headers="d214282e132 ">Care Benefit Verify Request</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d214282e135 ">Authorized Prescription</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d214282e135 ">Benefit Category Code</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d214282e135 ">Billable Period End Date</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d214282e135 ">Billable Period Start Date</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d214282e135 ">Care Program Enrollee</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d214282e135 ">Case</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d214282e135 ">Created Date</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d214282e135 ">Member Plan</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d214282e135 ">Original Prescription</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d214282e135 ">Payer</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d214282e135 ">Prescriber</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d214282e135 ">Priority Code</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d214282e135 ">Provider</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d214282e135 ">Related Care Benefit Verify Request</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d214282e135 ">Requested Date</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d214282e135 ">Requested By</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d214282e135 ">Requester</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d214282e135 ">Status</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d214282e132 ">Care Program Enrollee</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d214282e135 ">Care Program</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d214282e135 ">Status</td>

              </tr>
            </tbody>
          </table>
4. Set the Member Plan object access to Public Read/Write or set up Member Plan object sharing settings for the users that use Pharmacy Benefits Reverification.

#### See Also

- [_Salesforce Help_: Sharing Settings](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&type=5&language=en_US)