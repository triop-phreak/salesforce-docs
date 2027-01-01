---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 858bcf2be00cc8f691339453e4a8001800e870099d092c4818c62bcffd799e04
title: Qualification Rules for Pricing Adjustments (Contextual Adjustments)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_qualification_rules_for_pricing_adjustments__contextual_adjustments_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_qualification_rules_for_pricing_adjustments__contextual_adjustments_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b63a5d44ef19c0d92e297b7cbd55124afde8a6983f0d5d04671bcd22f595f5a8
description: To control the conditions in which a user can apply a manual pricing adjustment, you can use qualification context rules, starting in Summer '18. This feature is also known as contextual adjustments. You can also evaluate other data, such as the originating channel field on the order. Starting in the Fall '18 release, you can define maximum adjustment amounts or percentages, and also create pricing adjustment rules for specific products. Or you can disable pricing adjustments altogether.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Qualification Rules for Pricing Adjustments (Contextual Adjustments)

To control the conditions in which a user can apply a manual pricing adjustment, you can use qualification context rules, starting in Summer '18. This feature is also known as contextual adjustments. You can also evaluate other data, such as the originating channel field on the order. Starting in the Fall '18 release, you can define maximum adjustment amounts or percentages, and also create pricing adjustment rules for specific products. Or you can disable pricing adjustments altogether.

For example, you can allow your platinum SLA accounts up to a 15% manual pricing adjustment, while your silver SLA accounts only are allowed up to a 10% manual pricing adjustment.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Unit Rate Adjustments

You can use a qualification context rule to allow unit rate adjustments. You use the AdjustmentData virtual object and context scope, and you use Source Expressions such as the following:

![Figure described in following text.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/energyadjcontextrule.png)

The `AdjustmentMethod == Percent` expression limits the adjustments to percentages. The `AdjustmentMethod == PD_HPH` expression specifies a product code for a unit rate to limit adjustments to that product only.

Qualification rules for pricing adjustments evaluate data from the order, opportunity, quote, or account, as well as adjustment values and adjustment codes the user enters at run time. This approach ensures that pricing adjustments comply with your organization's business rules.

**Where Do Qualification Context Rules for Pricing Adjustments Run?**

![Qualification Context Rules for Pricing Adjustments run in the cart on data from the order, opportunity, quote, or account.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/context_rules_for_pricing_adjustments.jpg)

## Pricing Adjustments and the AdjustmentData Virtual Object

Context rules for pricing adjustments must be mapped to the AdjustmentData virtual object. The AdjustmentData virtual object stores data the user enters at runtime in the Adjustment dialog box, such as adjustment values and adjustment codes. This data is not committed to Salesforce or persisted unless the rule passes and the user is allowed to apply the pricing adjustment. Instead, this data exists only in memory during the user's session.

The AdjustmentData virtual object must exist in the shared catalog before you can create rules for pricing adjustments. For more information about the AdjustmentData virtual object, see [AdjustmentData Virtual Object](https://help.salesforce.com/s/articleView?id=ind.comms_t_adjustmentdata_virtual_object_194489.htm&release=264.0.0&type=5 "Starting in the Summer '18 release, data entered by the user at runtime is stored in a new type of object called a virtual object. This data is not committed to Salesforce or persisted. This data exists only in memory during the user's session. There is one virtual object called AdjustmentData, and it is used to create context rules for pricing adjustments.").

## Pricing Adjustments and the AdjustmentData Virtual Context Scope

Context rules for pricing adjustments must use a virtual context scope when creating mappings to the AdjustmentData virtual object. For more information, see [Virtual Context Scopes](https://help.salesforce.com/s/articleView?id=ind.comms_virtual_context_scopes.htm&release=264.0.0&type=5 "Starting in Summer '18, virtual context scopes enable you to create context mappings to virtual objects. Virtual context scopes and virtual objects enable you evaluate data entered by the user at run time that is stored only in memory, such as pricing adjustment data. The Summer '18 release contains one supported virtual object, AdjustmentData, that is used for context rules for pricing adjustments.") . For more information on creating context mappings to the AdjustmentData virtual context scope, [Using Source Expressions](https://help.salesforce.com/s/articleView?id=ind.comms_creating_context_mappings.htm&release=264.0.0&type=5 "Context mappings allow the rules engine to compare context dimensions to data stored in an sObject, calculated using a function, or entered during design time within a specified context scope. Create context mappings in Vlocity Product Console.").

## Additional Considerations

- All or Nothing. Before you create context rules for pricing adjustments, users can make pricing adjustments at any time and for any amount. For more information about pricing adjustments, see [Manually Adjust a Price in the Cart](https://help.salesforce.com/s/articleView?id=ind.comms_manually_adjust_a_price_in_the_cart.htm&release=264.0.0&type=5 "You can apply adjustments to both one-time and recurring pricing. Salesforce calculates an adjustment you want to make against a base price to determine the final price."). However, as soon as you create a single rule and assign it to the AdjustmentData virtual object, pricing adjustment rules are enabled and govern the conditions in which users can make adjustments. For example, you may want to ensure that orders placed over the web are only allowed a pricing adjustment up to 5%. After you create and deploy that rule, the only orders that can be adjusted will be web orders, up to 5%. You will probably want to develop pricing adjustment rules for other channels and conditions as well, or create a catch-all Else rule condition.
- Supported Mappings in Summer '18. In the Summer '18 release, pricing adjustment rules can evaluate data entered at runtime from the AdjustmentData virtual object as well as fields on Order, Quote, Opportunity, and Account sObjects. However, as with other context rules, you can't evaluate the following unless you use a custom function:
    
    - Products currently in the cart
    - User profile or role data from the currently logged-in user
    - Data stored in related sObjects such as Account.RecordType
- Enhanced Mappings in Fall '18. Starting in the Fall '18 release, you can now create rules to evaluate product codes, so pricing adjustment rules can be applied to specified products. Also, you can also set maximum adjustment totals to ensure that multiple adjustments do not exceed defined thresholds.
- Repricing Support. Context rules for pricing adjustments supports repricing. This functionality evaluates manual pricing adjustments as a part of the repricing process. Any manual pricing adjustments that are forbidden by current context rules are removed. This approach requires activation of the RepricingManualAdjEligibilityService implementation for the RepricingManAdjEligibilityInterface.
- Multiple Pricing Adjustments. Users can apply multiple pricing adjustments as long as the adjustments meet context rule conditions.

## Interface Implementations

Context rules for pricing adjustments require the following interface implementations to be active and default.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d403461e217">
              <p style="margin-bottom:0;">Interface</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d403461e223">
              <p style="margin-bottom:0;">Implementation</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d403461e229">
              <p style="margin-bottom:0;">Enables which context rules?</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d403461e217 ">
              <p style="margin-bottom:0;">PricingManAdjEligibilityInterface</p>
            </td>

            <td data-label="Implementation" class="slds-cell-wrap" style="vertical-align:top;" headers="d403461e223 ">
              <p style="margin-bottom:0;">PricingManAdjEligibilityService</p>
            </td>

            <td data-label="Enables which context rules?" class="slds-cell-wrap" style="vertical-align:top;" headers="d403461e229 ">
              <p style="margin-bottom:0;">For qualification context rules for pricing
                adjustments</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d403461e217 ">
              <p style="margin-bottom:0;">RepricingManAdjEligibilityInterface</p>
            </td>

            <td data-label="Implementation" class="slds-cell-wrap" style="vertical-align:top;" headers="d403461e223 ">
              <p style="margin-bottom:0;">RepricingManualAdjEligibilityService</p>
            </td>

            <td data-label="Enables which context rules?" class="slds-cell-wrap" style="vertical-align:top;" headers="d403461e229 ">
              <p style="margin-bottom:0;">For qualification context rules for pricing adjustments used
                in a repricing batch job</p>
            </td>

          </tr>
        </tbody>
      </table>

## Creating a Qualification Rule for Pricing Adjustments

You create qualification rules for pricing adjustments in Vlocity Product Console using the same context rule components as other context rules. For more information, see [Create Qualification Rule Sets](https://help.salesforce.com/s/articleView?id=ind.comms_create_qualification_rule_sets.htm&release=264.0.0&type=5 "Create qualification context rules as rule sets in Vlocity Product Console using reusable context rule components.").

For details about disabling pricing adjustments, see [Creating a Qualification Rule to Disable Pricing Adjustments](https://help.salesforce.com/s/articleView?id=ind.comms_creating_a_qualification_rule_to_disable_pricing_adjustments.htm&release=264.0.0&type=5 "In some implementations, you might want to prevent users from making manual pricing adjustments. You can configure the card templates of Industries Cart to remove this capability, or you can create a context rule to not allow pricing adjustments.")

## Assigning a Qualification Rule for Pricing Adjustments to the AdjustmentData Virtual Object

After creating a qualification rule for a pricing adjustment, you must assign it to the AdjustmentData virtual object. For more information, see [Qualification Rules for Pricing Adjustments - Assigning or Deleting to the AdjustmentData Virtual Object](https://help.salesforce.com/s/articleView?id=ind.comms_qualification_rules_for_pricing_adjustments___assigning_or_deleting_to_the_adjustmentdata_virtual_object.htm&release=264.0.0&type=5 "To assign a qualification context rule to the AdjustmentData virtual object, follow these steps.").