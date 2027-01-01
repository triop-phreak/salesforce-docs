---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d35333719975399465816d6a9648717c8bde5e0337c69b4bb98814f4920de66
title: Setup and Configuration for Financial Service Processes in Unified Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sp_cmn_setup_config_svc_proc_uc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_cmn_setup_config_svc_proc_uc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5351e1b682ca7760198478e6a9418a7cd8a86370fcab9929a451bf198a4a57d2
description: Configure every aspect of your service processes. Connect intake forms to fulfillment flows to give your case handlers the exact tools they require to process service process requests.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration for Financial Service Processes in Unified Catalog

Configure every aspect of your service processes. Connect intake forms to fulfillment flows to give your case handlers the exact tools they require to process service process requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

## Required Setup by Service Process

To set up a financial service process, complete a set of common setup tasks followed by any specific tasks required for your unique service. Find your target service process in this table to determine the exact tasks that you should perform to configure a service process.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d174620e76">Service Process</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d174620e79">Required Setup</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">All Service Processes</td>

            <td data-label="Required Setup" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e79 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_prep_cmpnts.htm&amp;release=264.0.0&amp;type=5" title="Clone the specific Omniscripts and flow orchestrators before you install the service process template. The installation process links to these components by their API names.">Prepare the Components Required for Your Service Process Setup</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_install_template.htm&amp;release=264.0.0&amp;type=5" title="Generate the unique product ID for your service process. The Product ID links your intake forms to their corresponding fulfillment flows.">Install the Service Process Template</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_id_omniscript.htm&amp;release=264.0.0&amp;type=5" title="Make sure that the intake form submits data to the correct service process record and triggers the exact fulfillment flows assigned to that service.">Connect the Service Process ID to the Intake Form</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_updt_flow_orch.htm&amp;release=264.0.0&amp;type=5" title="Make sure that the correct automation runs when your users submit a service process request by adding the unique product ID in the entry conditions of the fulfillment flow orchestrator.">Update the Service Process Fulfillment Flow Orchestrator</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_mulesoft.htm&amp;release=264.0.0&amp;type=5" title="Provide a secure URL and authentication parameters that your Salesforce instance needs to exchange real-time data with external banking systems.">Connect to MuleSoft and Create a Named Credential for the Service Process</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_action_launcher.htm&amp;release=264.0.0&amp;type=5" title="Enable service representatives to find and launch service processes by using the Action Launcher component. Create a deployment that groups your service actions, and then add the Action Launcher to the Account record page.">Configure the Action Launcher for Service Processes</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_company_logo.htm&amp;release=264.0.0&amp;type=5" title="Customize the acknowledgment emails sent to customers upon request submission by adding your company logo. Clone the autolaunched flow for the service process and update the header image URL to point to your hosted company logo.">Incorporate Your Company Logo in Service Process Communications</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_sva_case_page.htm&amp;release=264.0.0&amp;type=5" title="Give case handlers immediate visibility into all the data attributes submitted during a request so they can effectively process and fulfill it.">Add the Service Catalog Attributes Lightning Component to the Case Record Page</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Transfer Funds to Own Account</td>

            <td data-label="Required Setup" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d174620e79 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_cntxt_svc_defn_ucm.htm&amp;language=en_US" target="_blank">Configure Context Service
                    Definitions</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Transaction Dispute Management</td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Initiate Vehicle First Notice of Loss</td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Report First Notice of Loss for Homeowners</td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Address Update</td>

            <td data-label="Required Setup" class="slds-cell-wrap" rowspan="17" style="vertical-align:top;" headers="d174620e79 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_config_state_cntry_picklist.htm&amp;language=en_US" target="_blank">Configure State and Country
                    Picklists</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Change Billing Cycle</td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Lock or Unlock Card</td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Manage Beneficiaries</td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Manage Card Usage</td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Manage Credit Limit Service</td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Order Checkbook</td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Notify Travel Plans</td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Request Loan Payoff Statement</td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Initiate Vehicle First Notice of Loss</td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Report First Notice of Loss for Homeowners</td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Estate Planning</td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Initiate Automated Customer Account Transfer</td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Manage Beneficiaries for Wealth Banking</td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Manage Standing Instructions for Wealth Banking</td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Set Up Required Minimum Distribution</td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Update Profile</td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Transaction Dispute Management</td>

            <td data-label="Required Setup" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e79 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_set_up_sharing_settings_tdm.htm&amp;language=en_US" target="_blank">Set Up Sharing Settings for Transaction Dispute
                    Management Service Process</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Transfer Funds to Own Account</td>

            <td data-label="Required Setup" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e79 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_multiple_crncy_.htm&amp;language=en_US" target="_blank">Turn on Multiple Currencies</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_ucm_trnsfr_fnds_picklist_values.htm&amp;language=en_US" target="_blank">Configure Picklist Values</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Address Update</td>

            <td data-label="Required Setup" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d174620e79 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_create_document_types.htm&amp;language=en_US" target="_blank">Create Document Types</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_ucm_dec_matrix.htm&amp;language=en_US" target="_blank">Create a Decision Matrix</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_create_expr_set.htm&amp;language=en_US" target="_blank">Create an Expression Set</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Manage Credit Limit</td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Set Up Required Minimum Distribution</td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Update Profile</td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Fee Reversal</td>

            <td data-label="Required Setup" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e79 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_config_case_object__fee_reversal_uc.htm&amp;language=en_US" target="_blank">Configure the Case Object for Fee Reversal
                    Service Process</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Service Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e76 ">Request Insurance Proof</td>

            <td data-label="Required Setup" class="slds-cell-wrap" style="vertical-align:top;" headers="d174620e79 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_upload_proof_ins_pdf_temp.htm&amp;language=en_US" target="_blank">Upload and Map the Proof of Insurance PDF
                    Template</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_create_apex_cls_rqst_ins_proof_emails.htm&amp;language=en_US" target="_blank">Create an Apex Class for Proof of Insurance
                    Emails</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_add_email_apex_action_to_flow.htm&amp;language=en_US" target="_blank">Add the Email Apex Action to the Fulfillment
                    Flow</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>