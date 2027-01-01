---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f80a153096e51a5f54f58477a4f9debcc74ce9d464c2f6d4cea171ebca928df6
title: Custom Setup for Calculating Adjustments and Processing Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_custom_logic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_custom_logic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01ddd24353fce1bc3a1c9039bb0f0d1a20b395dd38bb11d27840f5dc3e11d489
description: You can extend or override the default adjustment and limit processing logic based on your product configuration, locale-specific compliance needs, or customer-specific rules, while maintaining consistency within the core claim adjudication workflow.
products:
  - Insurance
release: "264"
---
# Custom Setup for Calculating Adjustments and Processing Limits

You can extend or override the default adjustment and limit processing logic based on your product configuration, locale-specific compliance needs, or customer-specific rules, while maintaining consistency within the core claim adjudication workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

The feature promotes efficiency through a low-code configuration, by using Integration Procedures as an orchestration layer to inject external calculations, fetch reference data, or call decision services without changing core product logic. This approach maintains system integrity and tracking, as outputs such as adjusted amounts and limit deductions are properly integrated into standard downstream processes even when custom logic is applied. These processes include insurance policy limit tracking record creation and financial summary calculations.

You can use the payment processing setup to configure the processing logic for claims. You can choose either the prebuilt logic or a custom Integration Procedure to determine how adjustments are calculated or limits are processed.

Your custom calculation logic can also use contextual fields from claim coverage payment details records, such as network type, treatment category, service location, or discount codes. With the contextual fields, build richer algorithms that go beyond the standard claim and limit amounts. To set up the contextual fields that are available to your calculations, see [Customize Data Entry and Calculations for Claim Coverage Payments](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_payment_detail_configuration.htm&release=264.0.0&type=5 "Configure the fields that a claim adjuster fills to add a loss or expense item for a claim coverage. Use the fields in your custom Expression Sets or Integration Procedures to calculate the adjusted claim amount and process limits with contextual data.").

- **[Extend the Prebuilt Expression Set to Perform Custom Calculations](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_custom_calc.htm&release=264.0.0&type=5)**  
    The Calculate Adjustments Prebuilt Expression Set is a customizable algorithm designed to determine how benefit categories such as Deductible, Copay, and Out-of-Pocket Maximum (OOPM) transform a claimed amount into an adjusted amount, while also generating auditable postings such as Insurance Policy Limit Tracking (IPLT) and Claim Coverage Payment Adjustment (CCPA) records. You can copy and change the prebuilt expression set, or create an expression set for specific areas, regions, or networks. You can do this without changing the main APIs.
- **[Extend the Prebuilt Expression Set to Perform Custom Processing of Limits](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_custom_exp_set_lmts.htm&release=264.0.0&type=5)**  
    The Processing Limits Expression Set offers powerful extensibility to handle complex payment scenarios while maintaining compliance with carrier-approved policies. By leveraging this flexibility, the system accommodates scenarios where carriers enable payments beyond the sold policy limit under specific tolerances. This extension enables precise control over payment thresholds, ensuring that payments are processed smoothly up to the effective allowance limit while enforcing strict caps beyond it. In addition, it provides robust tracking and tagging mechanisms to monitor consumption beyond the sold limit, supporting transparency, auditability, and regulatory compliance.
- **[Build Your Expression Set or Version From an Executable Template](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_custom_exp_set.htm&release=264.0.0&type=5)**  
    An executable template is active, so you can use it as-is in flows or as subexpressions. But you can’t make changes or additions to an executable template. To reuse a template’s components and then build on top of them, or to modify the components, save the template as an expression set or a version of an expression set.
- **[Simulate and Activate Your Expression Set Version](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_simulate_exp_set.htm&release=264.0.0&type=5)**  
    After you modify the expressions and activate it for runtime usages, run simulations with default and custom test input variables. If the expression set doesn't work as expected, edit the elements and resimulate. When you're satisfied, activate the expression set version. The expression set version is linked to a context definition. Perform the simulation by using the context mappings available in the context definition.
- **[Custom Integration Procedures for Adjustment Calculations](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_custom_ip_cal.htm&release=264.0.0&type=5)**  
    The standard expression set is designed to handle obligations within the Insurance Policy Limit context. There are instances where you need more specialized calculations. When you need to calculate Deductibles, Copays, Coinsurance, or Out-of-Pocket Maximum (OOPM) with custom logic, you can extend the calculation flow by using a custom Integration Procedure (IP).
- **[Custom Integration Procedures for Processing Limits](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_custom_ip_limits.htm&release=264.0.0&type=5)**  
    The standard expression set is designed to manage responsibilities within the context of the Insurance Policy Limit. However, there are situations where more specialized calculations are required. In such cases, when you need to process limits by using custom logic, you can enhance the calculation flow by implementing a custom Integration Procedure (IP). This enables a more tailored and precise handling of policy limits.