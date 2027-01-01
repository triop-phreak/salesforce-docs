---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ed5809b789971943209915e29f94799e72d1763cb324ee2f18df6631452adc5
title: Review Payer Contact Center Prior Authorization Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_review_prior_auth_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_review_prior_auth_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a092bfd56734aaab4d09e970db93b77d7278cbed8ded33087f6a679762f4c033
description: To support payer contact center processes, review and update prior authorization flows.
products:
  - Health
release: "264"
---
# Review Payer Contact Center Prior Authorization Flows

To support payer contact center processes, review and update prior authorization flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58772e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58772e71 ">To open, edit, create, activate or deactivate a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58772e71 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open a flow and review the data space for the Get Records elements.
3. Review these flows and elements. Make sure that the Data Space referenced in these elements matches data space that contains your prior authorization data.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58772e130">Flow Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58772e133">Get Record Element</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d58772e130 ">Identify Member From Identity Details</td>

                <td data-label="Get Record Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d58772e133 ">
                  <p style="margin-bottom:0;">Get Individual </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d58772e130 ">Get Prior Authorization</td>

                <td data-label="Get Record Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d58772e133 ">
                  <p>Get Individual Record ID</p>
                  <p>Get Care Requests (<code>GetCareRequestsByClaimId</code>)</p>
                  <p>Get Case (<code>GetCaseForCareRequestByClaimId</code>)</p>
                  <p>Get Cases</p>
                  <p>Get Care Requests (<code>GetCareRequestsByStatusAndServiceName</code>)</p>
                  <p>Get Care Requests (<code>GetCareRequestsByStatus</code>)</p>
                  <p>Get Case (<code>GetCaseByStatus</code>)</p>
                  <p>Get Care Requests (<code>GetCareRequestsByServiceName</code>)</p>
                  <p>Get Case (<code>GetCaseByServiceName</code>)</p>
                  <p>Get Healthcare Providers</p>
                  <p>Get Care Requests (<code>GetCareRequestsByProviderName</code>)</p>
                  <p>Get Case (<code>GetCaseByProviderName</code>)</p>
                  <p>Get Care Requests (<code>GetCareRequestsByRequestedDate</code>)</p>
                  <p style="margin-bottom:0;">Get Case (<code>GetCaseByRequestedDate</code>)</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d58772e130 ">Get Prior Authorization Summary</td>

                <td data-label="Get Record Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d58772e133 ">
                  <p>Get Care Request</p>
                  <p>Get Care Request Items</p>
                  <p>Get Care Request Drugs</p>
                  <p>Get Case</p>
                  <p>Get Healthcare Providers</p>
                  <p>Get Healthcare Facilities</p>
                  <p style="margin-bottom:0;">Get Individuals</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Save your work.