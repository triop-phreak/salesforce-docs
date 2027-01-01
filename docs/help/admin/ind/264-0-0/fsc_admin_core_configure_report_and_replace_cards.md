---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc48a36e4a09bbe7b49fc4e041fe3963beb810751cd446f51eaa1d54c567cbc8
title: Setup and Configuration of the Report and Replace Cards Service Process for Retail Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_configure_report_and_replace_cards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_report_and_replace_cards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c91f8de5499e6ee0a5b7e1d926f1b8cfd4280d01ddde31105947af334c66611
description: Use the Service Process Studio to enable the Report and Replace Cards service process to give your agents an easy-to-follow process for capturing customer requests to report and replace cards.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of the Report and Replace Cards Service Process for Retail Banking

Use the Service Process Studio to enable the Report and Replace Cards service process to give your agents an easy-to-follow process for capturing customer requests to report and replace cards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Here are the artifacts and components used for this process:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60212e74">TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60212e77">NAME</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60212e80">WHAT IT DOES</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d60212e74 ">API Endpoints</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d60212e77 ">For current account - /CurrentAccount/IssuedDevice/Request</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d60212e80 ">Calls the outbound API endpoints in MuleSoft (or other middleware)
              that the fulfillment flow uses to fulfill the request.</td>

          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d60212e77 ">For savings account - /SavingsAccount/IssuedDevice/Request</td>

          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d60212e77 ">For credit card - /CreditCard/IssuedDevice/Request</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d60212e74 ">Integration Definitions</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d60212e77 ">FSC_ReportandReplaceCreditCard</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d60212e80 ">Calls the API to submit a client’s request in the core banking
              system.</td>

          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d60212e77 ">FSC_ReportandReplaceDebitCard</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d60212e74 ">Apex</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d60212e77 ">fscserviceprocess.ReportandReplaceCreditCardIntegPrvd</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d60212e80 ">Implements the business logic required for the service process
              integration.</td>

          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d60212e77 ">fscserviceprocess.ReportandReplaceDebitCardIntegPrvd</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d60212e74 ">Omniscript</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d60212e77 ">FSC/ReportandReplaceCards</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d60212e80 ">Gives a guided path for completing the request intake process.</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d60212e74 ">Flow Orchestrator Work Guide</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d60212e77 ">Process Report and Replace Cards Request</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d60212e80 ">Activates record-triggered flow orchestrator whenever a request is made,
              attempts to process it, and acts based on the outcome.</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d60212e74 ">Service Process Template</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d60212e77 ">Report and Replace Cards</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d60212e80 ">Creates a unique version of the service process from a predefined
              template.</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d60212e74 ">Action Launcher Deployment</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d60212e77 ">/FSC/ReportandReplaceCards/Multi-Language</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d60212e80 ">Adds Omniscript to the action launcher component.&nbsp;</td>

          </tr>
        </tbody>
      </table>

- **[Assign Permissions for the Report and Replace Cards Service Process for Retail Banking](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_assign_permissions_to_report_and_replace_cards.htm&release=264.0.0&type=5)**  
    To use the Report and Replace Cards service process, assign the relevant permissions to your users.
- **[Connect to MuleSoft and Create a Named Credential for the Report and Replace Cards Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_connect_mulesoft_for_report_and_replace_cards.htm&release=264.0.0&type=5)**  
    Turn on Financial Services Cloud Integrations and create a MuleSoft named credential to connect your external banking system to Salesforce.
- **[Create Integration Definitions for the Report and Replace Cards Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_integration_definition_for_report_and_replace_cards.htm&release=264.0.0&type=5)**  
    The Report and Replace Cards Service Process uses the `fscserviceprocess.ReportandReplaceCreditCardIntegPrvd` and `fscserviceprocess.ReportandReplaceDebitCardIntegPrvd` integration definitions. It calls the API to submit the client’s card request in the core banking system. You can use these integration definitions, or create your own.
- **[Clone and Activate the Omniscript for the Report and Replace Cards Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_activate_omniscript_for_report_and_replace_cards.htm&release=264.0.0&type=5)**  
    Clone and activate the FSC/ReportandReplaceCards Omniscript. This Omniscript gives your users a guided path for completing the request intake process in the Report and Replace Cards service process. Use the Omniscript as it is, or customize it to meet the needs of your business.
- **[Clone and Activate the Report and Replace Cards Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_activate_report_and_replace_cards_salesforce_flow.htm&release=264.0.0&type=5)**  
    Use the Process Report and Replace Cards Request Salesforce Flow Orchestration to show your users the step-by-step instructions to submit a Report and Replace Cards request for a client. You can customize the flow to meet your business needs.
- **[Incorporate Your Company Logo in Report and Replace Cards Service Process Communications](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_company_logo_in_report_and_replace_cards.htm&release=264.0.0&type=5)**  
    Use your company logo in an Email template and use it with the Report and Replace Cards service process for customer interactions.
- **[Create a Report and Replace Cards Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_report_and_replace_cards_serviceprocess_from_template.htm&release=264.0.0&type=5)**  
    Create a unique version of the Report and Replace Cards service process and enter the details.
- **[Add Data Attributes for the Report and Replace Cards Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_data_attributes_report_and_replace_cards.htm&release=264.0.0&type=5)**  
    You can create data attributes to store information that a customer provides. The Report and Replace Cards service process has predefined data attributes. You can create more as needed to meet the needs of your business.
- **[Create a Report and Replace Cards Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_report_and_replace_cards_action.htm&release=264.0.0&type=5)**  
    Create an action launcher deployment that uses the service process template to give your users quick access to the Report and Replace Cards Omniscript. If you have an existing action launcher deployment, add the Report and Replace Cards Omniscript to it.
- **[Add the Action to the Person Account Page for the Report and Replace Cards Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_action_launcher_for_report_and_replace_cards.htm&release=264.0.0&type=5)**  
    Add the Report and Replace Cards action launcher component to the person account page layout to give your users quick access to the Report and Replace Cards Omniscript.