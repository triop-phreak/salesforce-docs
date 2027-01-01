---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19ddfa0e0c055c87c20792da420e54d62e9c098eb4c5ea318bc1c852ce9e64c0
title: Rate-Based Funding Conditions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_creating_rate_based_funding_conditions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_creating_rate_based_funding_conditions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d15d67777fc0b1812866ba50c763ca954bb03f33aeeadbc20b2c02d4dbcfaf27
description: Rate-based funding (RBF) conditions can be created for promotion and account plan calculations. See the steps to create rate-based funding conditions.
products:
  - Consumer Goods
release: "264"
---
# Rate-Based Funding Conditions

Rate-based funding (RBF) conditions can be created for promotion and account plan calculations. See the steps to create rate-based funding conditions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

At least one RBF product record for a Rate-Based Funding exists in Approved state in the system.

The diagram shows the process of creating RBF conditions:

To create RBF conditions, start the RBF calculation batch process, and then the system:

1. Determines the RBFs that are in Approved state.
2. Determines the products that are related to the existing RBF records that have measures for the Condition Source KPI. The Condition Source KPI must be an editable KPI.
3. Determines the measures for each product.
4. Determines the measure code for Condition Target KPI.
5. Deletes the old account product measure records for the account, product, measure code, and timeframe for the determined RBF records.
6. Creates the RBF Conditions for each RBF and product that has product level as Product with this information:
    
     
    | Attribute | Value |
    | --- | --- |
    | Account ID | The internal RBF account ID. |
    | Product ID | The internal product ID related to RBF. |
    | Measure code | The measure code of the Condition Target KPI. |
    | Date From | The start date of RBF. |
    | Date Thru | The end date of RBF. |
    | Value | The product measure value. |
    | Promotion ID | The promotion ID related to RBF. By default, this field is empty. |
    | Tactic ID | The tactic ID related to RBF. By default, this field is empty. |

![Create Rate-Based Funding Conditions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Create Rate-Based Funding Conditions

You open an RBF record that’s in Initial state by using an RBF template for Kroger Atlanta for a period of one year (Jan-Dec).

A grid is shown on the RBF details page with the relevant products for this RBF, along with an editable KPI (Condition Source KPI).

![RBF details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_24.3_rbf_details.png)

Edit the KPI values for the products, and then save the changes.

When the RBF is approved, and if the RBF calculation batch process is executed, conditions are created in Account Product Measure table for three products (Blueberry, Kaki, Lopples Acai Berry) that have measures for the Condition Source KPI by using the measure code defined in Condition Target KPI.

No conditions are created for the remaining products without any values for the Condition Source KPI.

RBF rates can be maintained at four hierarchy levels instead of two, without affecting the condition creation.

#### See Also

- [Schedule Server Process](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_schedule_server_process.htm&release=264.0.0&type=5 "Run Apex batch classes from the Developer Console to process large-volume data changes, such as clearing unused attachments, transferring KPI sets, or running the TPM calculation chain.")