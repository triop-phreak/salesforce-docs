---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37bd1656e36a69035a49f46f16dc6f211d897d34fcae8fbc729f4e6a76c7572c
title: Incorporate Your Company Logo in Manage Credit Limit Service Process Communications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_incorporate_your_company_logo_in_manage_credit_limit_service_process_communications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_your_company_logo_in_manage_credit_limit_service_process_communications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6e66799c2b47db6d3f1e9cbf768c18d2e9becce49144cd301d11f039a94cbba
description: Use your company logo in an email template and use the template with the Manage Credit Limit service process for customer interactions.
products:
  - Financial Services
release: "264"
---
# Incorporate Your Company Logo in Manage Credit Limit Service Process Communications

Use your company logo in an email template and use the template with the Manage Credit Limit service process for customer interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67030e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67030e57 ">To activate and deactivate flows:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67030e57 ">Manage flow</td>
          </tr>
        </tbody>
      </table>

Before you begin, [add your company logo](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_company_logo_to_email_template.htm&language=en_US) to Salesforce Classic documents and incorporate the logo into an email template.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. In the list view, find and select **Process Manage Credit Limit**.
3. Save the flow as a new flow.
    
    Note the API name of the flow for referencing it in the orchestrator later.
4. On the upper-left corner of the page, click the Toolbox icon.
5. In the Toolbox pane, under Constants, select **HeaderImageURL**.
6. In Value, enter the location in your system where you saved the company logo.
7. Save and activate the flow.
8. Link the new flow to the Orchestration that you created when you [cloned and activated the Manage Credit Limit flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_manage_credit_limit_salesforce_flow.htm&release=264.0.0&type=5 "Show your users the step-by-step instructions to submit a Manage Credit Limit request for a client. Customize the flow to meet your business needs.").
    1. Open the orchestration and go to the Notify Account of Manage Credit Limit Request step.
    2. In the Action field, update it with the new name of the flow that you created earlier.![Updating the Action field in the orchestrator with the name of the new flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_manage_credit_limit/service_process_manage_credit_limit.png)

#### See Also

- [Salesforce Help: Upload and Replace Items on the Documents Tab](https://help.salesforce.com/s/articleView?id=experience.docs_upload.htm&type=5&language=en_US)