---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abd51023bdda427c693cef763b744d98f8f74515cb2639c923e5eb2d109fb1e8
title: CLM and DocGen Sample Permission Sets for CME
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_clm_and_docgen_sample_permission_sets_for_cme.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_clm_and_docgen_sample_permission_sets_for_cme.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09dc01a314de6c01b9a746f132efbd83ef163cf8f4796a8fdf76836f67e6cf88
description: Users don’t require access to all the features to perform their role’s tasks. For example, a runtime user doesn't need access to docusign setup and contract setup entities to run contract document generation, create versions, compare versions, reconcile contract documents, checkout, lock and unlock, and submit for contract approval. Use sample permission sets to give your users access to only the features that they require to complete their tasks.
products:
  - Communications
  - Media
  - Energy and Utilities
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d285079e37">
              <p style="margin-bottom:0;">Sample Permission Sets</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d285079e43">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d285079e37 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.comms_docgenind_design_all.htm&amp;release=264.0.0&amp;type=5" title="Allows users to create and edit document templates. For example, you can configure document clauses and templates.">DocGenInd Design All</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d285079e43 ">
              <p style="margin-bottom:0;">Allows users to create and edit document templates. For example, you can configure document clauses and templates.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d285079e37 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.comms_docgenind_runtime_all.htm&amp;release=264.0.0&amp;type=5" title="Allows users to generate documents. For example, you can create and generate proposal documents.">DocGenInd Runtime All</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d285079e43 ">
              <p style="margin-bottom:0;">Allows users to generate documents. For example, you can create and generate proposal documents.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d285079e37 ">
              <p style="margin-bottom:0;"> DocGenInd DocuSign Runtime All </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d285079e43 ">
              <p style="margin-bottom:0;">Allows users to perform e-signature functions. For example, you can send a contract document for e-signature.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d285079e37 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.comms_clmind_admin_all.htm&amp;release=264.0.0&amp;type=5" title="Allows admin users to monitor, maintain, configure, and manage contract lifecycles. For example, you can set up entities, configure contract clauses, templates, and terms.">CLMInd Admin All</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d285079e43 ">
              <p style="margin-bottom:0;">Allows admin users to monitor, maintain, configure, and manage contract lifecycles. For example, you can set up entities, configure contract terms, define contract lifecycle, and setup DocuSign.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d285079e37 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.comms_clmind_runtime_all.htm&amp;release=264.0.0&amp;type=5" title="Allows users to generate contract documents and manage contract lifecycles. For example, you can run contract document generation, version creation, version comparison, and contract document reconciliation.">CLMInd Runtime All</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d285079e43 ">
              <p style="margin-bottom:0;">Allows users to generate contract documents and manage contract lifecycles. For example, you can run contract document generation, version creation, version comparison, and contract document reconciliation.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d285079e37 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.comms_clmind_docusign_runtime_all.htm&amp;release=264.0.0&amp;type=5" title="Allows users to perform e-signature functions. For example, you can send a contract document for e-signature.">CLMInd DocuSign Runtime All</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d285079e43 ">
              <p style="margin-bottom:0;">Allows users to perform e-signature functions. For example, you can send a contract document for e-signature.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d285079e37 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.comms_clmind_fa_runtime_all.htm&amp;release=264.0.0&amp;type=5" title="Allows users to create and edit frame agreements.">CLMInd FA Runtime All</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d285079e43 ">
              <p style="margin-bottom:0;">Allow users to create and edit frame agreements.</p>
            </td>

          </tr>
        </tbody>
      </table>

[CLM and DocGen Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleView?id=ind.comms_clm_and_docgen_organization_wide_sharing_defaults.htm&release=264.0.0&type=5 "You can define the default access level for an object’s records with organization-wide sharing settings. Organization-wide sharing settings can be set separately for custom objects and some standard objects. You can set different levels of access for internal and external users for CLM and DocGen.")

[Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5&language=en_US)

[Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US)

[Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)

[Manage Permission Set Assignments](https://developer.salesforce.com/docs/atlas.en-us.securityimplguide.meta/securityimplguide/perm_sets_manage_assignments.htm)

[Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups.htm&type=5&language=en_US)

- **[DocGenInd Design All](https://help.salesforce.com/s/articleView?id=ind.comms_docgenind_design_all.htm&release=264.0.0&type=5)**  
    Allows users to create and edit document templates. For example, you can configure document clauses and templates.
- **[DocGenInd Runtime All](https://help.salesforce.com/s/articleView?id=ind.comms_docgenind_runtime_all.htm&release=264.0.0&type=5)**  
    Allows users to generate documents. For example, you can create and generate proposal documents.
- **[CLMInd Admin All](https://help.salesforce.com/s/articleView?id=ind.comms_clmind_admin_all.htm&release=264.0.0&type=5)**  
    Allows admin users to monitor, maintain, configure, and manage contract lifecycles. For example, you can set up entities, configure contract clauses, templates, and terms.
- **[CLMInd Runtime All](https://help.salesforce.com/s/articleView?id=ind.comms_clmind_runtime_all.htm&release=264.0.0&type=5)**  
    Allows users to generate contract documents and manage contract lifecycles. For example, you can run contract document generation, version creation, version comparison, and contract document reconciliation.
- **[CLMInd DocuSign Runtime All](https://help.salesforce.com/s/articleView?id=ind.comms_clmind_docusign_runtime_all.htm&release=264.0.0&type=5)**  
    Allows users to perform e-signature functions. For example, you can send a contract document for e-signature.
- **[CLMInd FA Runtime All](https://help.salesforce.com/s/articleView?id=ind.comms_clmind_fa_runtime_all.htm&release=264.0.0&type=5)**  
    Allows users to create and edit frame agreements.