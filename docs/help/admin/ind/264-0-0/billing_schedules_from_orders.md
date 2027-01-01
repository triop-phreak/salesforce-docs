---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e38a3227e418fb816b84d8f17b0e4555a0679dbf4b2c3127e8e2257b974af6ea
title: Generate Billing Schedules from Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_schedules_from_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_schedules_from_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4467b362a243e18f07c53e2aead9652ae35000cdc4546028e49a7c3295036bb
description: Generate billing schedules from orders by using a flow or an API. To automatically trigger the generation of billing schedules when the order is activated, use the Order to Billing Schedule flow. To generate billing schedules for orders by using API, use Create Billing Schedules for Orders API or Create Standalone Billing Schedules API.
products:
  - Revenue Cloud
release: "264"
---
# Generate Billing Schedules from Orders

Generate billing schedules from orders by using a flow or an API. To automatically trigger the generation of billing schedules when the order is activated, use the Order to Billing Schedule flow. To generate billing schedules for orders by using API, use Create Billing Schedules for Orders API or Create Standalone Billing Schedules API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Revenue Cloud</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Order To Billing Schedule flow template and Create Billing Schedules for Orders API are available with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the <span>Revenue Cloud</span> Advanced license or the <span>Revenue Cloud</span> Billing license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d248514e87">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d248514e87 ">To use Order To Billing Schedule flow template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d248514e87 ">
              <p>Billing Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Billing Operations User permission
                set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d248514e87 ">To use Create Billing Schedules for Orders API:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d248514e87 ">
              <p>Create Billing Schedules From Billing Transactions API permission
              </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Context Service Runtime permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d248514e87 ">To generate billing schedules for usage-based charge types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d248514e87 ">
              <p>Product Catalog Management Viewer permission set</p>
              <p> OR </p>
              <p style="margin-bottom:0;">Usage Management
                Runtime permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important

Use the Order to Billing Schedules API and Order to Billing Schedules flow for any new sale, amendments, renewals, or cancellations that originate from Revenue Cloud orders and assets.

## Use Order to Billing Schedule Flow

Use the Order to Billing Schedule flow to automatically generate billing schedules and billing schedule groups from order items as soon as orders are activated.

Save a version of the out-of-the-box Order to Billing Schedule flow and activate it. When you clone the flow, we recommend that you include Custom in the name to distinguish it from out-of-the-box flows.

When an order is activated, two flows—Order to Asset and Order to Billing Schedule—are triggered. The Order to Billing Schedule flow then generates a billing schedule group and a billing schedule for the order.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note As a best practice, we recommend that you use only one active flow to generate billing schedules. If there are multiple active flows, duplicate billing schedules get generated for the same order.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note To generate billing schedules with correct addresses after State and Country/Territory Picklists are enabled, edit legal entities that already have an address. Select the country and state from the picklists, and then save. See [Create Legal Entities](https://help.salesforce.com/s/articleView?id=ind.billing_create_legal_entities.htm&release=264.0.0&type=5 "Create legal entities to manage the billing and tax information for order products.").

## Use Create Billing Schedules for Orders API

Use Create Billing Schedules for Orders API to generate billing schedules from orders.

Before using Create Billing Schedules for Orders API, [select the context definition and the context mapping from the Billing settings page](https://help.salesforce.com/s/articleView?id=ind.billing_standard_context_definitions.htm&release=264.0.0&type=5 "After you turn on Context Service, you can access the standard context definitions that are available with Billing.") or create a custom procedure plan definition.

1. Create a [custom procedure plan definition with these values](https://help.salesforce.com/s/articleView?id=ind.pricing_create_procedure_plans.htm&language=en_US).
    1. Select **Billing** as the process type.
    2. Select the object that you want to generate billing schedules for as the primary object.
    3. Select the context definition extended from BillingContext as the context definition.
2. Update and activate the procedure plan definition.
    1. Open the procedure plan definition and select a read context mapping for the primary object.
    2. Activate the procedure plan definition.
3. To create billing schedules from orders, use [Create Billing Schedules for Orders](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_create_billing_schedules.htm) API.
    
    To automate this process for external transactions or Salesforce objects, design a custom flow and add the [Create Billing Schedules From Billing Transaction action](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/actions_obj_create_billing_schedule_from_billing_transaction.htm).

Generate invoices from these billing schedules [by scheduling invoice runs, from the Order record pages, or by using an API](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_generation.htm&language=en_US).

## Use Create Standalone Billing Schedules API

For one-time, termed, and evergreen products, use Create Standalone Billing Schedules API to generate billing schedules from orders and order items.

In the request body of [Create Standalone Billing Schedules API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_create_billing_schedules_from_any_transaction.htm), specify the BillingContext standard context definition as the contextDefinitionName property value.