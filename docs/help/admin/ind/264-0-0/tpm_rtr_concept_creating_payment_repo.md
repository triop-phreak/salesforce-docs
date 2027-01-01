---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e0c4a857d0ee427f47b0ec273fabc290b1e2585710f3149055fe0337c02510b
title: Create a Payment Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_rtr_concept_creating_payment_repo.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_creating_payment_repo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbdf37737d75a1c16812cbc2f552a4729520e3559e95110ba0cbdac491f5308f
description: Create a report that shows payment amounts, planned funds, and remaining liability for a tactic and product, and add payment or condition attributes to analyze outstanding versus expected payments.
products:
  - Consumer Goods
release: "264"
---
# Create a Payment Report

Create a report that shows payment amounts, planned funds, and remaining liability for a tactic and product, and add payment or condition attributes to analyze outstanding versus expected payments.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79137e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79137e66 ">To configure a report dimension:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79137e66 ">CGCloud Real-Time Reporting Admin</td>

          </tr>
        </tbody>
      </table>

To analyze outstanding payments and the difference between the actual and expected payments, add attributes from payment or condition attributes on payment tactic reports.

1. Use the PromotionTacticPaymentMeasures and AllPromotionTacticPaymentMeasures as datasources.
    
    The PromotionTacticPaymentMeasures datasource shows only the promotion records with the tactics that have at least one payment related to it. The AllPromotionTacticPaymentMeasures datasource shows all promotions and tactics including the payment information for the tactics that have payments related to them.
    
    Snippet for datasource.
    
    ```
    
    "datasources": [
    {"
    name": "PromotionTacticPaymentMeasures"
    }
    ],
    ```
2. To include information about payment status, payout, payment amount, and payment type, configure the attributes list of the payment dimension.
    
    Snippet to add attributes.
    
    ```
    
    "paymentdimension": [
    {"
    name": "paymentstatus",
    "label": "Payment Status"
    },
    {"
    name": "totalpayout",
    "label": "Tactic Payout"
    },
    {"
    name": "amount",
    "label": "Amount"
    },
    {"
    name": "paymenttype",
    "label": "Payment Type"
    } ],
    ```
3. To include KPI definitions at the promotion-tactic-payment level, adapt the list of measures.
    
    You can calculate the remaining spend or liability directly by using the payment-tactic and promotion-tactic KPIs.
    
    Snippet to configure the remaining spend.
    
    ```
    
    // PayPaymentAmount = Payment KPI
    // FixedAmountLumpSum = Tactic KPI
    (PayPaymentAmount, FixedAmountLumpSum) => {
    if (PayPaymentAmount && FixedAmountLumpSum){
    return FixedAmountLumpSum - PayPaymentAmount;
    }
    return null;
    }
    ```
4. To combine information from records with conditions created for a specific tactic and product in a payment report, add condition Information.
    
    For example, include the Tactic Product condition attribute in the metadata to show costs of tactics as columns in a flatlist. You can’t use the Tactic Product Condition attribute for grouping or sorting. So, you can’t add these attributes to rowdims.
    
    Snippet to define the Tactic Product Condition attribute.
    
    ```
    
    "tacticproductconditionattr": [
    {"
    name": "status",
    "label": "Condition Status"
    },
    {"
    name": "value",
    "label": "Condition Value"
    } ],
    ```
5. Configure the UIMapping.
    
    Define the payment dimension as the row dimensions of the report and define the columns similar to the other reports.
    
    You can make the aggregation order flexible. So, you can show the spend of multiple payments related to individual tactics, or group and aggregate all promotions by product level. To make the aggregation order flexible, adapt the dimension order. If you define the dimension order as promotion dimension, tactic dimension, payment dimension, and product dimension, the payment KPIs at the product level are aggregated by payment, then by tactic, and finally by promotion. Similarly, if you define the dimension order as promotion dimension, tactic dimension, product dimension, and payment dimension, then all payments are aggregated by product, tactic, and finally promotion.
    
    To define the dimension order and the dimensions that the report are grouped by, define the rowdims.
    
    The grouping defines the attributes that each dimension are grouped by—for example, phase for promotion, type for tactic, category for product, and total for time dimension. These attributes are part of the attributes list of the report configuration. Always define them in the same order as the related dimension in the rowdims. If you don’t want a grouping criterion for a dimension, use an empty bracket as a placeholder.
    
    Snippet to define an aggregation order.
    
    ```
    
    "FlatList": {
    "rowdims": [
    "promotiondimension",
    "tacticdimension",
    "paymentdimension",
    "productdimension",
    "timedimension"
    ],
    "coldims": [
    "kpidimension"
    ],
    "grouping": {
    "rows": [
    [
    "phase"
    ],
    [],
    [],
    [
    "category",
    "brand"
    ],
    [
    "Total"
    ] ],
    "cols": [
    []
    ]
    },
    ```