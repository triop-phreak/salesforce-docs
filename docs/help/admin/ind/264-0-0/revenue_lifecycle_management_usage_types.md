---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed2329283a344743ed35b1263271fe701c145d49728584bf54815d91a4d1fae7
title: Revenue Cloud Billable Usage Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_lifecycle_management_usage_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_lifecycle_management_usage_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33c25f2c8cb72888628f1c94feffdb4ff4821551e8502f6afcf17f69b24c23a0
description: Usage of certain Revenue Cloud features impacts your event credit consumption. For more information on how usage is billed, refer to your contract or contact your account executive.
products:
  - Revenue Cloud
release: "264"
---
# Revenue Cloud Billable Usage Types

Usage of certain Revenue Cloud features impacts your event credit consumption. For more information on how usage is billed, refer to your contract or contact your account executive.

## Event Credit Usage

When you purchase a Revenue Cloud Advanced or Revenue Cloud Billing license, events are granted upon activation of the contract. The number of credits consumed is based on the number of units used for each usage type, multiplied by the multiplier listed on the rate card for that usage type.

## Internal and External Use

Revenue Cloud calculates event credit usage based on the type of use.

- Internal use: Actions performed by users with a Revenue Cloud Advanced license.
- External use: Actions performed by users who process, query, or analyze records by using APIs directly, outside a Salesforce user experience. External use also includes usage for these scenarios.
    - Users with member-based or login-based licenses to partner communities without a Revenue Cloud for Partner Communities license.
    - Users with member-based or login-based licenses to customer communities without a Revenue Cloud for Self-Service license or a Revenue Cloud for Customer Communities license.
    - Users with a B2B Commerce Advanced license and without a Revenue Cloud for Self-Service license.

## Billable Usage Types

If you've purchased a Revenue Cloud Advanced or Revenue Cloud Billing license, you're billed for these usage types.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222116e102">Usage Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222116e105">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222116e108">Internal Use</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222116e111">External Use</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222116e114">Rate Card</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222116e118"> Conditions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e102 ">Pricing</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e105 ">
              <p>Usage is calculated based on the invocation of Pricing APIs that lead to a
                successful pricing attempt.</p>
              <p style="margin-bottom:0;">A pricing API call is considered successful even if certain lines in a
                transaction aren't priced, which can happen due to misconfiguration or inability
                to get relevant price information. A pricing API call is successful when an
                attempt is made to price a line item, and either the price is calculated and
                returned, or an error code is logged.</p>
            </td>

            <td data-label="Internal Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e108 ">Not Billed</td>

            <td data-label="External Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e111 ">Billed</td>

            <td data-label="Rate Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e114 "><a href="https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/pricing/rev-cloud-revenue-events-rate-card-june-2026.pdf" target="_blank">Salesforce Revenue Events</a></td>

            <td data-label="Conditions" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d222116e118 ">Review the external use details in the Internal and External Use
              section.</td>

          </tr>
          <tr class="">
            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e102 ">Configuration</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e105 ">Usage is calculated based on the invocation of Configuration APIs through the user interface or through headless integration.</td>

            <td data-label="Internal Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e108 ">Not Billed</td>

            <td data-label="External Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e111 ">Billed</td>

            <td data-label="Rate Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e114 "><a href="https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/pricing/rev-cloud-revenue-events-rate-card-june-2026.pdf" target="_blank">Salesforce Revenue Events</a></td>

          </tr>
          <tr class="">
            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e102 ">Create Quotes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e105 ">
              <p>Usage is calculated based on the number of <span>Revenue Cloud</span> Quote records created by
                using <span>Revenue Cloud</span>APIs.</p>
              <p style="margin-bottom:0;">A quote is‌ considered a <span>Revenue Cloud</span> quote if it has the Revenue Lifecycle
                Management application usage assignment.</p>
            </td>

            <td data-label="Internal Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e108 ">Not Billed</td>

            <td data-label="External Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e111 ">Billed</td>

            <td data-label="Rate Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e114 "><a href="https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/pricing/rev-cloud-revenue-events-rate-card-june-2026.pdf" target="_blank">Salesforce Revenue Events</a></td>

          </tr>
          <tr class="">
            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e102 ">Create Orders</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e105 ">
              <p>Usage is calculated based on the number of <span>Revenue Cloud</span> Order records created by
                using <span>Revenue Cloud</span> APIs.</p>
              <p style="margin-bottom:0;">An order is‌ considered a <span>Revenue Cloud</span> order if it has the Revenue
                Lifecycle Management application usage assignment.</p>
            </td>

            <td data-label="Internal Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e108 ">Not Billed</td>

            <td data-label="External Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e111 ">Billed</td>

            <td data-label="Rate Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e114 "><a href="https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/pricing/rev-cloud-revenue-events-rate-card-june-2026.pdf" target="_blank">Salesforce Revenue Events</a></td>

          </tr>
          <tr class="">
            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e102 ">Manage Contracts</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e105 ">
              <p>Usage is calculated based on the number of <span>Revenue Cloud</span> contract records.</p>
              <p style="margin-bottom:0;">A contract is considered as a <span>Revenue Cloud</span> contract if it has the
                Revenue Lifecycle Management application usage assignment.</p>
            </td>

            <td data-label="Internal Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e108 ">Not Billed</td>

            <td data-label="External Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e111 ">Billed</td>

            <td data-label="Rate Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e114 "><a href="https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/pricing/rev-cloud-revenue-events-rate-card-june-2026.pdf" target="_blank">Salesforce Revenue Events</a></td>

          </tr>
          <tr class="">
            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e102 ">Orchestrate Orders or Dynamic Revenue Orchestration Invocations</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e105 ">
              <p>Usage is calculated each time <a href="https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/actions_obj_submit_order.htm" target="_blank">the Submit Order action</a> submits an order
                with the Revenue Lifecycle Management usage type to Dynamic Revenue Orchestrator
                (DRO). This includes submitting a new order, or amending or canceling an in-flight
                order or any other order. See <a href="https://help.salesforce.com/s/articleView?id=ind.dro_run_time_administration.htm&amp;language=en_US" target="_blank">Submit Orders for Decomposition and Order
                  Fulfillment</a>.</p>
              <p style="margin-bottom:0;">Creating, amending, or canceling an order without
                submitting it to DRO does not count as DRO usage.</p>
            </td>

            <td data-label="Internal Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e108 ">Billed</td>

            <td data-label="External Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e111 ">Billed</td>

            <td data-label="Rate Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e114 ">
              <p>If you've purchased subscriptions that don't include Dynamic Revenue Orchestrations, you're
                billed based on <a href="https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/pricing/rev-cloud-revenue-events-rate-card-june-2026.pdf" target="_blank">Salesforce Revenue Events</a>.</p>
              <p style="margin-bottom:0;">If you've purchased subscriptions that include Dynamic Revenue Orchestrations, you're billed
                based on <a href="https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/pricing/rev-cloud-dro-rate-card-june-2026.pdf" target="_blank">Dynamic Revenue Orchestrations</a>.</p>
            </td>

            <td data-label="Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e118 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Usage Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d222116e102 ">Manage Invoices</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e105 ">
              <p>If you have the Revenue Cloud Advanced license, usage is calculated based
                on the Invoice records that are created.</p>
              <p style="margin-bottom:0;">If you have the Revenue Cloud
                Billing license, usage is calculated based on the positive amount of all the
                posted Invoice Line records that are created. Credits aren't reversed if you post
                invoices and void them later.</p>
            </td>

            <td data-label="Internal Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e108 ">Billed</td>

            <td data-label="External Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e111 ">Billed</td>

            <td data-label="Rate Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e114 ">
              <p><a href="https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/pricing/rev-cloud-revenue-events-rate-card-june-2026.pdf" target="_blank">Salesforce Revenue Events</a> for the Revenue
                Cloud Advanced license</p>
              <p style="margin-bottom:0;"><a href="https://www.salesforce.com/sales/revenue-cloud-billing/rate-cards/" target="_blank">Billing Events</a> for the Revenue Cloud
                Billing license</p>
            </td>

            <td data-label="Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e118 ">These usage type and rate cards don't apply if you've purchased subscriptions
              that include Billing Events.</td>

          </tr>
          <tr class="">
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e105 ">Usage is calculated based on the positive amount of all the posted Invoice Line records that are created. Credits aren't reversed if you post invoices and void them later.</td>

            <td data-label="Internal Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e108 ">Billed</td>

            <td data-label="External Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e111 ">Not Applicable</td>

            <td data-label="Rate Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e114 "><a href="https://www.salesforce.com/sales/revenue-cloud-billing/rate-cards/" target="_blank">Billing Events</a></td>

            <td data-label="Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e118 ">This usage type and rate card apply only if you've purchased subscriptions that
              include Billing Events.</td>

          </tr>
          <tr class="">
            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e102 ">Revenue Cloud Price Per Order (PPO)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e105 ">Usage is calculated based on the number of orders processed through your self-service channel. Each completed order counts as one unit regardless of order value.</td>

            <td data-label="Internal Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e108 ">Not Applicable</td>

            <td data-label="External Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e111 ">Billed</td>

            <td data-label="Rate Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e114 "><a href="https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/pricing/rev-cloud-self-service-ppo-rate-card-june-2026.pdf" target="_blank">Revenue Cloud for Self-Service PPO</a></td>

            <td data-label="Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e118 ">This usage type and rate card apply only if you've purchased the Revenue Cloud
              Price Per Order license.</td>

          </tr>
          <tr class="">
            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e102 ">Revenue Cloud Gross Merchandise Value (GMV)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e105 ">Usage is calculated based on the total dollar value of orders processed through your self-service channel. GMV is the total revenue from your storefront, minus tax and shipping charges. Any discounts or coupons are deducted before calculating GMV. Returns and exchanges aren't refunded.</td>

            <td data-label="Internal Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e108 ">Not Applicable</td>

            <td data-label="External Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e111 ">Billed</td>

            <td data-label="Rate Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e114 "><a href="https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/pricing/rev-cloud-self-service-gmv-rate-card-june-2026.pdf" target="_blank">Revenue Cloud for Self-Service GMV</a></td>

            <td data-label="Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d222116e118 ">This usage type and rate card apply only if you've purchased the Revenue Cloud
              Gross Merchandise Value (GMV) license.</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Document Generation isn't billed for Revenue Cloud Advanced or Revenue Cloud Billing licenses. See [DocGenPlus Add-On Licenses for Salesforce Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_metered_addon_license.htm&language=en_US).