---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2ec511cb471f2f4d67374a6f796895e65cf93ad7690eba633155b00506a0fd8
title: Accepting and Rejecting Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_accepting_and_rejecting_changes_379442.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_accepting_and_rejecting_changes_379442.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 969658b4e440cbb0d8d37bba7156a0eeefeb31e7c1c018427b1675c898da0fa5
description: Some users have the permissions to accept and reject changes made to contract documents.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Accepting and Rejecting Changes

Some users have the permissions to accept and reject changes made to contract documents.

For more information about permissions, see [Configure Access to Contract Documents](https://help.salesforce.com/s/articleView?id=ind.v_contracts_access_to_contract_documents_368752.htm&release=264.0.0&type=5 "The Contract Document Access Control custom setting indicates a user’s access to contract sections and contract redlining (redlining is a feature that is supported only for internal use at your company). You can set the Contract Document Access Control custom setting at the org, profile, or user levels.").

1. On the Contract record detail page, expand the **Contract Documents** Visualforce page.
2. Expand the version of the contract to edit.
3. Click **Check Out to Customize**.
    
    You receive a message indicating that Vlocity CLM will create a new version of the contract document.
4. Click **Continue**.
    
    The contract document opens.
5. Click the body text.
6. Use the buttons to accept or reject each redline.
    
    The rich text editor controls appear. The buttons to control redlines are located in the lower right.
    
    Attention
    
    CLM supports this feature only internally at your company. It isn't supported for you to use externally with your customers.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31323e87">
                  <p style="margin-bottom:0;">Button</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31323e92">
                  <p style="margin-bottom:0;">Button Name</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Button" class="slds-cell-wrap" style="vertical-align:top;" headers="d31323e87 ">
                  <div><a name="v_contracts_accepting_and_rejecting_changes_379442__uuid-73946579-5f09-5667-66d5-a7be1ad731a3-en.jpg__d42e807520a1310"><!-- --></a><img id="v_contracts_accepting_and_rejecting_changes_379442__uuid-73946579-5f09-5667-66d5-a7be1ad731a3-en.jpg__d42e807520a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_clm_button_showhideredlines.jpg" alt="Show or Hide Redlines icon"></div>
                </td>
                <td data-label="Button Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31323e92 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Show or Hide
                      Redlines</strong>
                  </p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Button" class="slds-cell-wrap" style="vertical-align:top;" headers="d31323e87 ">
                  <div><a name="v_contracts_accepting_and_rejecting_changes_379442__uuid-2b3af8f7-0be4-8aa0-54c6-71219492b302-en.jpg__d42e807529a1310"><!-- --></a><img id="v_contracts_accepting_and_rejecting_changes_379442__uuid-2b3af8f7-0be4-8aa0-54c6-71219492b302-en.jpg__d42e807529a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_clm_button_acceptredlines.jpg" alt="Accept All Redlines icon"></div>
                </td>
                <td data-label="Button Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31323e92 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Accept All
                      Redlines</strong>
                  </p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Button" class="slds-cell-wrap" style="vertical-align:top;" headers="d31323e87 ">
                  <div><a name="v_contracts_accepting_and_rejecting_changes_379442__uuid-adc37959-ffe0-f832-337f-ebe41e05118e-en.jpg__d42e807538a1310"><!-- --></a><img id="v_contracts_accepting_and_rejecting_changes_379442__uuid-adc37959-ffe0-f832-337f-ebe41e05118e-en.jpg__d42e807538a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_clm_button_acceptredline.jpg" alt="Accept Redline icon"></div>
                </td>
                <td data-label="Button Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31323e92 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Accept Redline</strong>
                  </p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Button" class="slds-cell-wrap" style="vertical-align:top;" headers="d31323e87 ">
                  <div><a name="v_contracts_accepting_and_rejecting_changes_379442__uuid-16953a97-3992-15a6-c524-823a53599266-en.jpg__d42e807547a1310"><!-- --></a><img id="v_contracts_accepting_and_rejecting_changes_379442__uuid-16953a97-3992-15a6-c524-823a53599266-en.jpg__d42e807547a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_clm_button_rejectredlines.jpg" alt="Reject All Redlines icon"></div>
                </td>
                <td data-label="Button Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31323e92 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Reject All
                      Redlines</strong>
                  </p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Button" class="slds-cell-wrap" style="vertical-align:top;" headers="d31323e87 ">
                  <div><a name="v_contracts_accepting_and_rejecting_changes_379442__uuid-79fe4c33-c031-2208-096d-ffe72c2cff6c-en.jpg__d42e807556a1310"><!-- --></a><img id="v_contracts_accepting_and_rejecting_changes_379442__uuid-79fe4c33-c031-2208-096d-ffe72c2cff6c-en.jpg__d42e807556a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_clm_button_rejectredline.jpg" alt="Reject Redline icon"></div>
                </td>
                <td data-label="Button Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31323e92 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Reject Redline</strong>
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
7. Click **Save All Sections**.
    
    ![Redline toolbar screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/accept_and_reject_changes.jpg)
8. Click **Check In**.