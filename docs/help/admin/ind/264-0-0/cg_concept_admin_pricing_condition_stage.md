---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a49ac298d85a47d5c534fcf86602b9f56fa1fb51799de5e3a7c2c321a4b621f
title: Create Pricing Condition Stage Records (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_pricing_condition_stage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_pricing_condition_stage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e24858d36928bbc2536dd60b333a08e695237d01c0ce0313512b87027336d61a
description: If you aren't importing pricing conditions from an Enterprise Resource Planning (ERP) system, you can manually create the order header and order item condition records in the Pricing Condition Stage table. The pricing worker batch (ScheduleCGCloudServiceComplexPricing) condenses the information from the Pricing Condition Stage and Pricing Condition Scale Stage to arrive at the complex pricing conditions.
products:
  - Consumer Goods
release: "264"
---
# Create Pricing Condition Stage Records (Enhanced Model)

If you aren't importing pricing conditions from an Enterprise Resource Planning (ERP) system, you can manually create the order header and order item condition records in the Pricing Condition Stage table. The pricing worker batch (`ScheduleCGCloudServiceComplexPricing`) condenses the information from the Pricing Condition Stage and Pricing Condition Scale Stage to arrive at the complex pricing conditions.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67520e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67520e66 ">To create a pricing condition stage record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67520e66 ">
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

Considerations

- The status field is manually maintained, and indicates whether the record is new (n), updated (u), or deleted (d). The merging process doesn’t use the statuses ‘n’ (new) or ‘u’ (updated).
- If you use the Penny Perfect Pricing V2 batch, the merge process that the batch carries out doesn’t consider the staging conditions marked with status as ‘d’. The Penny Perfect Pricing V2 batch never hard deletes condition records. The batch process does a soft deletion of pricing conditions and empties the JSON in the Content field in the Complex Pricing Condition table. The process recreates the merged condition even when all the stage conditions to be merged are deleted and don’t exist in Salesforce.
- When you use the Penny Perfect Pricing V1 batch, and if all the stage conditions to be grouped are marked with status as ‘d’, then the batch process deletes any merged condition that exist. The process doesn’t recreate the merged condition when all staging conditions to be merged are in deleted status and the merged condition doesn't exist in Salesforce. If one of the stage conditions to be grouped is marked as ‘d’, then the batch process updates the merged condition and the non-deleted stage conditions are grouped.
- Consumer Goods Cloud doesn't support empty keys. Always make sure that key fields have a defined value and instead of leaving them blank, use a placeholder value such as No Priority or Empty. Also, if a key type defines a specific condition such as Customer or Customer Hierarchy, make sure that the corresponding fields (in this case, the customer field) are filled in the stage condition.

1. From App Launcher, find and select **Pricing Condition Stage**, and then click **New**.
2. Provide the condition value (amount or percentage).
    
    For a discount condition, the value must be negative.
3. Map the record to the corresponding pricing condition template. For example, base price staging records must be mapped to the condition template for calculating base prices.
4. Select the key type and the relevant reference fields. For example, if the Key Type entity has the Consider Customer Set flag enabled, then the Customer Set field of the Stage record must be filled. Similarly, if a key type has the Consider Reward as true, the Reward field must be filled.
    
    The system automatically generates the Key Hash Code based on the key type or key attributes set in this entity. Combinations of the same keys produce the same hash code. However, different combinations of the same keys produce varying hash codes. The hash code builds the merged key in the complex pricing condition table.
5. Define the unit of measure for which the condition applies.
    
    Consumer Goods Cloud doesn’t support the usage of the sort field.
6. Provide the threshold unit that holds the unit of measure for which the scales are defined. Define this field only when the scale conditions are specified.
7. Select the sales organization to which the conditions belong.
8. To define conditions per multiple units, set the denominator.
    
    The Denominator field is automatically set to 1 if you provide 0 or a non-numeric value.
9. Based on the chosen Key Type, select the key\_1 to Key\_10 fields of the used key type.
    
    Don’t use characters other than A–Z a–z 0–9 - \_ . ! ~ \* ' ( ) as Penny Perfect Pricing batch (V1 and V2) doesn't generate complex pricing conditions for stage conditions with key types having special characters.
10. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_example.png)

Example The table lists examples of various configurations in the Pricing Condition Stage.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:38.46153846153846%">
              <col style="width:61.53846153846154%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67520e210">Configuration</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67520e212">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d67520e210 ">Threshold Unit</td>
                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d67520e212 ">If you order 132 bottles (the smallest unit of the product) and the threshold
                  unit of the scale condition is defined as crates (one crate holds 12 bottles), then
                  the pricing engine converts the bottles to crates to evaluate the scale ranges. The
                  From scale ranges are -1% discount for 10-20 crates and -2% for more than 20 crates.
                  Pricing Engine converts 132 bottles into 11 (132/12) crates. The Pricing Engine
                  evaluates the scale ranges against 11 crates and grants a discount of -1%.</td>
              </tr>
              <tr class="">
                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d67520e210 ">Denominator</td>
                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d67520e212 ">
                  <p>You order 144 bottles. The bottle is the smallest unit of the product and a
                    crate holds 12 bottles. The price is defined per 3 units ($10 for 3 cases) with the
                    condition base as Quantity. The pricing engine converts 144 bottles into 12 crates
                    and the pricing engine calculates the price as </p>
                  <p>(condition base / Denominator) x
                    condition value</p>
                  <p style="margin-bottom:0;">(12 / 3) x $10 = $40</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d67520e210 ">Keys</td>
                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d67520e212 ">For a Key Type with customer and product, select Key 1 as Customer and Key 2 as
                  Product.</td>
              </tr>
            </tbody>
          </table>

This image shows the pricing condition for the Upper Springs Sparkling Glass Bottle, which is set at $0.43. The condition value applies only to NTO Atlanta and its child accounts.

![Record creation in pricing condition stage for customer and product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_pricingconditionstage_1.png)

This image shows the cost of goods sold with a pricing condition of $7.94 for Heavenly Cake Hazelnut for all customers.

![Record creation in pricing condition stage for product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_pricingconditionstage_2.png)

This condition shows an order discount of $5% applied to all NTO Store # 201 orders.

![Record creation in pricing condition stage for customer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_pricingconditionstage_3.png)

#### See Also

- [Schedule a Processing Services Batch](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_schedule_offcore_batch_process.htm&release=264.0.0&type=5 "To recalculate data, schedule a Processing Services batch process to run on a particular day and time.")
- [Integrate and Prepare Pricing Conditions (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_pricing_condition_batch_integration_synchronization.htm&release=264.0.0&type=5 "Typically, pricing conditions are stored in an Enterprise Resource Planning (ERP) system in different condition tables, such as Product key Customer key Combination of product, customer, and customer classification keys. Dynamically, for each key type or key combination a table is created. These pricing conditions are integrated from an ERP system to provide the same pricing behavior, to reuse condition data, and to handle complete calculated documents in Salesforce.")
- [​​cgcloud\_\_CP\_Pricing\_Condition\_\_c](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_objects_cgcloud__cp_pricing_condition__c.htm?q=pricing)