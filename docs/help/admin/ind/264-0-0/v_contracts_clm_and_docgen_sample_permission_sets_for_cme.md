---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f2fe3c38bcaab5a76912317b48bd7309932c8955832b874fef0445f2f483597
title: CLM and DocGen Sample Permission Sets for CME
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_clm_and_docgen_sample_permission_sets_for_cme.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_sample_permission_sets_for_cme.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c6d155fff5eaa3dec9207b2789be2a855cdacc39b87f4241940ffdad017baa9
description: Users don’t require access to all the features to perform their role’s tasks. For example, a runtime user doesn't need access to docusign setup and contract setup entities to run contract document generation, create versions, compare versions, reconcile contract documents, checkout, lock and unlock, and submit for contract approval. Use sample permission sets to give your users access to only the features that they require to complete their tasks.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# CLM and DocGen Sample Permission Sets for CME

Users don’t require access to all the features to perform their role’s tasks. For example, a runtime user doesn't need access to docusign setup and contract setup entities to run contract document generation, create versions, compare versions, reconcile contract documents, checkout, lock and unlock, and submit for contract approval. Use sample permission sets to give your users access to only the features that they require to complete their tasks.

The table lists the recommended sample permission sets and their descriptions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80698e31">
              <p style="margin-bottom:0;">Sample Permission Sets</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80698e36">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e31 ">
              <p style="margin-bottom:0;">
                DocGenInd Design
                All
              </p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e36 ">
              <p style="margin-bottom:0;">Allows users to create and edit document templates. For example,
                you can configure document clauses and templates.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e31 ">
              <p style="margin-bottom:0;">
                DocGenInd Runtime
                All </p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e36 ">
              <p style="margin-bottom:0;">Allows users to generate documents. For example, you can create
                and generate proposal documents.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e31 ">
              <p style="margin-bottom:0;">
                DocGenInd DocuSign
                Runtime All
              </p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e36 ">
              <p style="margin-bottom:0;">Allows users to perform e-signature functions. For example, you
                can send a contract document for e-signature.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e31 ">
              <p style="margin-bottom:0;">
                CLMInd Admin
                All
              </p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e36 ">
              <p style="margin-bottom:0;">Allows admin users to monitor, maintain, configure, and manage
                contract lifecycles. For example, you can set up entities, configure
                contract terms, define contract lifecycle, and setup
                DocuSign.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e31 ">
              <p style="margin-bottom:0;">
                CLMInd Runtime
                All
              </p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e36 ">
              <p style="margin-bottom:0;">Allows users to generate contract documents and manage contract
                lifecycles. For example, you can run contract document generation,
                version creation, version comparison, and contract document
                reconciliation.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e31 ">
              <p style="margin-bottom:0;">
                CLMInd DocuSign
                Runtime All </p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e36 ">
              <p style="margin-bottom:0;">Allows users to perform e-signature functions. For example, you
                can send a contract document for e-signature.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e31 ">
              <p style="margin-bottom:0;">
                CLMInd FA Runtime
                All
              </p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e36 ">
              <p style="margin-bottom:0;">Allow users to create and edit frame agreements.</p>
            </td>
          </tr>
        </tbody>
      </table>

- **[DocGenInd Design All](https://help.salesforce.com/s/articleView?id=ind.v_contracts_docgenind_design_all.htm&release=264.0.0&type=5)**  
    Allows users to create and edit document templates. For example, you can configure document clauses and templates.
- **[DocGenInd Runtime All](https://help.salesforce.com/s/articleView?id=ind.v_contracts_docgenind_runtime_all.htm&release=264.0.0&type=5)**  
    Allows users to generate documents. For example, you can create and generate proposal documents.
- **[DocGenInd DocuSign Runtime All](https://help.salesforce.com/s/articleView?id=ind.v_contracts_docgenind_docusign_runtime_all.htm&release=264.0.0&type=5)**  
    Allows users to perform e-signature functions. For example, you can send a contract document for e-signature.
- **[CLMInd Admin All](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clmind_admin_all.htm&release=264.0.0&type=5)**  
    Allows admin users to monitor, maintain, configure, and manage contract lifecycles. For example, you can set up entities, configure contract clauses, templates, and terms.
- **[CLMInd Runtime All](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clmind_runtime_all.htm&release=264.0.0&type=5)**  
    Allows users to generate contract documents and manage contract lifecycles. For example, you can run contract document generation, version creation, version comparison, and contract document reconciliation.
- **[CLMInd DocuSign Runtime All](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clmind_docusign_runtime_all.htm&release=264.0.0&type=5)**  
    Allows users to perform e-signature functions. For example, you can send a contract document for e-signature.
- **[CLMInd FA Runtime All](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clmind_fa_runtime_all.htm&release=264.0.0&type=5)**  
    Allows users to create and edit frame agreements.