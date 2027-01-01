---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b14497300058b7bca3ace9373051c99129bc5ce2a43353423113cbae6dc6ea50
title: Modify Layout Session Variables to Display Enterprise Sales Management UI Changes (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_layout_session_variables_64186.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_layout_session_variables_64186.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0b1449a541520944ee5db461c7f7f02874d7e481021b1bb0ac5f23e48d5ffcb
description: Clone and modify the b2bSampleApp card to display changes you make to your Enterprise Sales Management UI.
products:
  - Communications
release: "264"
---
# Modify Layout Session Variables to Display Enterprise Sales Management UI Changes (Managed Package)

Clone and modify the b2bSampleApp card to display changes you make to your Enterprise Sales Management UI.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

In the b2bSampleApp card, the Layout Session Variables section contains the session variables used for passing input to the LWCs for fetching data or for table column configuration.

Here's what each of these session variables is used for.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76470e60">
              <p style="margin-bottom:0;">Session Variable Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76470e66">
              <p style="margin-bottom:0;">Session Variable Nodes</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76470e72">
              <p style="margin-bottom:0;">LWC</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76470e78">
              <p style="margin-bottom:0;">Usage</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Session Variable Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e60 ">
              <p style="margin-bottom:0;">b2bOfferConfig</p>
            </td>

            <td data-label="Session Variable Nodes" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e66 ">
              <p>fields&nbsp;</p>
              <p style="margin-bottom:0;">APIConfig</p>
            </td>

            <td data-label="LWC" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e72 ">
              <p style="margin-bottom:0;">b2bOfferConfig</p>
            </td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e78 ">
              <p>The <code>fields</code> node passes the pricing column names in the Configure Cart screen.&nbsp;</p>
              <p><code>addProductToCart</code>: consumes the&nbsp;<code>APIConfig</code> node and <code>fields</code> node data for adding products to the working cart.</p>
              <p><code>updateLineItem</code>: consumes the <code>APIConfig</code> node and <code>fields</code> node data for updating the line items to the working cart.</p>
              <p style="margin-bottom:0;"><code>deleteLineItem</code>: consumes the&nbsp;<code>APIConfig</code> node and <code>fields</code> node data for deleting the line items in the working cart.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Session Variable Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e60 ">
              <p style="margin-bottom:0;">b2bProductItem</p>
            </td>

            <td data-label="Session Variable Nodes" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e66 ">
              <p style="margin-bottom:0;">None</p>
            </td>

            <td data-label="LWC" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e72 ">
              <p style="margin-bottom:0;">b2bProductItem</p>
            </td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e78 ">
              <p style="margin-bottom:0;">Not used.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Session Variable Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e60 ">
              <p style="margin-bottom:0;">b2bItemsList</p>
            </td>

            <td data-label="Session Variable Nodes" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e66 ">
              <p style="margin-bottom:0;">APIConfig</p>
            </td>

            <td data-label="LWC" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e72 ">
              <p style="margin-bottom:0;">b2bItemsList</p>
            </td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e78 ">
              <p>Passes input to create the working cart input object.</p>
              <p><code>createWorkingCart</code>: consumes the <code>APIConfig</code> node data for creating a working cart.</p>
              <p style="margin-bottom:0;"><code>getCartProducts</code>: consumes the <code>APIConfig</code> node data for fetching offers to add to the working cart.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Session Variable Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e60 ">
              <p style="margin-bottom:0;">b2bCategoriesList</p>
            </td>

            <td data-label="Session Variable Nodes" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e66 ">
              <p style="margin-bottom:0;">APIConfig</p>
            </td>

            <td data-label="LWC" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e72 ">
              <p style="margin-bottom:0;">b2bCategoriesList</p>
            </td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e78 ">
              <p>Passes the input fields required to get offer catalogs.</p>
              <p style="margin-bottom:0;"><code>getCatalogs</code>: consumes the&nbsp;<code>APIConfig</code> node data for getting the offer catalog.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Session Variable Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e60 ">
              <p style="margin-bottom:0;">b2bQuoteSummaryConfig</p>
            </td>

            <td data-label="Session Variable Nodes" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e66 ">
              <p>columnMap</p>
              <p style="margin-bottom:0;">groupMap</p>
            </td>

            <td data-label="LWC" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e72 ">
              <p style="margin-bottom:0;">b2bQuoteSummary</p>
            </td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e78 ">
              <p style="margin-bottom:0;"><code>b2bQuoteSummary</code>: consumes the <code>columnMap</code> and <code>groupMap</code> to get the data table columns configured.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Session Variable Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e60 ">
              <p style="margin-bottom:0;">b2bCartSummaryProposal</p>
            </td>

            <td data-label="Session Variable Nodes" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e66 ">
              <p style="margin-bottom:0;">None</p>
            </td>

            <td data-label="LWC" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e72 ">
              <p style="margin-bottom:0;">b2bCartSummary</p>
            </td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e78 ">
              <p style="margin-bottom:0;">Passes the proposal generation URL.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Session Variable Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e60 ">b2bOrderSummaryConfig</td>

            <td data-label="Session Variable Nodes" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e66 ">
              <p>columnMap</p>
              <p style="margin-bottom:0;">groupMap</p>
            </td>

            <td data-label="LWC" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e72 ">b2bQuoteSummary</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d76470e78 ">
              <p>Customizes the Summary tab of the Enterprise Order Page. </p>
              <p style="margin-bottom:0;"><code>b2bQuoteSummary</code>: consumes the <code>columnMap</code> and <code>groupMap</code> to get the data table columns configured.</p>
            </td>

          </tr>
        </tbody>
      </table>