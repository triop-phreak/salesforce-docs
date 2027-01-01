---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9594795aa38599517b850926698f0788d5928e86c2878c026b3bcabe73dd912
title: Include Your Company Logo in Manage Beneficiaries Service Process Communications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_manage_beneficiaries_incorporate_company_logo.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_manage_beneficiaries_incorporate_company_logo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b540a7b81be6e2b6e2e6853ade515d915f22ab79fe12bfea4573bd37790998be
description: Use your company logo in an email template and use the template with the Manage Beneficiaries service process for customer interactions.
products:
  - Financial Services
release: "264"
---
# Include Your Company Logo in Manage Beneficiaries Service Process Communications

Use your company logo in an email template and use the template with the Manage Beneficiaries service process for customer interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d205026e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d205026e57 ">To activate and deactivate flows:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d205026e57 ">Manage flow</td>
          </tr>
        </tbody>
      </table>

Before you begin, [add your company logo](https://help.salesforce.com/s/articleView?language=en_US&id=ind.fsc_admin_core_add_company_logo_to_email_template.htm) to Salesforce Classic documents, and incorporate the logo into an email template.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. In the list view, find and select **Service Process: Manage Beneficiaries**.
3. Save the flow as a new flow.
    
    Note the API name of the flow for referencing it in the orchestrator later.
4. On the upper-left corner of the page, click the Toolbox icon.
5. In the Toolbox pane, under Constants, select **HeaderImageURL**.
6. In Value, enter the location in your system where you saved the company logo.
7. Save and activate the flow.
8. Link the new flow to the orchestration that you created when you [cloned and activated the Manage Beneficiaries flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_manage_beneficiaries_clone_activate_flow.htm&release=264.0.0&type=5 "Show your users the step-by-step instructions to submit a Manage Beneficiaries request for a client. Customize the flow to meet your business needs.").
    1. Open the orchestration, and go to the Notify Account of Manage Beneficiaries Request step.
    2. Replace the Action value with the name of the flow that you created earlier.![Updating the Action field in the orchestrator with the name of the new flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_manage_beneficiaries/fsc_service_process_manage_beneficiaries_logo.png)

#### See Also

- [Upload and Replace Items on the Documents Tab](https://help.salesforce.com/s/articleView?id=experience.docs_upload.htm&language=en_US)