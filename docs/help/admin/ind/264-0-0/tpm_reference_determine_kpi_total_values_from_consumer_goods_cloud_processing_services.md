---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdee361c735b1ae467cf07a01a58bd64396db71a943d1fa75f9c112fc09304c0
title: Understanding How KPI Values are Determined Using KPI Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_determine_kpi_total_values_from_consumer_goods_cloud_processing_services.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_determine_kpi_total_values_from_consumer_goods_cloud_processing_services.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f65a57fc6ce462f6489f02e3af0dff46d42174eaec6edffe53fbff937d324aa
description: Understand how the system reads promotion, tactic, and tactic fund KPI field values from Consumer Goods Cloud Processing Services by using KPI maps. KPI maps link objects in Salesforce with KPIs stored in Processing Services.
products:
  - Consumer Goods
release: "264"
---
# Understanding How KPI Values are Determined Using KPI Maps

Understand how the system reads promotion, tactic, and tactic fund KPI field values from Consumer Goods Cloud Processing Services by using KPI maps. KPI maps link objects in Salesforce with KPIs stored in Processing Services.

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

## Reading Promotion and Tactic Values

The parameters that are used to determine the promotion and tactic KPI values differ. When Processing Services receives a request to calculate tactic KPI values, to determine the values, the system determines whether the KPI map records are relevant for the tactics.

A KPI map is relevant for tactic if these conditions are met.

- The SObject type of the KPI map is set to Tactic.
- The sales organization of the KPI map and tactic is the same.
- The tactic template of the tactic and KPI map is the same. If a tactic template’s KPI map doesn’t exist, then the system checks for and considers a KPI map that has no reference to a tactic template.

The system then compares the Field name and KPI definition of the KPI map records. to determine the tactic total values for all such field names from the table where writeback values are available. After the values are determined, the system verifies the precision of the value and then rounds the value based on the scale of the KPI map. And, finally the salesforcewritebackstagingtable in Processing Services is updated with the relevant details. The KPI values of a promotion is calculated by using the corresponding values for promotions.

## Reading Tactic Fund Values

The system calculates the KPI values of a tactic fund by considering the anchor type of the fund template:

- If the anchor type of the fund template is customer, the system determines values for only the tactic funds for which the anchor type of the fund template is customer.
- If the anchor type of the fund template is customer product, the system determines the tactic category or brand value for the tactic funds for which the anchor type of the fund template is customer product.

When reading tactic fund values, here’s the logic that the system uses to determine the KPI map records:

- For KPI maps with promotion template and without tactic template, the system determines the KPI map records relevant for the tactic funds when no valid tactic templates are assigned to KPI maps.
- For KPI maps without promotion template and with tactic template, the system determines the KPI map records relevant for the tactic funds when no promotion templates are assigned to KPI maps.
- For KPI maps without promotion and tactic template, the system determines the KPI map records relevant for the tactic funds when no promotion and tactic templates are assigned to KPI maps.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example Here’s some sample data for a KPI map.

   
| SObject Type | Field Name | KPI Definition | Promotion Template |
| --- | --- | --- | --- |
| Tactic\_\_c | KPI\_Value\_1\_\_c | ProPlanTotalPromoSpend | Customer Promotion |

A promotion is created by using the Customer Promotion template.

When some products are added to the promotion, the system checks the values related to the KPI and tactic. For all such values, the system sets the field name to KPI Value 1 in salesforcewritebackstagingtable in Processing Services. The field names are updated either when the promotion is saved or when the relevant batch process is run. Values, if edited, are recalculated during the batch run. Then, the values stored in Processing Services are synced with Salesforce.