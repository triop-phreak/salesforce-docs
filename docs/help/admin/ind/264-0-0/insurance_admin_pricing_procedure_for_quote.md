---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 342b77975ea8958e06a226fd646e7a70347cabcec7f4ba278b000b21817b1d01
title: Assign a Pricing Procedure to a Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_pricing_procedure_for_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_pricing_procedure_for_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2266f912097cfec460c1ccf8680cd1c4235f7cc6256ad2cdd445782404be937
description: To provide your customers with the most precise pricing experience, specify the pricing procedure that you want to use at the product level.
products:
  - Insurance
release: "264"
---
# Assign a Pricing Procedure to a Product

To provide your customers with the most precise pricing experience, specify the pricing procedure that you want to use at the product level.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d384664e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d384664e67 ">To create and update procedure plan definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d384664e67 ">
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
5. Find and select **Product (Product2)** as the primary object.
6. As the context definition, select the extended context you created from **InsuranceContext**.
7. Save the definition.
8. Open the procedure plan definition. If necessary, set the context mapping to read and save data from a mapped object.
9. In Procedure Plan Sections, click **Add**.
10. Enter a name, and select **Pricing Procedure** as the section type. Make sure that **Standard** is selected, and then save your changes.
11. Select **Rule-based** as the resolution type, and then click **Add Criteria**.
12. Set the criteria for the rule-based pricing procedure.
    
    For example, to set InsuranceDefaultPricingProcedure as the pricing procedure to be used for a product called Auto Root, the pricing admin sets this criterion.
    
      
    | Resource | Operator | Output Value |
    | --- | --- | --- |
    | Product Name | Equals | Auto Root |
13. Add as many criteria as you need for your pricing setup.
14. Save your changes, and activate the definition of your procedure plan.