---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 512f27f5b7db2caa087077faf74e4b4ed62621cf3eb481d1e2e98fab5359b751
title: Assign a Pricing Procedure to a Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_pricing_procedure_for_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_pricing_procedure_for_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6256d5ca3c9417edd8ae681a150b349c3e2829d816046f4f0715b1c6d237ab78
description: To provide a default pricing procedure at the quote level, or to create discounts or policies that apply across products, assign a pricing procedure to a quote.
products:
  - Insurance
release: "264"
---
# Assign a Pricing Procedure to a Quote

To provide a default pricing procedure at the quote level, or to create discounts or policies that apply across products, assign a pricing procedure to a quote.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d372831e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d372831e67 ">To create and update procedure plan definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d372831e67 ">
              <p>Procedure Plan Access</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Design Time
                User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Procedure Plan, and then select **Procedure Plan Definitions**.
2. Click **New**.
3. Enter a title and a developer name.
4. Select **Insurance** as the process type.
5. Find and select **Transaction Processing Type** as the primary object.
6. As the context definition, select the extended context you created from **InsuranceContext**.
7. Save the definition.
8. Open the procedure plan definition. If necessary, set the context mapping to read and save data from a mapped object.
9. In Procedure Plan Sections, click **Add**.
10. Enter a name, and select **Pricing Procedure** as the section type. Make sure that **Standard** is selected, and then save your changes.
11. Select **Rule-based** as the resolution type, and then click **Add Criteria**.
12. Set the criteria for the rule-based pricing procedure.
    
    For example, to set InsuranceDefaultPricingProcedure as the pricing procedure to be used for a transaction processing type called Auto Quotes, the pricing admin sets this criterion.
    
      
    | Resource | Operator | Output Value |
    | --- | --- | --- |
    | Label | Equals | Auto Insurance Type (The MasterLabel value) |
13. Add as many criteria as you need for your pricing setup.
14. Save your changes, and activate the definition of your procedure plan.

#### See Also

- [Procedure Plan Framework](https://help.salesforce.com/s/articleView?id=ind.pricing_procedure_plan_framework.htm&language=en_US)
- [Create a Custom Procedure Plan Definition](https://help.salesforce.com/s/articleView?id=ind.pricing_create_a_custom_procedure_plan_definition.htm&language=en_US)