---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 367f1daa0c437ed518afec05b5dca5bd020df831e431689c033252795ccb0877
title: Use the Default Revenue Cloud Pricing Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_use_default_revenue_pricing_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_use_default_revenue_pricing_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10a0ffce5ca7c82844b6f847c1899121e2958ad3134a5ebd4926d3db547ca9bc
description: While you can create custom pricing procedures, we strongly recommend using the predefined versions. These predefined procedures bring consistency to your org and deliver accurate calculations.
products:
  - Revenue Cloud
release: "264"
---
# Use the Default Revenue Cloud Pricing Procedure

While you can create custom pricing procedures, we strongly recommend using the predefined versions. These predefined procedures bring consistency to your org and deliver accurate calculations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27069e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27069e74 ">To create, update, and delete pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27069e74 ">Salesforce Pricing Design Time User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27069e74 ">To use pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27069e74 ">Salesforce Pricing Run Time User</td>

          </tr>
        </tbody>
      </table>

Predefined pricing procedures are associated with the **PricingTransactionCD** context definition and the **Pricing** usage type. If you want to change the context definition, you can clone and use the prebuilt pricing elements. However, remember that:

- You can’t change the usage type.
- Modifying the context definition can result in inaccurate context mappings.

1. From the App Launcher, find and select **Expression Set Templates**.
2. Change the list view to **All Expression Set Templates**.
3. Select the **Revenue Cloud Default Pricing Procedure Procedure**.
4. Clone and save the expression set template as a new pricing procedure.
5. Use the prebuilt pricing elements required for your scenarios. Add or delete elements based on your pricing needs.
6. After you modify your procedure, [simulate and activate your procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_simulate_activate_pricing_procedure.htm&language=en_US).
7. To use the modified pricing procedure when pricing line items in Revenue Cloud, follow the steps below.
    1. From Setup, in the Quick Find box, enter Revenue Settings, and then select **Revenue Settings**.
    2. In the Set Up Salesforce Pricing section, select your custom pricing procedure.

To understand the functionality of each pricing element and relevant use cases, see [Use Pricing Elements in Pricing Procedures](https://help.salesforce.com/s/articleView?id=ind.pricing_simple_pricing_procedure_example.htm&type=5&language=en_US).

#### See Also

- [Select a Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_set_default_pricing_procedure.htm&language=en_US)
- [Prerequisites to Build Pricing Procedures](https://help.salesforce.com/s/articleView?id=ind.pricing_get_ready_to_build_pricing_procedures.htm&language=en_US)
- [Simple Pricing Procedure Example](https://help.salesforce.com/s/articleView?id=ind.pricing_simple_pricing_procedure_example.htm&language=en_US)
- [Use Pricing Elements in Pricing Procedures](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_element.htm&language=en_US)
- [Unique Pricing Scenarios](https://help.salesforce.com/s/articleView?id=ind.pricing_unique_pricing_scenarios.htm&language=en_US)