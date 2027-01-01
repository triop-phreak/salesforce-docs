---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d153e86826afab786c0e7e19dda4aed34079836f2cdf0045d8bf412ba5e30599
title: Contract Actions Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_contract_actions_summary_377381.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_contract_actions_summary_377381.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7f25f125d97a5488e5b3293630cd64d033a257422cce9d5112a67ae91c59c07
description: There are many Actions that you can use with contracts.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Contract Actions Summary

There are many Actions that you can use with contracts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Vlocity Actions for Contract Documents">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36005e39">
            <p style="margin-bottom:0;">Action</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36005e45">
            <p style="margin-bottom:0;">Icon</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36005e51">
            <p style="margin-bottom:0;">Purpose</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36005e57">
            <p style="margin-bottom:0;">Default Filter Condition</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e39 ">
            <p style="margin-bottom:0;">Add</p>
          </td>

          <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e45 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e51 ">
            <p style="margin-bottom:0;">Add one or more files to a version.</p>
          </td>

          <td data-label="Default Filter Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e57 ">
            <p>Version is not locked</p>
            <p>or</p>
            <p style="margin-bottom:0;">Version is locked by current user</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e39 ">
            <p style="margin-bottom:0;">Check In</p>
          </td>

          <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e45 ">
            <div><a name="v_contracts_contract_actions_summary_377381__uuid-2e169a87-5582-477e-bdf4-2cf6306dd8fb-en.png__d42e803187a1310"><!-- --></a><img id="v_contracts_contract_actions_summary_377381__uuid-2e169a87-5582-477e-bdf4-2cf6306dd8fb-en.png__d42e803187a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_actionicon_leftcaret.png" alt="Icon left caret screenshot"></div>
          </td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e51 ">
            <p style="margin-bottom:0;">Check in a contract document version.</p>
          </td>

          <td data-label="Default Filter Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e57 ">
            <p>Version is Active</p>
            <p>and
              Template is NOT NULL</p>
            <p style="margin-bottom:0;">and Version is locked by
              current user</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e39 ">
            <p style="margin-bottom:0;">Check Out to Customize</p>
          </td>

          <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e45 ">
            <div><a name="v_contracts_contract_actions_summary_377381__uuid-2c95b240-89bb-0a3d-edee-fcfbfc0bc0ef-en.png__d42e803205a1310"><!-- --></a><img id="v_contracts_contract_actions_summary_377381__uuid-2c95b240-89bb-0a3d-edee-fcfbfc0bc0ef-en.png__d42e803205a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_actionicon_checkoutcustomize.png" alt="Icon checkout to customize screenshot"></div>
          </td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e51 ">
            <p style="margin-bottom:0;">Edit the latest contract document version.</p>
          </td>

          <td data-label="Default Filter Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e57 ">
            <p>Version is Active</p>
            <p>and
              Template is NOT NULL</p>
            <p style="margin-bottom:0;">and Version is Not
              Locked</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e39 ">
            <p style="margin-bottom:0;">Check Out to Generate</p>
          </td>

          <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e45 ">
            <div><a name="v_contracts_contract_actions_summary_377381__uuid-c25f7224-533a-8bc7-320f-0fca1a1602dc-en.png__d42e803223a1310"><!-- --></a><img id="v_contracts_contract_actions_summary_377381__uuid-c25f7224-533a-8bc7-320f-0fca1a1602dc-en.png__d42e803223a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_actionicon_checkoutgenerate.png" alt="Icon check out to generate screenshot"></div>
          </td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e51 ">
            <p style="margin-bottom:0;">For a contract document that was already generated,
              generate a new contract document. You can use a different document template.
              The new generated document reflects changes to the contract data and
              template.</p>
          </td>

          <td data-label="Default Filter Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e57 ">
            <p>Version is Active</p>
            <p>and
              Template is NOT NULL</p>
            <p style="margin-bottom:0;">and Version is Not
              Locked</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e39 ">
            <p style="margin-bottom:0;">Continue Reconcile Word Doc</p>
          </td>

          <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e45 ">
            <div><a name="v_contracts_contract_actions_summary_377381__uuid-32cdbbfa-7ed3-7195-7f9f-71293661ea7e-en.png__d42e803241a1310"><!-- --></a><img id="v_contracts_contract_actions_summary_377381__uuid-32cdbbfa-7ed3-7195-7f9f-71293661ea7e-en.png__d42e803241a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_actionicon_reconcileworddoc.png" alt="Icon reconcile Word screenshot"></div>
          </td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e51 ">
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png" alt="Important"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Important</span>
                  <p>This feature is only for contracts generated from Web document
                    templates.</p>
                </div>
              </div>
            </div>
            <p style="margin-bottom:0;">Continue reconciling a Microsoft Word
              document that was previously abandoned—the contract document version was
              locked, but the reconciliation wasn’t complete.</p>
          </td>

          <td data-label="Default Filter Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e57 ">
            <p>Version is Active</p>
            <p>and
              Template is NOT NULL</p>
            <p>and Version is locked by
              current user</p>
            <p style="margin-bottom:0;">and Locked Reason = Reconcile
              Word</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e39 ">
            <p style="margin-bottom:0;">Create Version</p>
          </td>

          <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e45 ">
            <div><a name="v_contracts_contract_actions_summary_377381__uuid-05c83e5b-893d-87ad-67e4-2bd3476e8978-en.png__d42e803266a1310"><!-- --></a><img id="v_contracts_contract_actions_summary_377381__uuid-05c83e5b-893d-87ad-67e4-2bd3476e8978-en.png__d42e803266a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_actionicon_createversion.png" alt="Icon create version screenshot"></div>
          </td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e51 ">
            <p style="margin-bottom:0;">Create a new version of a contract
              document.</p>
          </td>

          <td data-label="Default Filter Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e57 ">
            <p>Version is Active</p>
            <p style="margin-bottom:0;">and
              Version is not locked</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e39 ">
            <p style="margin-bottom:0;">Customize</p>
          </td>

          <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e45 ">
            <div><a name="v_contracts_contract_actions_summary_377381__uuid-4285a222-9ebf-c294-79f4-235717aa87a1-en.png__d42e803282a1310"><!-- --></a><img id="v_contracts_contract_actions_summary_377381__uuid-4285a222-9ebf-c294-79f4-235717aa87a1-en.png__d42e803282a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_actionicon_vmodifycontract.png" alt="Icon modify contract screenshot"></div>
          </td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e51 ">
            <p style="margin-bottom:0;">Continue customizing a contract document that you
              previously abandoned.</p>
          </td>

          <td data-label="Default Filter Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e57 ">
            <p>Version is Active</p>
            <p>and
              Template is NOT NULL</p>
            <p>and Version is locked by
              current user</p>
            <p style="margin-bottom:0;">and Locked Reason =
              Customize</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e39 ">
            <p style="margin-bottom:0;">Delete</p>
          </td>

          <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e45 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e51 ">
            <p style="margin-bottom:0;">Delete one or more files from a version.</p>
          </td>

          <td data-label="Default Filter Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e57 ">
            <p>Version is not locked</p>
            <p>or</p>
            <p style="margin-bottom:0;">Version is locked by current user</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e39 ">
            <p style="margin-bottom:0;">Generate</p>
          </td>

          <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e45 ">
            <div><a name="v_contracts_contract_actions_summary_377381__uuid-9357cc3b-0d3b-321f-432e-9b8a95da8ef4-en.png__d42e803319a1310"><!-- --></a><img id="v_contracts_contract_actions_summary_377381__uuid-9357cc3b-0d3b-321f-432e-9b8a95da8ef4-en.png__d42e803319a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_actionicon_generate.png" alt="Icon generate screenshot"></div>
          </td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e51 ">
            <p style="margin-bottom:0;">Generate the HTML contract document from a document
              template, or continue generating a contract if the version is locked but the
              generation is incomplete.</p>
          </td>

          <td data-label="Default Filter Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e57 ">
            <p>Version is Active</p>
            <p>and</p>
            <p>((Template is NULL and Version is not
              LOCKED)</p>
            <p>or</p>
            <p>(Version
              is locked by current user and Locked Reason = Generate)</p>
            <p style="margin-bottom:0;">)</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e39 ">
            <p style="margin-bottom:0;">Lock</p>
          </td>

          <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e45 ">
            <div><a name="v_contracts_contract_actions_summary_377381__uuid-dc0fc4c9-8a9a-b536-5c4b-26c51be762e8-en.png__d42e803343a1310"><!-- --></a><img id="v_contracts_contract_actions_summary_377381__uuid-dc0fc4c9-8a9a-b536-5c4b-26c51be762e8-en.png__d42e803343a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_actionicon_lock.png" alt="Icon lock screenshot"></div>
          </td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e51 ">
            <p style="margin-bottom:0;">Lock the active contract document version.</p>
          </td>

          <td data-label="Default Filter Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e57 ">
            <p>Version is Active</p>
            <p>and</p>
            <p style="margin-bottom:0;">Version is not locked</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e39 ">
            <p style="margin-bottom:0;">Reconcile Word Doc</p>
          </td>

          <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e45 ">
            <div><a name="v_contracts_contract_actions_summary_377381__uuid-32cdbbfa-7ed3-7195-7f9f-71293661ea7e-en.png__d42e803361a1310"><!-- --></a><img id="v_contracts_contract_actions_summary_377381__uuid-32cdbbfa-7ed3-7195-7f9f-71293661ea7e-en.png__d42e803361a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_actionicon_reconcileworddoc.png" alt="Icon reconcile Word screenshot"></div>
          </td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e51 ">
            <p style="margin-bottom:0;">Import a Microsoft Word document that was downloaded
              from a contract version and reconcile the Word document sections to online
              document sections, if the updates are allowed.</p>
          </td>

          <td data-label="Default Filter Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e57 ">
            <p>Version is Active</p>
            <p>and
              Template is NOT NULL</p>
            <p style="margin-bottom:0;">and Version is not
              locked</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e39 ">
            <p style="margin-bottom:0;">Unlock</p>
          </td>

          <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e45 ">
            <div><a name="v_contracts_contract_actions_summary_377381__uuid-8c761302-c2c7-9b86-1cf5-d32a9b508016-en.png__d42e803380a1310"><!-- --></a><img id="v_contracts_contract_actions_summary_377381__uuid-8c761302-c2c7-9b86-1cf5-d32a9b508016-en.png__d42e803380a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_actionicon_unlock.png" alt="Icon unlock screenshot"></div>
          </td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e51 ">
            <p style="margin-bottom:0;">Unlock the active contract document
              version.</p>
          </td>

          <td data-label="Default Filter Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e57 ">
            <p>Version is Active</p>
            <p>and</p>
            <p style="margin-bottom:0;">Version is not locked</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e39 ">
            <p style="margin-bottom:0;">View</p>
          </td>

          <td data-label="Icon" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e45 ">
            <div><a name="v_contracts_contract_actions_summary_377381__uuid-0d58a115-2849-552a-69af-a4349aa0d0cc-en.png__d42e803398a1310"><!-- --></a><img id="v_contracts_contract_actions_summary_377381__uuid-0d58a115-2849-552a-69af-a4349aa0d0cc-en.png__d42e803398a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_actionicon_view.png" alt="Icon view screenshot"></div>
          </td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e51 ">
            <p>View the HTML contract document. You can attach or
              download a PDF file of the document. Applies to both active and inactive
              versions.</p>
            <p style="margin-bottom:0;">The version you see could have just
              been generated from a template, customized, or imported as part of Microsoft
              Word reconciliation. Clicking <strong class="uicontrol">View</strong> shows you the latest
              data.</p>
          </td>

          <td data-label="Default Filter Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d36005e57 ">
            <p>Template is not NULL</p>
            <p>and</p>
            <p>(Version is not locked</p>
            <p>or</p>
            <p style="margin-bottom:0;">Version is locked by current
              user)</p>
          </td>

        </tr>
      </tbody>
    </table>