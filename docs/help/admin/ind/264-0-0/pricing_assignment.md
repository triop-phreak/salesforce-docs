---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9aca5877ad4addba748e4c11d497cac59129bcf059a1a6bae7c409bc03557170
title: Map Context Tag Data Using Assignment Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_assignment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_assignment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2ad71721b7e4e38d0b058d6ceae3c61959c8aad0a39c788d0cc744afbfbe383
description: Dynamically set or change the values of pricing variables by mapping data between context tags or from a variable directly into a context tag.
products:
  - Revenue Cloud
release: "264"
---
# Map Context Tag Data Using Assignment Element

Dynamically set or change the values of pricing variables by mapping data between context tags or from a variable directly into a context tag.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58645e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58645e79 ">To create, update, and delete pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58645e79 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

The Assignment element supports a wide variety of data types, including currency, numbers, date and time, and dates. You'll find this element especially useful for defining pricing procedures and managing data flows within your pricing process. It's powerful because it operates by using outputs from preceding pricing elements, all without touching the Salesforce database.

Let’s look at a scenario where if a product's Effective To date is null, you can use the Assignment element to automatically populate it with the Effective To date from the quote. Since this element relies on the output of previous pricing elements, you'll need to set a condition for the data values using the List Group element. Then, add the List Price element to fetch the product's base price using the quote's date.

1. [Configure a pricing procedure](https://help.salesforce.com/s/articleView?language=en_US&id=ind.pricing_calculate_volume_or_tiered_discounts_with_cumulative_pricing.htm).
2. Click ![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_add_elements_icon.png)to add the Pricing Setting element and map these variables.
    - Input Variables
        - Line Item: LineItem
    - Output Variables
        - Price Waterfall: price\_water\_fall
        - Net Unit Price: NetUnitPrice.
        - Subtotal: ItemNetTotalPrice
3. Add the List Group element to the pricing procedure and set the following condition.
    1. Filter Condition Requirements: **All Conditions are Met (AND)**
    2. Resource: **EffectiveTo**
    3. Operator: **Is Null**
4. Within the List Container, add the Assignment element.
5. Modify the tag values of the input and output variables based on how you want the variable values to be consumed.
    1. Input Variable: EffectiveDate
    2. Output Variable: EffectiveTo
6. Add the List Price element to fetch the base price of the product based on the modified date variable.
    
    Under Lookup Table Details, select the **Price Book Entries** decision table and map these variables.
    
    - Input Variables
        - Product: Product
        - Price Book: PriceBooks
        - Product Selling Model: ProductSellingModel
    - Input Variables
        - Quantity: LineItemQuantity
    - Output Variables
        - List Price: ListPrice
7. [Simulate and activate your pricing procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_simulate_activate_pricing_procedure.htm&language=en_US).
    
    The JSON output shows how the variables were modified to fetch the list price for your product based on the quote’s date.
    
    ![Assignment Element JSON](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_assignment_JSON.png)

The price waterfall shows the list price generated for the quote’s EffectiveTo date even though the line product’s EffectiveTo date was null.

![Assignment Element waterfall](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_list_price_waterfall.png)