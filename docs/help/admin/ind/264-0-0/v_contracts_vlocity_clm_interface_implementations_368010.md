---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9122f77300fcdb6090725d4f8f56101d20ef542ab5e26e1d8bc4427acf3b0bea
title: Vlocity CLM Interface Implementations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_vlocity_clm_interface_implementations_368010.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_vlocity_clm_interface_implementations_368010.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcb8a10a85156d124f59c3bd85d1bf0ee39c6fb0e3bf6ccaf08b26dae06cfe7b
description: The core of the Vlocity open architecture is the interface and implementation paradigm. An interface is a call out to business logic. The implementation is that business logic. Vlocity CLM uses several interfaces and implementations. Using the interfaces and implementations paradigm, you can change Vlocity CLM business logic. For example, you can control the default document template for any contract type, specify which lines from the parent object appear in the contract, and so on.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Vlocity CLM Interface Implementations

The core of the Vlocity open architecture is the interface and implementation paradigm. An interface is a call out to business logic. The implementation is that business logic. Vlocity CLM uses several interfaces and implementations. Using the interfaces and implementations paradigm, you can change Vlocity CLM business logic. For example, you can control the default document template for any contract type, specify which lines from the parent object appear in the contract, and so on.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Vlocity CLM Interface Implementations">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137633e29">
            <p style="margin-bottom:0;">Interface</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137633e34">
            <p style="margin-bottom:0;">Implementations</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137633e39">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e29 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_getconditionaltemplatesectionsinterface_653619.htm&amp;type=5" target="_blank">GetConditionalTemplateSectionsInterface</a>
            </p>
          </td>
          <td data-label="Implementations" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e34 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_defaultgetconditionaltemplatesections_659082.htm&amp;type=5" target="_blank">DefaultGetConditionalTemplateSections</a>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e39 ">
            <p style="margin-bottom:0;">When applying a template to a contract document,
              Vlocity CLM can dynamically get conditional sections.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e29 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_getcontractsignaturerequiredinterface_653691.htm&amp;type=5" target="_blank">GetContractSignatureRequiredInterface</a>
            </p>
          </td>
          <td data-label="Implementations" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e34 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_defaultcontractsignaturerequiredimpl_658973.htm&amp;type=5" target="_blank">DefaultContractSignatureRequiredImpl</a>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e39 ">
            <p style="margin-bottom:0;">If a quote has contracts associated with it,
              determines if an order can be created or if contracts must be signed
              first.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e29 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_getcontractterminterface_653825.htm&amp;type=5" target="_blank">GetContractTermInterface</a>
            </p>
          </td>
          <td data-label="Implementations" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e34 ">
            <p>
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_defaultgetcontracttermimplementation_659104.htm&amp;type=5" target="_blank">DefaultGetContractTermImplementation</a>
            </p>
            <p>GetContractTermFromMatrix</p>
            <p style="margin-bottom:0;">Implementation</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e39 ">
            <p style="margin-bottom:0;">When a contract is created and the contract term is
              not specified, dynamically assigns the contract term.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e29 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_getdocumenttemplatelistinterface_653955.htm&amp;type=5" target="_blank">GetDocumentTemplateListInterface</a>
            </p>
          </td>
          <td data-label="Implementations" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e34 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_defaultgettemplatelistimplementation_659190.htm&amp;type=5" target="_blank">DefaultGetTemplateListImplementation</a>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e39 ">
            <p style="margin-bottom:0;">Enables a user to choose a template to attach to a
              contract document in the run time user interface.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e29 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_getframecontractquerywhereclauseinterface_654010.htm&amp;type=5" target="_blank">GetFrameContractQueryWhereClauseInterface</a>
            </p>
          </td>
          <td data-label="Implementations" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e34 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_defaultgetframecontractwhereclause_659127.htm&amp;type=5" target="_blank">DefaultGetFrameContractWhereClause</a>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e39 ">
            <p style="margin-bottom:0;">Uses a query where clause to find applicable frame
              contracts to apply to opportunities, orders, and quotes.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e29 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_getitemslistinterface_654076.htm&amp;type=5" target="_blank">GetItemsListInterface</a>
            </p>
          </td>
          <td data-label="Implementations" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e34 ">
            <p>
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_defaultgetitemsimplementation_659140.htm&amp;type=5" target="_blank">DefaultGetItemsImplementation</a>
            </p>
            <p>GetItemsBasedOnTrack</p>
            <p style="margin-bottom:0;">AgreementFlag</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e39 ">
            <p style="margin-bottom:0;">When a contract is created for an opportunity, order,
              or quote, selectively copies the opportunity, order, or quote line items to
              the contract line items.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e29 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_getproductlistinterface_654384.htm&amp;type=5" target="_blank">GetProductListInterface</a>
            </p>
          </td>
          <td data-label="Implementations" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e34 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_defaultgetproductlistimplementation_659178.htm&amp;type=5" target="_blank">DefaultGetProductListImplementation</a>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e39 ">
            <p style="margin-bottom:0;">Gets the list of products to choose as conditions for
              contract template sections.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e29 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_getupdatecontractlistinterface_654487.htm&amp;type=5" target="_blank">GetUpdateContractListInterface</a>
            </p>
          </td>
          <td data-label="Implementations" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e34 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_defaultgetupdatecontractlistimpl_659201.htm&amp;type=5" target="_blank">DefaultGetUpdateContractListImpl</a>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e39 ">
            <p style="margin-bottom:0;">Gets the list of contracts to be updated, when an
              opportunity, order, or quote is updated by adding or removing line
              items.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e29 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_iscontractdocumenteditableinterface_654766.htm&amp;type=5" target="_blank">IsContractDocumentEditableInterface</a>
            </p>
          </td>
          <td data-label="Implementations" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e34 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_defaultiscontractdocumenteditableimpl_659212.htm&amp;type=5" target="_blank">DefaultIsContractDocumentEditableImpl</a>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e39 ">
            <p style="margin-bottom:0;">Determines whether a contract document can be
              changed.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e29 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_opportunitycontractflagrollupinterface_655658.htm&amp;type=5" target="_blank">OpportunityContractFlagRollupInterface</a>
            </p>
          </td>
          <td data-label="Implementations" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e34 ">
            <p>DefaultOpportunityRollup</p>
            <p style="margin-bottom:0;">ContractFlag</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e39 ">
            <p style="margin-bottom:0;">Determines when to flag the opportunity as contract-
              required</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e29 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_ordercontractflagrollupinterface_655764.htm&amp;type=5" target="_blank">OrderContractFlagRollupInterface</a>
            </p>
          </td>
          <td data-label="Implementations" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e34 ">
            <p>DefaultOrderItemRollup</p>
            <p style="margin-bottom:0;">ContractFlag</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e39 ">
            <p style="margin-bottom:0;">Determines when to flag an order as
              contract-required. If there is no implementation for this interface, the
              order is not flagged.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e29 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_quotecontractflagrollupinterface_656784.htm&amp;type=5" target="_blank">QuoteContractFlagRollupInterface</a>
            </p>
          </td>
          <td data-label="Implementations" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e34 ">
            <p>DefaultQuoteLineItemRollup</p>
            <p style="margin-bottom:0;">ContractFlag</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e39 ">
            <p style="margin-bottom:0;">Determines when to flag a quote as contract-required.
              If there is no implementation for this interface, the quote is not
              flagged.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e29 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_renewcontractbatchjobprocessinterface_656838.htm&amp;type=5" target="_blank">RenewContractBatchJobProcessInterface</a>
            </p>
          </td>
          <td data-label="Implementations" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e34 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_defaultcontractrenewalprocess_658949.htm&amp;type=5" target="_blank">DefaultContractRenewalProcess</a>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e39 ">
            <p style="margin-bottom:0;">Processes the list of contracts that are ready for
              renewal.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e29 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_renewcontractbatchjobqueryinterface_656886.htm&amp;type=5" target="_blank">RenewContractBatchJobQueryInterface</a>
            </p>
          </td>
          <td data-label="Implementations" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e34 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleview?id=ind.v_dev_t_defaultcontractrenewalquery_658960.htm&amp;type=5" target="_blank">DefaultContractRenewalQuery</a>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137633e39 ">
            <p style="margin-bottom:0;">Returns the query that gets a list of contracts that
              are ready for renewal.</p>
          </td>
        </tr>
      </tbody>
    </table>