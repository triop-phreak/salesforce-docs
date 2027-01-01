---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29db1b2b8620cbffb811c6529ac7d797d23ff86e50c455e135dfc4f2c3bee54c
title: Create Pricing Condition Scale Stage Records (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_pricing_condition_scale_stage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_pricing_condition_scale_stage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4259c1a963c7f7b83c2ff8d1b9c36bf5252c2c5fbe7fd5c7e5c43a3a9b1293f
description: Scale conditions represent pricing conditions for various quantities or values of a product. Use the Pricing Condition Scale Stage to define scale conditions that implement pricing conditions for From scale, To scale, Graduated scale, and free items. The pricing worker batch (ScheduleCGCloudServiceComplexPricing) condenses the information from the Pricing Condition Stage and Pricing Condition Scale Stage to arrive at the complex pricing conditions. The system identifies and runs the complex pricing conditions based on the pricing condition template related to the calculation step and arrives at the complex pricing.
products:
  - Consumer Goods
release: "264"
---
# Create Pricing Condition Scale Stage Records (Enhanced Model)

Scale conditions represent pricing conditions for various quantities or values of a product. Use the Pricing Condition Scale Stage to define scale conditions that implement pricing conditions for From scale, To scale, Graduated scale, and free items. The pricing worker batch (`ScheduleCGCloudServiceComplexPricing`) condenses the information from the Pricing Condition Stage and Pricing Condition Scale Stage to arrive at the complex pricing conditions. The system identifies and runs the complex pricing conditions based on the pricing condition template related to the calculation step and arrives at the complex pricing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84768e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84768e66 ">To create a pricing condition scale stage record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84768e66 ">
              <p>(CGCloud Business Admin</p>
              <p>OR</p>
              <p>CGCloud Retail Business Admin)</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Penny
                Perfect Pricing</p>
            </td>

          </tr>
        </tbody>
      </table>

Add and enable the entity for the user profile. See [Enable Object Permissions in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_objects_and_fields.htm&type=5&language=en_US).

For more information on scale types, see [Scale Pricing Conditions](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_scale_pricing_conditions.htm&release=264.0.0&type=5 "Use scales to define pricing conditions for different quantities or value of products in an order. You can add scale conditions to a calculation schema. Based on the condition, the system determines the scale of an order item or order header (for example, freight surcharges) and applies the corresponding rate.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note The status field indicates if the record is new (n), updated (u), or deleted (d) and is manually maintained.

1. From App Launcher, find and select **Pricing Condition Scale Stage**, and then click **New**.
2. Select the corresponding pricing condition stage.
3. Provide the scale rate (amount or percentage) and scale value (level of the scale range).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)
    
    Note For a discount condition, the rate must be negative.
4. Define the product and the logistic unit of measure (Consumer Unit, Sales Unit, or Layer).
5. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_example.png)

Example The table lists the scale values and rates for a sample From-scale condition.

  
| Scale | Scale Rate | Scale Value |
| --- | --- | --- |
| 1 | 5% | 100 |
| 2 | 7% | 500 |
| 3 | 10% | 1000 |

These images show the pricing condition scale stage records for the From scales listed in the table.

![pricing condition scale stage record for scale1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_pricingcondition_scalestage_1.png)

![pricing condition scale stage record for scale2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_pricingcondition_scalestage_2.png)

![pricing condition scale stage record for scale3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_pricingcondition_scalestage_3.png)

#### See Also

- [cgcloud\_\_CP\_Pricing\_Condition\_Scale\_Stage\_\_c](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_objects_cgcloud__cp_pricing_condition_scale_stage__c.htm?q=pricing)