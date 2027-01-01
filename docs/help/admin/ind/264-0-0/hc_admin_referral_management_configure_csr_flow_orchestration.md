---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b70912411058ffb0598feef9008dadf7ffb963be56140b69bb1f35920b559e5
title: "Configure the Referral Management: Automate Clinical Service Request Review Orchestration Flow"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_configure_csr_flow_orchestration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_configure_csr_flow_orchestration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4349b296a357641747e0ce7dcf0d632966a72d53355ce5bc4a1d05d462269a92
description: "To complete the basic setup to support clinical service requests, verify a few details and then activate the Referral Management: Automate Clinical Service Request Review orchestration flow."
products:
  - Health
release: "264"
---
# Configure the Referral Management: Automate Clinical Service Request Review Orchestration Flow

To complete the basic setup to support clinical service requests, verify a few details and then activate the Referral Management: Automate Clinical Service Request Review orchestration flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d79996e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79996e68 ">To open, edit, create, activate or deactivate a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79996e68 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Before you activate the Referral Management: Automate Clinical Service Request Review orchestration flow:

1. Verify that all of these flows are active.
    
    - Create Case and Update Clinical Service Request
    - Use BRE Rules to Update CSR Status
    - Verify Patient Eligibility and Benefits (the new version you created in [Set the Callback URL](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_ebv_prior_auth_flow.htm&release=264.0.0&type=5 "To support the Verify Patient Eligibility and Benefits flow, create an Experience Cloud site for prior authorization necessity verification via Infinitus, and then deploy a MuleSoft app and configure a named credential."))
    - Create Action Plan
    - Update Action Plan
    
    If you updated the API names of any of the flows listed above, update the corresponding stage step in the Referral Management: Automate Clinical Service Request Review orchestration flow to make sure that the correct flow is called by the orchestration.
2. Update the Verify Eligibility and Benefits stage.
    1. In the Action field in the Select an Action to Run section, find and select the new version of the Verify Patient Eligibility and Benefits flow.
    2. In the Set Input Values section, click in the csrId field. Select **Triggering ClinicalServiceRequest**, and then select **Clinical Service Request ID** (the option with the API name of **Id**).
3. Update the Case Creation step.
    1. In the Select Who to Run the Action As section, select A Selected User from the User Type dropdown.
    2. Search for and select the logged in user in the User field.
4. After verifying that the previous steps are complete, select **Save as New Orchestration** and then activate the new Referral Management: Automate Clinical Service Request Review orchestration flow.