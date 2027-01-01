---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 606b59f98a8b20c26a9ed1ff678466e53e92e14b2d3575bd117a6869f4de29f1
title: Add Vlocity Actions To Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_add_vlocity_actions_to_record_pages_371029.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_vlocity_actions_to_record_pages_371029.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf0e5c899533e1bcf5bd76872ea3aa93f8defec8624447431a191e0797f67f5e
description: You can add the following Vlocity actions to record pages to help with your workflow.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Add Vlocity Actions To Record Pages

You can add the following Vlocity actions to record pages to help with your workflow.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54911e28">
              <p style="margin-bottom:0;">Vlocity Action</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54911e33">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Vlocity Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d54911e28 ">
              <p style="margin-bottom:0;">Send for eSignature (Generic)</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54911e33 ">
              <p style="margin-bottom:0;">Launches the <strong class="uicontrol">GenericDocuSign/sendEsignature</strong>
                Omniscript.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d54911e28 ">
              <p style="margin-bottom:0;">Update Envelope Status (Generic)</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54911e33 ">
              <p style="margin-bottom:0;">Updates the status of the Generic Envelope Status on-demand. Or, you
                can wait for the scheduled job to query DocuSign if the eSignature was
                signed or declined by signers.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d54911e28 ">
              <p style="margin-bottom:0;">Revoke eSignature (Generic)</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54911e33 ">
              <p style="margin-bottom:0;">Voids all the DocuSign envelopes previously sent for that specific
                object.</p>
            </td>
          </tr>
        </tbody>
      </table>

1. Using the App Launcher, open **Vlocity Actions**.
2. Select the Vlocity Action that you want to add and click **Edit**.
3. In the **Applicable Type**, select the record page to which you want to add the Vlocity action and move it into the **Chosen** column.
    
    ![The Edit Update Envelope Status page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/genericdocusignaddvlocityaction.png)
4. Click **Save**.