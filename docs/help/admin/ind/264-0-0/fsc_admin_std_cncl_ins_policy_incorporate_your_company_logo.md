---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 195a97362bb0fc3e5a6d67f077404e94d8293f89897fb21b9232449d822e65ea
title: Include Your Company Logo in Cancel Insurance Policy Service Process Communications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_std_cncl_ins_policy_incorporate_your_company_logo.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_cncl_ins_policy_incorporate_your_company_logo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54324b2d71c094af1b28704f37f00172c5931644dda2231226f15d39ea6aab33
description: Use your company logo in an email template and use the template with the Cancel Insurance Policy service process for customer interactions.
products:
  - Financial Services
release: "264"
---
# Include Your Company Logo in Cancel Insurance Policy Service Process Communications

Use your company logo in an email template and use the template with the Cancel Insurance Policy service process for customer interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d291085e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d291085e71 ">To activate and deactivate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d291085e71 ">Manage flow</td>

          </tr>
        </tbody>
      </table>

Before you begin, [add your company logo](https://help.salesforce.com/s/articleView?language=en_US&id=ind.fsc_admin_core_add_company_logo_to_email_template.htm) to Salesforce Classic documents, and incorporate the logo into an email template.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. In the list view, find and select **Service Process: Cancel Insurance Policy**.
3. Save the flow as a new flow.
    
    Note the API name of the flow for referencing it in the orchestrator later.
4. On the upper-left corner of the page, click the Toolbox icon.
5. In the Toolbox pane, under Constants, select **HeaderImageURL**.
6. In Value, enter the location in your system where you saved the company logo.
7. Save and activate the flow.
8. Link the new flow to the Orchestration that you created when you [cloned and activated the Cancel Insurance Policy flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_cncl_ins_policy_clone_salesforce_flow.htm&release=264.0.0&type=5 "Show your users the step-by-step instructions to submit an insurance policy cancellation request for a client. You can customize the flow to meet your business needs.").
    1. Open the orchestration and go to the Notify Account of Cancel Insurance Policy Request step.
    2. In the Action field, update it with the new name of the flow that you created earlier.