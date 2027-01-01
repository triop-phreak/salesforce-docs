---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ac83f8042ea696c3d091ef3a2be760510a22de412aaac18e03368604fad11b0
title: Update the Service Process Fulfillment Flow Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sp_updt_flow_orch.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_updt_flow_orch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16d7db52469bd12e74b274ebe264ad1441096ef23578501c42b7400d5771055d
description: Make sure that the correct automation runs when your users submit a service process request by adding the unique product ID in the entry conditions of the fulfillment flow orchestrator.
products:
  - Financial Services
release: "264"
---
# Update the Service Process Fulfillment Flow Orchestrator

Make sure that the correct automation runs when your users submit a service process request by adding the unique product ID in the entry conditions of the fulfillment flow orchestrator.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d158197e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158197e75 ">To update flow orchestrator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158197e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open the new version of the flow orchestrator that you created.
3. In the formula under Set Entry Conditions, replace {{PlaceholderServiceProcessId}} with the product ID of the service process.
4. Remove any generic placeholders, such as {!$Record.SvcCatalogItemDefinition.DeveloperName}, if they exist.
5. Save your changes.
6. Activate the flow orchestrator.