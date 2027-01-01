---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83d5c62caa126bc6b5652f63da1a1b05cdbfaf5643cf09f3a80b2c08bf76e10b
title: Create KPI Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_foundation_create_kpi_map.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_create_kpi_map.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27ce54dd749d3850a9522136a3fa224cc23a64ee6479e4f3e98c87badc01bf26
description: Use KPI maps to link a field in Salesforce with the KPIs stored in CG Cloud Processing Service. Store a KPI value in a promotion or a tactic object field by defining the mapping between the KPI definition and the field.
products:
  - Consumer Goods
release: "264"
---
# Create KPI Maps

Use KPI maps to link a field in Salesforce with the KPIs stored in CG Cloud Processing Service. Store a KPI value in a promotion or a tactic object field by defining the mapping between the KPI definition and the field.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118984e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118984e66 ">To create a KPI map:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118984e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

Here are the points to consider for creating KPI maps:

- Assign only one template to a KPI map.
- To store KPI values in a promotion object, select **Measures** as the storage level of the KPI definition.
- To store KPI values in a tactic object, select **Tactic** as the storage level of the KPI definition.
- If you don’t want to store a KPI value in an existing field, create a promotion or tactic object field to store the value in.
- If multiple promotion templates use different KPI sets, then create corresponding KPI maps to store the different values in the same promotion field.

1. From the App Launcher, find and select **KPI Maps**.
2. Click **New**.
3. Enter a name and description for the KPI map.
4. In SObject Type, enter the API name of the object that stores the KPI value.
5. In Field Name, enter the API name of the field that stores the KPI value.
6. Select a sales organization.
7. Select a KPI definition.
8. Select the appropriate templates.
9. Save the changes.
10. To fill the Salesforce fields with the KPI values, synchronize data with processing services.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example For a promotion created by using the Customer Promotion template and the ProLETotalPromotionSpend KPI definition (1), this KPI map updates the KPI values to the `cgcloud__LE_Spend__c` field (2) in the Tactic object.

![Mapping of template and KPI Definition to sObject fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/kpi_map_example.png)