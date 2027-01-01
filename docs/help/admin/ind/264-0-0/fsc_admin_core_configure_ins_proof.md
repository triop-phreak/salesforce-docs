---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39fed8c6b1b93243947d7c200967e9fbfe30d98fc8bdeda89f4996d9411feb46
title: Setup and Configure the Request Insurance Proof Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_configure_ins_proof.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_ins_proof.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdb5269aad27a997c3707dddae31f7c7b06f7bd3475c44d256d206fa30b9118c
description: Use the Service Process Studio to enable the Request Insurance Proof service process to give your reps a simplified process for requesting ‌a proof of insurance.
products:
  - Financial Services
release: "264"
---
# Setup and Configure the Request Insurance Proof Service Process

Use the Service Process Studio to enable the Request Insurance Proof service process to give your reps a simplified process for requesting ‌a proof of insurance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Here are the artifacts and components used for the Request Insurance Proof service process:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d258314e73">TYPE</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d258314e76">NAME</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d258314e79">WHAT IT DOES</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d258314e73 ">Apex</td>

          <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d258314e76 ">FSCInsServiceProcessSendEmail</td>

          <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d258314e79 ">Implements the business logic required for the service process
            integration.</td>

        </tr>
        <tr class="">
          <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d258314e73 ">Omniscript</td>

          <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d258314e76 ">FSCIns/RequestInsuranceProof</td>

          <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d258314e79 ">
            <p style="margin-bottom:0;" dir="ltr">Gives a guided path for completing the request intake process.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d258314e73 ">Flow Orchestrator Work Guide</td>

          <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d258314e76 ">Process Insurance Proof Request</td>

          <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d258314e79 ">Activates the record-triggered flow orchestrator whenever a request is made,
            attempts to process it, and acts based on the outcome.</td>

        </tr>
        <tr class="">
          <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d258314e73 ">Service Process Template</td>

          <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d258314e76 ">Request Insurance Proof</td>

          <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d258314e79 ">Creates a unique version of the service process from a predefined
            template.</td>

        </tr>
        <tr class="">
          <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d258314e73 ">Action Launcher Deployment</td>

          <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d258314e76 ">
            <p style="margin-bottom:0;" dir="ltr">FSCIns/RequestInsuranceProof/Multi-Language</p>
          </td>

          <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d258314e79 ">Adds Omniscript to the action launcher component.</td>

        </tr>
      </tbody>
    </table>

- **[Assign Permissions for the Request Insurance Proof Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_assign_permissions_to_request_ins_proof.htm&release=264.0.0&type=5)**  
    To enable your users to access the Request Insurance Proof service process, assign the relevant permissions to them.
- **[Create a Proof of Insurance Template and Clone the Proof of Insurance Omniscript](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_poi_temp_and_clone_the_poi_omniscript.htm&release=264.0.0&type=5)**  
    Create a customizable Proof of Insurance template and clone an Omniscript for guided insurance proof requests.
- **[Clone and Activate the Process Insurance Proof Request Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_activate_request_ins_proof_salesforce_flow.htm&release=264.0.0&type=5)**  
    Use the Process Insurance Proof Request orchestration to show your service reps the step-by-step instructions to submit an insurance proof request for a user. Customize the flow to meet your business needs.
- **[Add the Case Details Component to Show Request Insurance Proof Service Process Data](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_req_ins_proof_add_case_details_component.htm&release=264.0.0&type=5)**  
    To show your service reps the data attributes associated with a service process request for a case, add the Case Details Lightning component to the case record page.
- **[Create a Request Insurance Proof Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_request_ins_proof_service_process.htm&release=264.0.0&type=5)**  
    Create a unique version of the Request Insurance Proof service process and enter the details.
- **[Add Data Attributes for the Request Insurance Proof Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_data_attributes_request_ins_proof.htm&release=264.0.0&type=5)**  
    Create data attributes to store the information from a client. The Request Insurance Proof service process has predefined data attributes.​​ Create more data attributes to suit your business requirements.
- **[Update the Process Insurance Proof Request Salesforce Flow for Service Catalog Requests](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_update_ins_proof_req_salesforce_flow_for_ser_cat_req.htm&release=264.0.0&type=5)**  
    To trigger the Process Insurance Proof Request Salesforce flow only for updates in response to service catalog requests, connect the SvcCatalogItemDefinitionID field to your Request Insurance Proof service process. Update the Start element in the cloned Process Insurance Proof Request Salesforce flow and add your Request Insurance Proof service process API name. When a case is created, a service catalog request is created.
- **[Create a Request Insurance Proof Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_request_ins_proof_action.htm&release=264.0.0&type=5)**  
    To give your users quick access to the Request Insurance Proof Omniscript, create an action launcher deployment that uses the service process template. If you have an existing action launcher deployment, add the Request Insurance Proof Omniscript to it.
- **[Add the Action to the Account Page for the Request Insurance Proof Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_req_ins_proof_action_to_account_page.htm&release=264.0.0&type=5)**  
    To give your users quick access to the Request Insurance Proof Omniscript, add the Request Insurance Proof action launcher component to the account page layout.
- **[Configure the Request Insurance Proof Omniscript](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_req_ins_proof_omniscript_components.htm&release=264.0.0&type=5)**  
    Customize the default configuration for Proof of Insurance Omniscript according to your business requirement.
- **[Required Omniscript Components for the Request Insurance Proof Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_req_ins_proof_components.htm&release=264.0.0&type=5)**  
    Verify that the required components are in place in Salesforce to support the Request Insurance Proof service process. The Proof of Insurance Omniscript calls these Integration Procedures, Omnistudio Data Mappers, Flexcards, and Apex classes.