---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19364677a2532a8cfc2ac83fbcfb46daa4f03b5daa39d54a018033eabae53bd2
title: Incorporate Your Company Logo in Reset PIN Service Process Communications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_incorporate_your_company_logo_in_reset_pin_service_process_communications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_your_company_logo_in_reset_pin_service_process_communications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39244a6875a5d9d6b7eefbef71a1b9061db6442bc080037e0364eb1050e7951c
description: Use your company logo in an email template and use the template with the Reset PIN service process for customer interactions.
products:
  - Financial Services
release: "264"
---
# Incorporate Your Company Logo in Reset PIN Service Process Communications

Use your company logo in an email template and use the template with the Reset PIN service process for customer interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78817e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78817e57 ">To activate and deactivate flows:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78817e57 ">Manage flow</td>
          </tr>
        </tbody>
      </table>

Before you begin, [add your company logo](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_company_logo_to_email_template.htm&language=en_US) to Salesforce Classic documents and incorporate the logo into an email template.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. In the list view, find and select **Service Process: Reset PIN**.
3. Save the flow as a new flow.
    
    Note the API name of the flow for referencing it in the orchestrator later.
4. On the upper-left corner of the page, click the Toolbox icon.
5. In the Toolbox pane, under Constants, select **HeaderImageURL**.
6. In Value, enter the location in your system where you saved the company logo.
7. Save and activate the flow.
8. Link the new flow to the orchestration that you created when you [cloned and activated the Reset PIN flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_reset_pin_salesforce_flow.htm&release=264.0.0&type=5 "Show your users the step-by-step instructions to submit a Reset PIN request for a client. Customize the flow to meet your business needs.").
    1. Open the orchestration and go to the Notify Account of Reset Pin Request step.
    2. In Action, enter the new API name of the flow that you created earlier.![Updating the Action field in the orchestrator with the name of the new flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_reset_pin/fsc_service_process_reset_pin_1.png)

#### See Also

- [Salesforce Help: Upload and Replace Items on the Documents Tab](https://help.salesforce.com/s/articleView?id=experience.docs_upload.htm&type=5&language=en_US)