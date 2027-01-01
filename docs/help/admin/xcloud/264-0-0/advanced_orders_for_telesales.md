---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90de7f229f6986a468f535a189ffee6184a855a3f0e7273b08f3b59fb0617ab9
title: Advanced Orders for Telesales
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_for_telesales.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_for_telesales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45e834ef3d10e49ac9d484becdf44b455104b460f6ca84b8bf6cf2a08f632cc1
description: Create and manage complex B2B sales orders through guided workflows with automated pricing and product qualification, so that captured orders match final ERP invoices and fulfillment rules.
release: "264"
---
# Advanced Orders for Telesales

Create and manage complex B2B sales orders through guided workflows with automated pricing and product qualification, so that captured orders match final ERP invoices and fulfillment rules.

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

Advanced Orders for Telesales provides a high-performance order entry framework for high-volume telesales environments. It delivers consistent, automated order validation and pricing calculations that mirror your backend ERP system.

In consumer goods and manufacturing operations, manual lookups and order entry errors cause costly returns, credits, and fulfillment delays. Advanced Orders for Telesales removes this friction by enforcing uniform order specifications, assortment listings, unit of measure rules, and delivery validations directly within the Service Console for Telesales.

## Key Capabilities

Use Advanced Orders for Telesales to configure standardized ordering processes and guided execution workflows.

Guided Order Creation

Start guided order workflows directly from a customer account record to capture commercial context automatically.

Reusable Order Specifications

Enforce business rules, valid date windows, allowed orderer types (Direct or Indirect), and required wholesaler fulfillment accounts per order template.

Runtime Product Qualification

Dynamically evaluate product eligibility by business market during order capture using built-in decision tables and qualification plans.

Assortment-Based Product Selection

Restrict or suggest orderable items based on agreed customer account listings or physical warehouse inventory levels.

Suggested Quantities

Automatically recommend line-item quantities based on historical order averages from past active orders.

Flexible Units of Measure

Support multiple packaging levels (such as cases, pallets, or individual units) per product, with configurable default order units and package-specific pricing.

Delivery Date Validation

Automatically validate requested delivery dates against minimum and maximum lead-time rules and allowed delivery days.

Order Status Lifecycle

Progress orders through standard lifecycle stages from Draft to Activated, locking released orders against unauthorized edits and queuing them for backend ERP fulfillment.