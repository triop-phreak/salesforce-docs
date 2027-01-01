---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d97abedc18767fa6bcec44517f0b044e9857af17a24c763c3c82b62750c3fa05
title: Use the Price Revision Element in a Pricing Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_use_the_price_revision_element_in_a_pricing_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_use_the_price_revision_element_in_a_pricing_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d75b7dcd7f881eb104d12ee7ab20a96af3c44e0604b090f4ea3088b479ee1029
description: To maintain profitability on renewals, use the Price Revision element to automatically adjust for inflation and rising operational costs on quotes.
products:
  - Revenue Cloud
release: "264"
---
# Use the Price Revision Element in a Pricing Procedure

To maintain profitability on renewals, use the Price Revision element to automatically adjust for inflation and rising operational costs on quotes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d244357e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d244357e82 ">To create pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d244357e82 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note After your Salesforce org updates to Winter ’26, users who have Price Tracking enabled may be unable to use the Price Revision feature because the Index Rate decision table may be deactivated. To activate the Index Rate decision table, from Setup, search for and select **Decision Tables**. Select the **Index Rate** decision table and activate it.

Let’s consider a scenario where a business wants to adapt its pricing to frequent inflationary effects in a country that we’ll call ABC. To achieve this, it secures an agreement with its customers for an annual price increase equivalent to the Consumer Price Index (CPI) plus 5%, while ensuring the total adjustment is capped at 10%.

Calculating the revised price of a product involves a few key steps.

1. [Add picklist values to the Region field on the Index Rate entity](https://help.salesforce.com/s/articleView?id=ind.pricing_use_the_price_revision_element_in_a_pricing_procedure.htm&release=264.0.0&type=5 "Before you create an index rate record, you’ll need to add Region picklist values to the Index Rate entity's Region field.").
2. [Create a price revision policy record](https://help.salesforce.com/s/articleView?id=ind.pricing_use_the_price_revision_element_in_a_pricing_procedure.htm&release=264.0.0&type=5 "Configure an inflation policy for the country of ABC to enable sales reps to apply specific price uplifts to quotes and deals based on its defined inflation rate.").
3. [Define the index rates](https://help.salesforce.com/s/articleView?id=ind.pricing_use_the_price_revision_element_in_a_pricing_procedure.htm&release=264.0.0&type=5 "The index rates entity stores inflation rates for various periods of time based on different time periods.").
4. [Add the Price Revision element to a pricing procedure to calculate the adjusted prices due to inflation.](https://help.salesforce.com/s/articleView?id=ind.pricing_use_the_price_revision_element_in_a_pricing_procedure.htm&release=264.0.0&type=5)

## Modify the Index Rate Record Page

Before you create an index rate record, you’ll need to add Region picklist values to the Index Rate entity's Region field.

1. From Setup, in Object Manager, search for and select **Index Rate**.
2. Select Fields & Relationships, and then click **Region**.
3. In the Region Picklist Values section, click **New**.
4. Enter country names. For our use case, specify ABC.
5. Save your changes.

## Create a Price Revision Policy Record

Configure an inflation policy for the country of ABC to enable sales reps to apply specific price uplifts to quotes and deals based on its defined inflation rate.

Before creating a price revision policy, you need to understand the two policy types:

- **Flat**. This policy type uses a manually entered uplift value (a policy adjustment). The system doesn't reference a decision table to find the value.
- **Price Index**. This policy type automatically retrieves the uplift value from the Index Rate decision table, ensuring the rate matches the input criteria.

1. From the App Launcher, find and select **Price Revision Policies**.
2. Click **New**.
3. Specify these details.
    1. Name: ABC CPI
    2. Type: Price Index
    3. Effective From: 1/1/2025
    4. Effective To: 12/31/2025
    5. Region: ABC
    6. Formula: MAX(10, PriceIndex + 5)
        
        To define a formula, follow the steps below.
        
        1. Select a function in the **Search functions…** field. Here, select MAX.
        2. Highlight the value within the brackets and delete it.
        3. Place your cursor in the brackets and then, enter 10,.
        4. Select a resource from the **Select a resource...** field. Here, select PriceIndex.
        5. Select an operator from the Enter an operator… field. Here, select +.
        6. Enter **5**. All numerical values as treated as a percentage.
            
            ![Price Revision Formula](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_price_revision_formula.png)
4. Save your changes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Effective date ranges for the same region can’t overlap, unless you’re on a multi-currency organization.

## Define Index Rates

The index rates entity stores inflation rates for various periods of time based on different time periods.

1. From the App Launcher, find and select **Index Rates**.
2. Click **New**.
3. Specify these details.
    1. Name: ABC CPI 2025
    2. Rate: 8
    3. Valid Start Date: 1/1/2025
    4. Valid End Date: 12/31/2025
    5. Region: ABC
    6. Usage Type: Pricing
4. Save your changes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Effective date ranges for the same region can’t overlap, unless you’re on a multi-currency organization.

### Add the Price Revision Element

1. Create a pricing procedure. To create a pricing procedure, follow the first 5 steps in [Configure Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&language=en_US).
2. Add the Pricing Setting element and map these variables.
    - Input Variables
        - Line Item: LineItem
    - Output Variables
        - Price Waterfall: price\_water\_fall
        - Net Unit Price: NetUnitPrice.
        - Subtotal: ItemNetTotalPrice
3. Add the List Price element to fetch the base price of the product.
    
    Under Lookup Table Details, select the **Price Book Entries V2** decision table and map these variables.
    
    - Input Rule Variables
        - Product: Product
        - Price Book: PriceBooks
        - Product Selling Model: ProductSellingModel
    - Input Variables
        - Quantity: LineItemQuantity
    - Output Variables
        - List Price: ListPrice
        - Subtotal: ItemNetTotalPrice
4. Add the Price Revision element to adjust prices for a product.
    
    Under Lookup Table Details, select the **Index Rate** decision table and map these variables.
    
    - Input Rule Variables
        - Valid Start Date and Valid End Date: ItemConsumerPriceIndexDate\_std. The date range for the price revision. This range must fall within the effective date range specified in the index rate record
        - Region: ItemPriceRevisionPolicyRegion\_std. This is the region where you’re verifying the inflation rate.
    - Input Variables
        - Quantity: LineItemQuantity
        - Price Revision Policy: ItemPriceRevisionPolicyName\_std. This is the name of the price revision policy record.
        - Input Unit Price: ListPrice
        - Policy Type: ItemPriceRevisionPolicyType\_std. This is the policy type you’ve selected in the price revision policy record, which can be either Flat or Price Index.
        - Price Revision Formula: ItemPriceRevisionPolicyFormula\_std. This is the formula you’ve provided in the price revision policy record.
5. To calculate each ramp segment's price uplift from the previous segment's uplift percentage instead of the original list price, select **Enable Compound Uplift**.
    
    This checkbox appears only after you select a lookup table and exposes these fields. Select this option only if the transaction includes ramp segments. If you select \*\*Enable Compound Uplift\*\* on a transaction that doesn't include ramp segments, the element calculates those lines using the standard, non-compounding calculation instead.
    
    - - Ramp Identifier: Groups line items into the same ramp so that its segments compound independently of other ramps on the same transaction. The pricing engine calculates prices for lines without a Ramp Identifier independently.
        - Base Price Multiplier: The starting multiplier for the ramp. Leave this field blank for a new sale to default the value to 1. For an amendment or renewal, enter the ramp's compounded multiplier from the prior transaction.
        - Uplift Method: Determines whether a segment's uplift compounds or uses the standard, noncompounding calculation. Leave this field blank to default to standard.
        - Effective From and Effective To: The date range for the segment. Every segment in a compounding ramp group requires a unique Effective From date, which the element uses to determine the calculation order.
        
        If you later change or remove the selected lookup table, the system automatically clears enable compound uplift and hides the related fields.
6. Click ![Pricing Procedure Builder icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_procedure_builder_icon.png)and select **Include in Output**.
7. Save your procedure.
8. Click **Simulate**
9. Specify the input values for subscriptions to Slack along with the additional uplift of 5% that must be added to maintain gross margins. Click **Simulate** again.
    
    The price waterfall shows the Price Revision updates, confirming that your procedure is working as expected.
    
    ![Price Revision Price Waterfall](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_price_revision_waterfall.png)

When you simulate a pricing procedure, you can enter the formula manually to verify if the adjusted prices are reflected for a given product. However, when a sales rep creates a quote, they'll see this information on the quote itself, along with the option to enter additional uplift data.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important

- If your waterfall doesn’t reflect the right values, we recommend refreshing your Index Rate decision table.
- Compound uplifts require a unique Effective From date on every segment in a ramp group. If any segment is missing this date, or if two segments share the same date, pricing calculations fail for the entire ramp group rather than only the affected segment.
- Mix compounding and standard-uplift lines in the same transaction. Standard-uplift lines calculate independently and do not compound.
- If the pricing procedure uses delta pricing and you enable Compound Uplift, the Price Revision element reprices every line in the ramp group each time it runs, regardless of the delta pricing setting. This behavior applies only to lines that use Compound Uplift. Delta pricing behaves normally for lines that do not use it.
- To use compound uplifts, create a new pricing procedure. Existing pricing procedures do not support this capability.
- When you select Enable Compound Uplift, the Policy Type and Price Revision Formula fields no longer require values.