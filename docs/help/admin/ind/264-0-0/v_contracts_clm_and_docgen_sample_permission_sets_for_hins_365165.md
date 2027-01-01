---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 853799da0b33d9ea20a93f3fd04e9ace27788dba89734847bdda88fde891ed61
title: CLM and DocGen Sample Permission Sets for HINS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_clm_and_docgen_sample_permission_sets_for_hins_365165.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_sample_permission_sets_for_hins_365165.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30ef66a329811f7bdf0fd8702788d499011bee40b19bd947e3131eff1769fc28
description: Users don’t require access to all the features to perform their role’s tasks. For example, a runtime user doesn't need access to docusign setup and contract setup entities to run contract document generation, create versions, compare versions, reconcile contract documents, checkout, lock and unlock, and submit for contract approval. Use sample permission sets to give your users access to only the features that they require to complete their tasks.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# CLM and DocGen Sample Permission Sets for HINS

Users don’t require access to all the features to perform their role’s tasks. For example, a runtime user doesn't need access to docusign setup and contract setup entities to run contract document generation, create versions, compare versions, reconcile contract documents, checkout, lock and unlock, and submit for contract approval. Use sample permission sets to give your users access to only the features that they require to complete their tasks.

The table lists the recommended sample permission sets and their descriptions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84900e31">
              <p style="margin-bottom:0;">Sample Permission Sets</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84900e36">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d84900e31 ">
              <p style="margin-bottom:0;"> <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_docgenind_design_all_sample_permission_set_365227.htm&amp;release=264.0.0&amp;type=5" title="Allows users to create and edit document templates. For example, you can configure document clauses and templates.">DocGenInd Design All</a>
              </p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84900e36 ">
              <p style="margin-bottom:0;">Allows users to create and edit document templates. For example, you can configure document clauses and templates.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d84900e31 ">
              <p style="margin-bottom:0;"> <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_docgenind_runtime_all_sample_permission_set_365349.htm&amp;release=264.0.0&amp;type=5" title="Allows users to generate documents. For example, you can create and generate proposal documents.">DocGenInd Runtime All</a>
              </p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84900e36 ">
              <p style="margin-bottom:0;">Allows users to generate documents. For example, you can create and generate proposal documents.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d84900e31 ">
              <p style="margin-bottom:0;"> <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_docgenind_docusign_runtime_all_sample_permission_set_365482.htm&amp;release=264.0.0&amp;type=5" title="Allows users to perform e-signature functions. For example, you can send a contract document for e-signature.">DocGenInd DocuSign Runtime All</a>
              </p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84900e36 ">
              <p style="margin-bottom:0;">Allows users to perform e-signature functions. For example, you can send a contract document for e-signature.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d84900e31 ">
              <p style="margin-bottom:0;"> <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_clmind_admin_all_sample_permission_set_365582.htm&amp;release=264.0.0&amp;type=5" title="Allows admin users to monitor, maintain, configure, and manage contract lifecycles. For example, you can set up entities, configure contract clauses, templates, and terms.">CLMInd Admin All</a>
              </p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84900e36 ">
              <p style="margin-bottom:0;">Allows admins to monitor, maintain, configure, and manage contract lifecycles. For example, you can set up entities, configure contract clauses, templates, and terms.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d84900e31 ">
              <p style="margin-bottom:0;"> <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_clmind_docusign_runtime_all_sample_permission_set_365974.htm&amp;release=264.0.0&amp;type=5" title="Allows users to perform e-signature functions. For example, you can send a contract document for e-signature.">CLMInd Runtime All</a>
              </p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84900e36 ">
              <p style="margin-bottom:0;">Allows users to generate contract documents and manage contract lifecycles. For example, you can run contract document generation, version creation, version comparison, and contract document reconciliation.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d84900e31 ">
              <p style="margin-bottom:0;"> <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_clmind_docusign_runtime_all_sample_permission_set_365974.htm&amp;release=264.0.0&amp;type=5" title="Allows users to perform e-signature functions. For example, you can send a contract document for e-signature.">CLMInd DocuSign Runtime All</a>
              </p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84900e36 ">
              <p style="margin-bottom:0;">Allows users to perform e-signature functions. For example, you can send a contract document for e-signature.</p>
            </td>
          </tr>
        </tbody>
      </table>

## See Also

[Permission Sets](https://help.salesforce.com/s/articleview?id=platform.perm_sets_overview.htm&type=5)

[Manage Permission Set Assignments](https://developer.salesforce.com/docs/atlas.en-us.securityimplguide.meta/securityimplguide/perm_sets_manage_assignments.htm)

- **[DocGenInd Design All Sample Permission Set](https://help.salesforce.com/s/articleView?id=ind.v_contracts_docgenind_design_all_sample_permission_set_365227.htm&release=264.0.0&type=5)**  
    Allows users to create and edit document templates. For example, you can configure document clauses and templates.
- **[DocGenInd Runtime All Sample Permission Set](https://help.salesforce.com/s/articleView?id=ind.v_contracts_docgenind_runtime_all_sample_permission_set_365349.htm&release=264.0.0&type=5)**  
    Allows users to generate documents. For example, you can create and generate proposal documents.
- **[DocGenInd DocuSign Runtime All Sample Permission Set](https://help.salesforce.com/s/articleView?id=ind.v_contracts_docgenind_docusign_runtime_all_sample_permission_set_365482.htm&release=264.0.0&type=5)**  
    Allows users to perform e-signature functions. For example, you can send a contract document for e-signature.
- **[CLMInd Admin All Sample Permission Set](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clmind_admin_all_sample_permission_set_365582.htm&release=264.0.0&type=5)**  
    Allows admin users to monitor, maintain, configure, and manage contract lifecycles. For example, you can set up entities, configure contract clauses, templates, and terms.
- **[CLMInd Runtime All Sample Permission Set](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clmind_runtime_all_sample_permission_set_365739.htm&release=264.0.0&type=5)**  
    Allows users to generate contract documents and manage contract lifecycles. For example, you can run contract document generation, version creation, version comparison, and contract document reconciliation.
- **[CLMInd DocuSign Runtime All Sample Permission Set](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clmind_docusign_runtime_all_sample_permission_set_365974.htm&release=264.0.0&type=5)**  
    Allows users to perform e-signature functions. For example, you can send a contract document for e-signature.