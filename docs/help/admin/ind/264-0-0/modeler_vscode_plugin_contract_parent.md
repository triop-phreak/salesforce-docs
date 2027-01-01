---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6488e295b91f78b5eb41ccd05aa18f74a1c89e0424c333d159f3a0fdfb4935db
title: Plugin Contract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_plugin_contract_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_plugin_contract_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf34b3725b15c55b90ded292f6e71078ec682a5c5c173125cb1f9318902a8068
description: A plugin is a Javascript file that you can use to create special components such as a pricing engine for complex pricing.
products:
  - Consumer Goods
release: "264"
---
# Plugin Contract

A plugin is a Javascript file that you can use to create special components such as a pricing engine for complex pricing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

The plugin contract represents and manages plugins within the app model. This contract contains Javascript in the CDATA block. The framework creates a runtime artifact (a Javascript file) that is included in the deployment package. You can use the classname.function and objects defined in the Javascript file in different business logic files.

By default, these two plugin contracts are available in $workspace/src/Plugins in Modeler:

- BLConstants
- ComplexPricingEngine

You can use plugin contracts as read-only; you cannot modify plugin contracts. If you attempt to modify the plugin contract a validation warning message appears during the build process. However, you can create business logic files to use the user exits available in the ComplexPricingEngine for customization purposes. For example, create a business logic for the UserExitSkipCurrentCalcStep user exit. This business logic function is invoked whenever a calculation is run and passes a boolean flag to the user to skip the calculation step.

Here’s a sample business logic function that uses UserExitSkipCurrentCalcStep:

```
 * @function UserExitSkipCurrentCalcStep
 * @this ComplexPricingEngine
 * @kind plugin
 * @namespace CUSTOM
 * @param {Object} OrderAttributes
 * @param {Object} UserExitId
 * @param {Object} VariantAttributes
 * @param {Object} ProductAttributes
 * @returns SkipCalcStep
 */
function UserExitSkipCurrentCalcStep(OrderAttributes :Object, UserExitId :Object, VariantAttributes :Object, ProductAttributes :Object){
    var me :ComplexPricingEngine = this;

//////////////////////////////////////////////////////// 
// Add your customizing javaScript code below. //     
////////////////////////////////////////////////////////


//////////////////////////////////////////////////////// 
//Add your customizing javaScript code above.  //     
//// ///////////////////////////////////////////////////

    return SkipCalcStep;
}
```

- **[Complex Pricing User Exits](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_plugin_contract_complex_pricing_user_exits.htm&release=264.0.0&type=5)**  
    User exits for plugins are similar to the Pre-, Post-, and Replace methods that are available for some core methods. For example, use a user exit to replace the code in a calculation step and modify the calculation process for the user.