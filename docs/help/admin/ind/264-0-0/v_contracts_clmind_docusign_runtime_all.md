---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ceb4e487417c60d1a19bef07a9770914886180bc7b50b79ee4d18942c265f12e
title: CLMInd DocuSign Runtime All
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_clmind_docusign_runtime_all.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_clmind_docusign_runtime_all.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5185cddc382c8484a3c2144c33e7feea5d58035b2fa353b1106b4170e66a8e7e
description: Allows users to perform e-signature functions. For example, you can send a contract document for e-signature.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# CLMInd DocuSign Runtime All

Allows users to perform e-signature functions. For example, you can send a contract document for e-signature.

## Access Provided by the CLMInd DocuSign Runtime All Sample Permission Set

The table lists the recommended level of access for the objects that are part of the CLMInd DocuSign Runtime All permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102141e41">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102141e47">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e41 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e47 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e41 ">
              <p style="margin-bottom:0;">Contact</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e47 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e41 ">
              <p style="margin-bottom:0;">Contract Document Envelope</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e47 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e41 ">
              <p style="margin-bottom:0;">Contract Document</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e47 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e41 ">
              <p style="margin-bottom:0;">Contract Recipient</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e47 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e41 ">
              <p style="margin-bottom:0;">Contract</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e47 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e41 ">
              <p style="margin-bottom:0;">Document Template</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e47 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e41 ">
              <p style="margin-bottom:0;">Vlocity Contract Service Log</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e47 ">
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e41 ">
              <p style="margin-bottom:0;">Vlocity State Model</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e47 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e41 ">
              <p style="margin-bottom:0;">Vlocity State Transition</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e47 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e41 ">
              <p style="margin-bottom:0;">Vlocity State Model Version</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e47 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e41 ">
              <p style="margin-bottom:0;">Vlocity State</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d102141e47 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
        </tbody>
      </table>

## Other Access

Apart from the object-level access, users require access to these components.

- Visualforce Page
    
    - vlocity\_cmt.ContractActionBar
    - vlocity\_cmt.ContractDocuSignEnvelope
    - vlocity\_cmt.OpportunityDocuSignEnvelope
    - vlocity\_cmt.OrderDocuSignEnvelope
    - vlocity\_cmt.QuoteDocuSignEnvelope