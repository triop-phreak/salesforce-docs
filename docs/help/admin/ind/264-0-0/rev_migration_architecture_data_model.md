---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adb37d48efb651b306724b1702f71ba339cdfc8679165bb53101942157abb963
title: Data Model Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_architecture_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_architecture_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4db561e6997f50b7f727a7ee93c3cbf63cd148bc20be8da760dc71c344cd116
description: Salesforce CPQ uses custom objects whereas Revenue Cloud uses standard objects. This shift has several implications.
products:
  - Revenue Cloud
release: "264"
---
# Data Model Changes

Salesforce CPQ uses custom objects whereas Revenue Cloud uses standard objects. This shift has several implications.

- Integrations that reference CPQ custom objects such as SBQQ\_\_Quote\_\_c and SBQQ\_\_QuoteLine\_\_c must be remapped to Revenue Cloud standard objects.
- Reports, dashboards, and analytics built on CPQ objects must be recreated by using Revenue Cloud's standard objects. Plan for this task as a separate workstream. To know about the comprehensive suite of dashboards available with Revenue Cloud, see [Revenue Cloud Intelligence](https://help.salesforce.com/s/articleView?id=ind.revenue_management_intelligence_for_revenue_cloud.htm&release=264.0.0&type=5 "Revenue Management Intelligence offers a comprehensive suite of Tableau Einstein dashboards to assess revenue strategies and achieve cost-effective results. Integrated with Data 360, the dashboards feature detailed data visualizations and analysis of key performance indicators, enhancing the efficiency of revenue strategies. Revenue Cloud uses analytics across all functional areas of Revenue Cloud to create a smarter, more efficient product-to-cash solution.").
- Workflows, Process Builder automations, flows, and custom code that reference CPQ objects should be reviewed and redesigned as part of the migration scope.

## Key Object Mappings

CPQ and Revenue Cloud commonly use some of the standard objects that can be considered for migration depending on business requirements.

Here are the important CPQ objects and the corresponding Revenue Cloud objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25218e77">CPQ Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25218e80">Revenue Cloud Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25218e83">Migration Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="CPQ Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d25218e77 ">
              <p>SBQQ__ProductOption__c </p>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=sales.cpq_product_option_fields.htm&amp;language=en_US" target="_blank">Product Option Fields</a>.</p>
            </td>

            <td data-label="Revenue Cloud Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d25218e80 ">
              <p>ProductRelatedComponent </p>
              <p style="margin-bottom:0;">See <a href="https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/product_catalog_management_fields_on_product_related_component.htm" target="_blank">Product Catalog Management Fields on
                  ProductRelatedComponent</a>.</p>
            </td>

            <td data-label="Migration Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d25218e83 ">Bundle structure changes. Nested dependencies require planning.</td>

          </tr>
          <tr class="">
            <td data-label="CPQ Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d25218e77 ">
              <p>SBQQ__CostBook entry </p>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=sales.cpq_object_relationships.htm&amp;language=en_US" target="_blank">CPQ Object Relationships</a>.</p>
            </td>

            <td data-label="Revenue Cloud Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d25218e80 ">
              <p>CostBook and CostBookEntry </p>
              <p style="margin-bottom:0;">See <a href="https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_costbook.htm" target="_blank">CostBook</a> and <a href="https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_costbookentry.htm" target="_blank">CostBookEntry</a>.</p>
            </td>

            <td data-label="Migration Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d25218e83 ">The cost structure splits into two objects in Revenue Cloud.</td>

          </tr>
          <tr class="">
            <td data-label="CPQ Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d25218e77 ">
              <p>SBQQ__PriceRule__c </p>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=sales.cpq_price_rule_fields.htm&amp;language=en_US" target="_blank">Price Rule Fields</a>.</p>
            </td>

            <td data-label="Revenue Cloud Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d25218e80 ">
              <p>Pricing procedures and pricing elements </p>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_procedures.htm&amp;language=en_US" target="_blank"> Build Your Pricing Procedures Using Salesforce
                  Pricing</a> and <a href="https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/sforce_api_objects_expressionsetversion.htm" target="_blank">ExpressionSetVersion</a>.</p>
            </td>

            <td data-label="Migration Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d25218e83 ">Rules become procedures. Execution order logic differs significantly.</td>

          </tr>
          <tr class="">
            <td data-label="CPQ Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d25218e77 ">
              <p>ContractedPrice__c </p>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=sales.cpq_contracted_price_fields.htm&amp;language=en_US" target="_blank">Contracted Price Fields</a>.</p>
            </td>

            <td data-label="Revenue Cloud Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d25218e80 ">
              <p>ContractItemPrice </p>
              <p style="margin-bottom:0;">See <a href="https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_pricing_contractitemprice.htm" target="_blank">ContractItemPrice</a>.</p>
            </td>

            <td data-label="Migration Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d25218e83 ">Contracted pricing migrates. Remapping to accounts required.</td>

          </tr>
          <tr class="">
            <td data-label="CPQ Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d25218e77 ">
              <p>SBQQ__Quote__c </p>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=sales.cpq_quote_fields.htm&amp;language=en_US" target="_blank">CPQ Quote Fields</a>.</p>
            </td>

            <td data-label="Revenue Cloud Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d25218e80 ">
              <p>Quote </p>
              <p style="margin-bottom:0;">See <a href="https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/quote_and_order_capture_fields_on_quote.htm" target="_blank">Transaction Management Fields on
                  Quote</a>.</p>
            </td>

            <td data-label="Migration Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d25218e83 ">Quotes can migrate but may require header and line-level
              reconciliation.</td>

          </tr>
          <tr class="">
            <td data-label="CPQ Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d25218e77 ">
              <p>SBQQ__QuoteLine__c </p>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=sales.cpq_quote_line_fields.htm&amp;language=en_US" target="_blank">CPQ Quote Line Fields</a>.</p>
            </td>

            <td data-label="Revenue Cloud Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d25218e80 ">
              <p>QuoteLineItem or Transaction Line object </p>
              <p style="margin-bottom:0;">See <a href="https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/quote_and_order_capture_fields_on_quote_line_item.htm" target="_blank">Transaction Management Fields on Quote Line
                  Item</a>.</p>
            </td>

            <td data-label="Migration Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d25218e83 ">Field mapping is required. Custom fields need manual recreation.</td>

          </tr>
          <tr class="">
            <td data-label="CPQ Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d25218e77 ">
              <p>SBQQ__Subscription__c </p>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=sales.cpq_subscription_fields.htm&amp;language=en_US" target="_blank">CPQ Subscription Fields</a>.</p>
            </td>

            <td data-label="Revenue Cloud Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d25218e80 ">
              <p>Asset </p>
              <p style="margin-bottom:0;">See <a href="https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_asset.htm" target="_blank">Asset</a>.</p>
            </td>

            <td data-label="Migration Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d25218e83 ">Subscriptions become Customer Asset Lifecycle Management (CALM) records. The
              full history chain is required. See <a href="https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration.htm&amp;release=264.0.0&amp;type=5" title="Migrate existing asset data to Revenue Cloud by either generating assets from historical initial-sale orders, or by directly creating asset data. We recommend that you start by migrating orders so that a complete history of all the prior purchases is available in Revenue Cloud. Having this history enables accurate amendments, renewals, cancellations, and billing after the previous order system is decommissioned.">Migrate Asset Data</a>.</td>

          </tr>
        </tbody>
      </table>