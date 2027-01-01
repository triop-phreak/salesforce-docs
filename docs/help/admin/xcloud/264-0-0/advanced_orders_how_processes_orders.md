---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1c32f84142690f77cae5253ef3071041270d7f287111de62747828ede9bdb9d
title: How Advanced Orders for Telesales Processes Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_how_processes_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_how_processes_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01f69575ae83dd95cdce8e0de82627def265336e5f2cb596be982193874106a9
description: Follow the step-by-step sequence the Advanced Orders for Telesales framework runs to turn an account interaction into an ERP-consistent, released order.
release: "264"
---
# How Advanced Orders for Telesales Processes Orders

Follow the step-by-step sequence the Advanced Orders for Telesales framework runs to turn an account interaction into an ERP-consistent, released order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_editions_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a></p>
          </td>

        </tr>
      </tbody>
    </table>

Advanced Orders uses a structured execution sequence that mirrors your enterprise order-management and fulfillment behavior. The framework evaluates business rules, market scoping, customer listings, stock point availability, historical suggestivity, and pricing procedures in a configurable, step-by-step sequence.

## Order Processing Workflow

When a sales representative or an API initiates, configures, and releases an order, order capture runs this sequence:

1. **Order Initiation and Scoping:** The framework captures the customer account context and validates the ordering representative's assigned market against the account's market boundaries via the Internal Organization Unit (InternalOrgUnitUser and AccountInternalOrgUnit).
2. **Template and Orderer Validation:** The framework resolves the selected Order Specification (OrderSpec) and verifies that AccountRole.AllowedOrdererType (Direct vs. Indirect) matches the template's authorized orderer rules (AllowedOrdererTypes). If an indirect order is selected, the required fulfillment wholesaler (FulfillmentAccountId) is validated against account relationships (AccountAccountRelation).
3. **Context Hydration:** The framework populates the runtime discovery context (MACZProductDiscoveryContext or ProductDiscoveryContext) with account hierarchy nodes, location parameters, catalog IDs, and IOU attributes.
4. **Assortment and Listing Resolution:** The framework executes the Order Rule Framework to evaluate applicable product authorization lists:
    - Account Assortments: Traverses corporate listings assigned directly or inherited across parent/child accounts using AccountFlattenedHierarchy (StoreAssortment).
    - Location Assortments: Evaluates physical warehouse inventory linked to the account via AssociatedLocation (LocationAssortment).
    - Closed Listing Check: Enforces OrderItemSpec.IsClosedAuthorizationList to restrict selection strictly to pre-qualified items.
5. **Search Index Query:** The framework queries indexed product catalog data (via Product Discovery search indexing) to return fast keyword search results and dynamic facets across authorized assortment SKUs.
6. **Quantity Suggestion Engine:** If historical suggestivity is enabled, the framework scans past orders referencing the same account and template within the configured lookback window (LookbackPeriodInDays). It filters only past orders in Activated status, computes the average quantity per product and Unit of Measure (UOM), and pre-fills item recommendations on the order grid.
7. **Transaction Payload and Pricing Execution:** As items and quantities are added in specific packaging units (ProductUnitOfMeasure), the framework executes the pricing engine. Post-hook execution reads calculated ListPrice / NetUnitPrice and maps per-UOM prices (via ProductUOMParentReference linkage) onto each ProductDTO response.
8. **Delivery Lead-Time Validation:** Upon entry of the requested delivery date, the framework evaluates lead-time rules (MinLeadTime, MaxLeadTime, ShouldChkDeliveryDate, and weekday permissions). If the date falls outside operational windows, an inline validation error blocks submission.
9. **Release and ERP Replication:** The representative releases the order. The framework advances the lifecycle status from Draft to Activated, locks the record against direct edits via sharing rules, and exposes the finalized transaction payload to platform Order APIs for ERP replication, fulfillment, and billing.