---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dda6c00dd52628acc98edfabcb086057b889c3727a366f39a01fb635878ac7f4
title: Defining Vlocity Actions for Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_defining_vlocity_actions_for_contracts_376811.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_defining_vlocity_actions_for_contracts_376811.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c0ce85e8343c2a3fc513fd37e58b97dccbf6b98564d45a8f7aace32fcfa19cc
description: Document actions are Vlocity Actions of link type Document. You can configure all document actions. You can add more filter conditions, change the validation classes and methods, and invoke classes or methods. The actions are defined with the Is Seed Action option is true. You cannot delete or clear them, but you can set them as inactive. You must ensure that any combined filters are valid SOQL.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Defining Vlocity Actions for Contracts

Document actions are Vlocity Actions of link type Document. You can configure all document actions. You can add more filter conditions, change the validation classes and methods, and invoke classes or methods. The actions are defined with the **Is Seed Action** option is true. You cannot delete or clear them, but you can set them as inactive. You must ensure that any combined filters are valid SOQL.

The **Is Seed Action** checkbox is automatically checked with certain types of Vlocity Actions are imported into an org. Seed actions are considered "seed data" that the Actions framework requires for certain functionality to work. If a user tries to delete a seed action, an error message is displayed.

The following contract actions are included as part of the Vlocity CLM example. All contract actions are Vlocity Actions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Vlocity Actions for Contracts">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107827e43">
              <p style="margin-bottom:0;">Vlocity Action</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107827e48">
              <p style="margin-bottom:0;">Icon</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107827e53">
              <p style="margin-bottom:0;">Purpose</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Vlocity Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e43 ">
              <p style="margin-bottom:0;">Activate Contract</p>
            </td>
            <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e48 ">
              <div><a name="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-7bdb621a-4e9a-2cfb-3598-6629735fa177-en.png__d42e801981a1310"><!-- --></a><img id="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-7bdb621a-4e9a-2cfb-3598-6629735fa177-en.png__d42e801981a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_actionicon_activatecontract.png" alt="Icon activate contract screenshot"></div>
            </td>
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e53 ">
              <p style="margin-bottom:0;">Sets the contract status to Activated.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e43 ">
              <p style="margin-bottom:0;">Amend Contract</p>
            </td>
            <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e48 ">
              <div><a name="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-cea8dc66-c65a-aff0-e38a-ecc251ffe056-en.png__d42e801992a1310"><!-- --></a><img id="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-cea8dc66-c65a-aff0-e38a-ecc251ffe056-en.png__d42e801992a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_actionicon_modifycontract.png" alt="Icon modify contract screenshot"></div>
            </td>
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e53 ">
              <p style="margin-bottom:0;">Enables users to make changes to the contract after
                signature or activation. A sample Omniscript process is available.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e43 ">
              <p style="margin-bottom:0;">Cancel Approval</p>
            </td>
            <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e48 ">
              <div><a name="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-effbc75e-eca2-15af-481d-668f1281fb8c-en.png__d42e802003a1310"><!-- --></a><img id="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-effbc75e-eca2-15af-481d-668f1281fb8c-en.png__d42e802003a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_actionicon_cancelapproval.png" alt="Icon cancel approval screenshot"></div>
            </td>
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e53 ">
              <p style="margin-bottom:0;">Cancels the submission of the internal
                approval.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e43 ">
              <p style="margin-bottom:0;">Cancel Contract</p>
            </td>
            <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e48 ">
              <div><a name="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-59cd3ca3-3cee-aa5e-c1cc-e397aa93c609-en.png__d42e802014a1310"><!-- --></a><img id="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-59cd3ca3-3cee-aa5e-c1cc-e397aa93c609-en.png__d42e802014a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_actionicon_cancelcontract.png" alt="Icon cancel contract screenshot"></div>
            </td>
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e53 ">
              <p style="margin-bottom:0;">Cancels the contract and sets the status to Canceled.
                If the contract was already activated or signed, use Amend Contract
                instead.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e43 ">
              <p style="margin-bottom:0;">Redraft Contract</p>
            </td>
            <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e48 ">
              <div><a name="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-e341f1de-9d76-1f35-1eb7-2b9ff074ce88-en.png__d42e802025a1310"><!-- --></a><img id="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-e341f1de-9d76-1f35-1eb7-2b9ff074ce88-en.png__d42e802025a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_actionicon_vmodifycontract.png" alt="Icon modify contract screenshot"></div>
            </td>
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e53 ">
              <p style="margin-bottom:0;">Brings the contract back to Draft status for
                editing.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e43 ">
              <p style="margin-bottom:0;">Renew Contract</p>
            </td>
            <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e48 ">
              <div><a name="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-21811387-7664-5d61-8fce-a973833361aa-en.png__d42e802036a1310"><!-- --></a><img id="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-21811387-7664-5d61-8fce-a973833361aa-en.png__d42e802036a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_actionitem_renewcontract.png" alt="Icon renew contract screenshot"></div>
            </td>
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e53 ">
              <p style="margin-bottom:0;">Enables users to renew an activated contract. A sample
                Omniscript process is available.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e43 ">
              <p style="margin-bottom:0;">Revoke eSignature</p>
            </td>
            <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e48 ">
              <div><a name="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-425c9d69-c94e-626e-7f48-a251ea718736-en.png__d42e802047a1310"><!-- --></a><img id="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-425c9d69-c94e-626e-7f48-a251ea718736-en.png__d42e802047a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_actionitem_revokeforesign.png" alt="Icon revoke for e-signature screenshot"></div>
            </td>
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e53 ">
              <p style="margin-bottom:0;">Revokes the eSignature submission.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e43 ">
              <p style="margin-bottom:0;">SampleDocxTemplateDocGeneration</p>
            </td>
            <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e48 ">
              <div><a name="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-4a332002-16b8-e70a-e943-87224838934d-en.png__d42e802058a1310"><!-- --></a><img id="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-4a332002-16b8-e70a-e943-87224838934d-en.png__d42e802058a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/omniscriptvlocityactionicon.png" alt="Icon version document screenshot"></div>
            </td>
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e53 ">
              <p style="margin-bottom:0;">Launches the DocGenerationSample/singleDocxVF Omniscript.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e43 ">
              <p style="margin-bottom:0;">SampleMultiDocxTemplateDocGeneration</p>
            </td>
            <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e48 ">
              <div><a name="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-4a332002-16b8-e70a-e943-87224838934d-en.png__d42e802069a1310"><!-- --></a><img id="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-4a332002-16b8-e70a-e943-87224838934d-en.png__d42e802069a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/omniscriptvlocityactionicon.png" alt="Icon version document screenshot"></div>
            </td>
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e53 ">
              <p style="margin-bottom:0;">Launches the DocGenerationSample/multiDocxVF Omniscript.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e43 ">
              <p style="margin-bottom:0;">SampleWebTemplateDocGeneration</p>
            </td>
            <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e48 ">
              <div><a name="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-4a332002-16b8-e70a-e943-87224838934d-en.png__d42e802080a1310"><!-- --></a><img id="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-4a332002-16b8-e70a-e943-87224838934d-en.png__d42e802080a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/omniscriptvlocityactionicon.png" alt="Icon version document screenshot"></div>
            </td>
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e53 ">
              <p style="margin-bottom:0;">Launches the DocGenerationSample/singleWebVF Omniscript.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e43 ">
              <p style="margin-bottom:0;">Send for eSignature</p>
            </td>
            <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e48 ">
              <div><a name="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-ba25f72f-a72b-b7b3-87a9-4c8a9cafcc1a-en.png__d42e802091a1310"><!-- --></a><img id="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-ba25f72f-a72b-b7b3-87a9-4c8a9cafcc1a-en.png__d42e802091a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_actionicon_sendforesign.png" alt="Icon version send for e-signature contract screenshot"></div>
            </td>
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e53 ">
              <p style="margin-bottom:0;">Enables sending the contract document from the latest
                version to DocuSign for the customer’s eSignature.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e43 ">
              <p style="margin-bottom:0;">Submit for Approval</p>
            </td>
            <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e48 ">
              <div><a name="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-c7d468d7-b1b0-821e-b183-b77100429d3a-en.png__d42e802103a1310"><!-- --></a><img id="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-c7d468d7-b1b0-821e-b183-b77100429d3a-en.png__d42e802103a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_actionicon_submitforapproval.png" alt="Icon submit for approval screenshot"></div>
            </td>
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e53 ">
              <p style="margin-bottom:0;">Submits the contract for internal approval. You may
                need to configure the approval workflow for contracts.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e43 ">
              <p style="margin-bottom:0;">Terminate Contract</p>
            </td>
            <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e48 ">
              <div><a name="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-bde8b277-6b4a-724e-17a1-e2f4382e3119-en.png__d42e802114a1310"><!-- --></a><img id="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-bde8b277-6b4a-724e-17a1-e2f4382e3119-en.png__d42e802114a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_actionicon_terminatecontract.png" alt="Icon terminate contract screenshot"></div>
            </td>
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e53 ">
              <p style="margin-bottom:0;">Terminates the entire contract or some of its lines. A
                sample Omniscript process is available.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e43 ">
              <p style="margin-bottom:0;">Update Envelope Status</p>
            </td>
            <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e48 ">
              <div><a name="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-76024a78-efc2-437a-d14f-2c895cc26487-en.png__d42e802125a1310"><!-- --></a><img id="v_contracts_defining_vlocity_actions_for_contracts_376811__uuid-76024a78-efc2-437a-d14f-2c895cc26487-en.png__d42e802125a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_actionicon_updateenvelope_status.png" alt="Icon update envelope status screenshot"></div>
            </td>
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d107827e53 ">
              <p style="margin-bottom:0;">Queries DocuSign to get the latest envelope status, so
                you can see the latest status of the signature workflow in
                DocuSign.</p>
            </td>
          </tr>
        </tbody>
      </table>