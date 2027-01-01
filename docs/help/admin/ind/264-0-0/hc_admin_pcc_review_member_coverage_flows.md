---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 313e6a8eadeb19b52b3071d107294511fa5391af90a75f67cf168a362f7db355
title: Review Payer Contact Center Member Coverage Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_review_member_coverage_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_review_member_coverage_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5997f7f4810bca0e2e579ba33ca72f8ae46c75f7e0761ca4a707dbcb398aa19
description: To support payer contact center processes, review and update member coverage flows.
products:
  - Health
release: "264"
---
# Review Payer Contact Center Member Coverage Flows

To support payer contact center processes, review and update member coverage flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d164903e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164903e71 ">To open, edit, create, activate or deactivate a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164903e71 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open a flow and review the data space for the Get Records elements.
3. Review these flows and elements. Make sure that the Data Space referenced in these elements matches data space that contains your member coverage data.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164903e130">Flow Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164903e133">Get Record Element</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d164903e130 ">Get Individual ID</td>

                <td data-label="Get Record Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d164903e133 ">
                  <p>Get Individual Record ID</p>
                  <p style="margin-bottom:0;">Get Member from Member Plan</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d164903e130 ">Get Member Coverage</td>

                <td data-label="Get Record Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d164903e133 ">
                  <p style="margin-bottom:0;">Get Active Member Plans</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Save your work.