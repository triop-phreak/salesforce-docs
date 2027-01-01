---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c5641709987d663509a262f51f14bb450a46b23fbf80a5b73cf691b8fed2211
title: Revenue Cloud Limits and Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_cloud_limits_and_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_cloud_limits_and_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5afdc504f568ed4278c2a46865675a11fa9c07ca8bef126cf9f75b07c489ec99
description: Review these limits and considerations before designing, managing, or running your quote-to-cash lifecycle.
products:
  - Revenue Cloud
release: "264"
---
# Revenue Cloud Limits and Considerations

Review these limits and considerations before designing, managing, or running your quote-to-cash lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span></td></tr></tbody></table>

 
| FUNCTIONAL AREA | LIMITS REFERENCE |
| --- | --- |
| Product Catalog Management | [Product Catalog Management Limits](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_limits.htm&language=en_US) |
| Salesforce Pricing | [Salesforce Pricing Limits](https://help.salesforce.com/s/articleView?id=ind.pricing_limits.htm&language=en_US) |
| Rate Management | [Rate Management Limits](https://help.salesforce.com/s/articleView?id=ind.rm_rate_mngmnt_limits.htm&language=en_US) |
| Product Configurator | [Product Configurator Limits](https://help.salesforce.com/s/articleView?id=ind.product_configurator_limits.htm&language=en_US) |
| Transaction Management | [Transaction Management Limits](https://help.salesforce.com/s/articleView?id=ind.qocal_limits.htm&language=en_US) |
| Dynamic Revenue Orchestrator | [Dynamic Revenue Orchestrator Limits](https://help.salesforce.com/s/articleView?id=ind.dro_dynamic_revenue_orchestrator_limits.htm&language=en_US) |
| Usage Management | [Usage Management Limits](https://help.salesforce.com/s/articleView?id=ind.um_usage_management_limits.htm&language=en_US) |
| Billing | [Billing Limits](https://help.salesforce.com/s/articleView?id=ind.billing_limits.htm&language=en_US) |
| Salesforce Document Generation | [Salesforce Document Generation Limits](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_hourly_and_daily_org_limits_eight.htm&language=en_US) |

In addition to limits for specific Revenue Cloud functional areas, there are feature-level considerations to note. Review the following list when using these common Revenue Cloud features.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181995e212">feature AREA</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181995e215">considerations REFERENCE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="feature AREA" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e212 ">Advanced Approvals</td>

            <td data-label="considerations REFERENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e215 "><a href="https://help.salesforce.com/s/articleView?id=ind.approvals_advanced_approvals_considerations.htm&amp;language=en_US" target="_blank">Advanced Approvals Considerations</a></td>

          </tr>
          <tr class="">
            <td data-label="feature AREA" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e212 ">Salesforce Contracts</td>

            <td data-label="considerations REFERENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e215 "><a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_known_limitations.htm&amp;type=5&amp;language=en_US" target="_blank">Consolidated Considerations for Salesforce Contracts
              </a></td>

          </tr>
          <tr class="">
            <td data-label="feature AREA" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e212 ">Bundled Products</td>

            <td data-label="considerations REFERENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e215 "><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_local_cardinality_and_group_cardinality.htm&amp;language=en_US" target="_blank">Define Quantity Limits for Bundled
                Products</a></td>

          </tr>
          <tr class="">
            <td data-label="feature AREA" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e212 ">Ramp Deals</td>

            <td data-label="considerations REFERENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e215 "><a href="https://help.salesforce.com/s/articleView?language=en_US&amp;id=ind.qocal_considerations_ramp_deals.htm" target="_blank">Ramp Deals Considerations</a></td>

          </tr>
          <tr class="">
            <td data-label="feature AREA" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d181995e212 ">Quote Line Items </td>

            <td data-label="considerations REFERENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e215 "><a href="https://help.salesforce.com/s/articleView?id=ind.qocal_qli_import_user_import_lines_csv.htm&amp;language=en_US" target="_blank">Considerations for Custom CSV Template</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="considerations REFERENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e215 "><a href="https://help.salesforce.com/s/articleView?id=ind.qocal_qli_import_considerations_customize_flow.htm&amp;language=en_US" target="_blank">Considerations to Customize Flow for Importing
                Quote Line Items </a></td>

          </tr>
          <tr class="">
            <td data-label="feature AREA" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e212 ">Sync Quotes and Opportunities</td>

            <td data-label="considerations REFERENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e215 "><a href="https://help.salesforce.com/s/articleView?id=ind.qocal_considerations_syncing_quotes_and_opportunities_in_revenue_cloud.htm&amp;language=en_US" target="_blank">Considerations for Syncing Quotes and
                Opportunities</a></td>

          </tr>
          <tr class="">
            <td data-label="feature AREA" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e212 ">Create Multiple Orders from a Quote</td>

            <td data-label="considerations REFERENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e215 "><a href="https://help.salesforce.com/s/articleView?id=ind.qocal_split_quote_to_orders_important_considerations.htm&amp;language=en_US" target="_blank">Considerations for Creating Multiple Orders from a
                Quote</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature AREA" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e212 ">Field and Price Amendments</td>

            <td data-label="considerations REFERENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e215 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.qocal_field_and_price_amend_important_considerations.htm&amp;language=en_US" target="_blank">Considerations for Using Field and Price Amendments</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature AREA" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e212 ">Usage Selling Assets</td>

            <td data-label="considerations REFERENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e215 "><a href="https://help.salesforce.com/s/articleView?id=ind.qocal_considerations_usage_selling.htm&amp;language=en_US" target="_blank">Considerations for Managing Usage Selling Assets
                Implementation</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature AREA" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e212 ">Implement Rate Management</td>

            <td data-label="considerations REFERENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e215 "><a href="https://help.salesforce.com/s/articleView?id=ind.rm_implementation_considerations.htm&amp;language=en_US" target="_blank">Implementation Considerations for Rate
                Management</a></td>

          </tr>
          <tr class="">
            <td data-label="feature AREA" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e212 ">Implement Consumption Management</td>

            <td data-label="considerations REFERENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e215 "><a href="https://help.salesforce.com/s/articleView?id=ind.um_consumption_mgmnt_impl_considerations.htm&amp;type=5&amp;language=en_US" target="_blank">Consumption Management Implementation
                Considerations</a></td>

          </tr>
          <tr class="">
            <td data-label="feature AREA" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e212 ">Consumer Price Index and Renewal Price Uplifts</td>

            <td data-label="considerations REFERENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e215 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.qocal_consumer_price_index_and_uplifts_important_considerations.htm&amp;type=5&amp;language=en_US" target="_blank">CPI and Renewal Price Uplift Considerations</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature AREA" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e212 ">Change Subscription End Dates of Termed Assets</td>

            <td data-label="considerations REFERENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e215 "><a href="https://help.salesforce.com/s/articleView?id=ind.qocal_amend_renew_end_date_important_considerations.htm&amp;type=5&amp;language=en_US" target="_blank">Considerations for Changing Subscription End Dates of Termed
                Assets</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature AREA" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e212 ">Transaction Rollbacks</td>

            <td data-label="considerations REFERENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e215 "><a href="https://help.salesforce.com/s/articleView?id=ind.qocal_rollback_important_considerations.htm&amp;language=en_US" target="_blank">Considerations for Using Transaction Rollbacks</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature AREA" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e212 ">Asset Transfer</td>

            <td data-label="considerations REFERENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e215 "><a href="https://help.salesforce.com/s/articleView?id=ind.qocal_asset_transfer_important_considerations.htm&amp;type=5&amp;language=en_US" target="_blank">Considerations for Using Asset Transfers</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature AREA" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e212 ">Contract Cotermination</td>

            <td data-label="considerations REFERENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e215 "><a href="https://help.salesforce.com/s/articleView?id=ind.qocal_coterminate_contract_important_considerations.htm&amp;type=5&amp;language=en_US" target="_blank">Considerations for Using Contract Cotermination</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="feature AREA" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e212 ">Set Up and Use Billing</td>

            <td data-label="considerations REFERENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e215 "><a href="https://help.salesforce.com/s/articleView?id=ind.billing_considerations.htm&amp;type=5&amp;language=en_US" target="_blank">Considerations When Setting Up and Using
                Billing</a></td>

          </tr>
          <tr class="">
            <td data-label="feature AREA" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e212 ">Discount Distribution Service</td>

            <td data-label="considerations REFERENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e215 "><a href="https://help.salesforce.com/s/articleView?id=ind.pricing_discount_spread_service.htm&amp;type=5&amp;language=en_US" target="_blank">Discount Distribution Service Limits</a></td>

          </tr>
          <tr class="">
            <td data-label="feature AREA" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e212 ">Procedure Plan Limits</td>

            <td data-label="considerations REFERENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e215 "><a href="https://help.salesforce.com/s/articleView?id=ind.pricing_procedure_plan_limits.htm&amp;language=en_US&amp;type=5" target="_blank">Procedure Plan Limits</a></td>

          </tr>
          <tr class="">
            <td data-label="feature AREA" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e212 ">Price Propagation Limits</td>

            <td data-label="considerations REFERENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e215 "><a href="https://help.salesforce.com/s/articleView?id=ind.pricing_price_propagation_limits.htm&amp;language=en_US" target="_blank">Price Propagation Limits</a></td>

          </tr>
          <tr class="">
            <td data-label="feature AREA" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e212 ">Data Translation Limits</td>

            <td data-label="considerations REFERENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d181995e215 "><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_data_translations_limitations.htm&amp;language=en_US" target="_blank">Data Translation Limitations</a></td>

          </tr>
        </tbody>
      </table>