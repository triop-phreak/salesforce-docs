---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 712e7010f63a46e82c75d6a6667b97fe6f52be2e2a9ff65cc1a5a7d4f592e6ba
title: Create a Request Insurance Proof Service Process from a Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_request_ins_proof_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_request_ins_proof_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10e01100b29bd536f4f664bca935bf6362eff7b1294055c6fc7b163c072ecef0
description: Create a unique version of the Request Insurance Proof service process and enter the details.
products:
  - Financial Services
release: "264"
---
# Create a Request Insurance Proof Service Process from a Template

Create a unique version of the Request Insurance Proof service process and enter the details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31462e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31462e46 ">To
              activate the Proof of Insurance Omniscript:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31462e46 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Service Process Studio, and then select **Service Process Studio**.
2. Click **New Service Process**, and then click **Create from Template**.
3. Select **Request Insurance Proof**, and click **Save & Launch**.
4. Enter a process name and a unique API name.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note Note the API name. It's used in the Process Insurance Proof Request orchestration template. Here, we have FSCIns\_RequestInsuranceProof as the API name used for the new service process which is used in orchestration initiation conditions \[Record.SvcCatalogItemDefinition.DeveloperName in the image\].
    
    ![How the API name is used in the Set Entry Conditions formula](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_request_insurance_proof/fsc_service_process_request_insurance_proof_broker_api_name.png)
5. Update the short and long description.
6. Save your changes.