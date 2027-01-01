---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c3263d60926e95bdb9c540a5b83214756be4949df04a1cbc971cb651cab0c96
title: Create a Pricing Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_create_pricing_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_create_pricing_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93b55fe18fd083dbb6765f7a1cd93f6ffb3a2dc3703d048291163e1ab175150b
description: The pricing procedure defines the pricing rules and discount elements that are run when calculating prices for quotes. Create one pricing procedure with Life Sciences Commercial as its Usage Subtype. This procedure can coexist in the same org as procedures for other business units, and is applicable for both web and iPads. All Life Sciences Cloud quoted orders are routed to this procedure and not to any other procedures in your org. You can't delete a procedure that is currently set as the default.
products:
  - Life Sciences
release: "264"
---
# Create a Pricing Procedure

The pricing procedure defines the pricing rules and discount elements that are run when calculating prices for quotes. Create one pricing procedure with Life Sciences Commercial as its Usage Subtype. This procedure can coexist in the same org as procedures for other business units, and is applicable for both web and iPads. All Life Sciences Cloud quoted orders are routed to this procedure and not to any other procedures in your org. You can't delete a procedure that is currently set as the default.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d184022e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184022e66 ">To create a pricing procedure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184022e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. In the App Launcher, find and select **Pricing Procedures**.
2. Click **New**.
3. Enter a name for the procedure.
4. In the Context Definition field, select an active context definition.
    
    For example, SalesTransactionContext.
5. Set Usage Type to **Pricing**.
6. Set Usage Subtype to **Life Sciences Commercial**.
7. Save your changes.
8. Click the pricing procedure version.
9. Add pricing elements required for your business. See [Pricing Elements](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_pricing_elements.htm&release=264.0.0&type=5 "Pricing elements are the fundamental building blocks used to construct a pricing procedure. Use these elements to define how Salesforce calculates and applies prices for quoted orders.").

#### See Also

- [Configure Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&type=5&language=en_US)