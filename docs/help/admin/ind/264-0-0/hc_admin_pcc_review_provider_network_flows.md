---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34aeaf013d0f7e7a2c3ff41e14fb0703a3752977b81b7a9c7a24c5c12bdea5d8
title: Review Payer Contact Center Provider Network Search Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_review_provider_network_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_review_provider_network_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c19352aa44f74098667bf390f5d5b94516d987418c5ab0e86ecf4bb4ec9ac77
description: To support payer contact center processes, review and update provider network search flows.
products:
  - Health
release: "264"
---
# Review Payer Contact Center Provider Network Search Flows

To support payer contact center processes, review and update provider network search flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114970e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114970e71 ">To open, edit, create, activate or deactivate a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114970e71 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open a flow and review the data space for the Get Records elements.
3. Review these flows and elements. Make sure that the Data Space referenced in these elements matches data space that contains your provider network data.
    
     
    | Flow Name | Get Record Element |
    | --- | --- |
    | Get Provider NPI | Get Provider NPI |
4. Save your work.