---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92f3aa015e415e086fe7eaa8a9d57622bd98a1ab83a843b088641f1f39827a09
title: Configure the Proration and Subscription Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_add_the_subscription_price_proration_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_add_the_subscription_price_proration_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98d03612cbd243e450b1c6eef89e54da45cdc290a94515c113bac99f0118f5a2
description: To calculate time-based pricing, use the Proration and Subscription elements.
products:
  - Revenue Cloud
release: "264"
---
# Configure the Proration and Subscription Element

To calculate time-based pricing, use the Proration and Subscription elements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d137904e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137904e82 ">To create, update, and delete pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137904e82 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

Let's consider a cloud storage subscription service with a standard monthly price of $150. If a customer starts their subscription mid-month, the pricing model accurately prorates the cost based on the remainder of that month.

1. Create a pricing procedure. To create a pricing procedure, follow the first 5 steps in [Configure Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&language=en_US).
2. Now, add the Pricing Setting element and map these variables.
    - Input Variables
        - Line Item: LineItem
    - Output Variables
        - Price Waterfall: price\_water\_fall
        - Net Unit Price: NetUnitPrice.
        - Subtotal: ItemNetTotalPrice
3. Add the Proration element to adjust the price for a partial pricing period and map these variables.
    - Input Variables
        - Effective From: EffectiveFrom
        - Effective To: EffectiveTo
        - Proration Period: PricingTermUnit
        - Start Proration Period: StartProrationPeriod
        - Start Proration Period Day: StartProrationPeriodDay
        - StartProration Period Month: StartProrationPeriodMonth
        - Allow Partial Proration Periods: AllowPartialProrationPeriods
        - Selling Model Type: ProductSellingModel
        - Subscription Term Unit: ItemSubscriptionTermUnit
        - Subscription Term: ItemSubscriptionTerm
    - Output Variables
        - Proration Multiplier: PricingTermCount
4. Click ![Pricing Procedure Builder icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_procedure_builder_icon.png)and select **Include in Output**.
5. Set your preferences for profile access.
6. Add the Subscription element to calculate the total subscription price based on the input unit price and pricing term count. Map these variables.
    - Input Variables
        - Quantity: LineItemQuantity
        - Proration Multiplier: PricingTermCount
        - Net Unit Price: ListPrice
    - Output Variables
        - Total Subscription Price: ItemNetTotalPrice
        - Subscription Net Unit Price: NetUnitPrice
7. Click ![Pricing Procedure Builder icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_procedure_builder_icon.png)and select **Include in Output**.
8. Finally, set your preferences to view pricing information, profile access, and rank information.
9. Save your procedure.
10. Click **Simulate** to test your procedure.
11. Enter the input values for your laptop product and click **Simulate** again.

      
| scenario | period(effective from to effective to) | total days | multiplier | list price | quantity | calculated price |
| --- | --- | --- | --- | --- | --- | --- |
| Full Monthly Period | Apr 18, 2021 – Dec 17, 2021 | 8 full months | 1.0000 (each month) | $150 | 1 | $1,200.00 |
| Partial Period | Dec 18, 2021 – Dec 31, 2021 | 14/ 31 | 0.4516 | $150 | 1 | $67.74 |
| Partial Period (Leap Year) | Feb 10, 2024 – May 9, 2024 | 81/ 90 | Mixed (3 periods: 0.6897, 1.0000, 1.0000) | $150 | 5 | $2,234.98 |
| Full Period (Leap Year) | Jan 18, 2024 – May 17, 2024 | 121 | 1.0000 (all months) | $150 | 5 | $3,000.00 |

The price waterfall shows where subscription pricing was applied based on a full leap year's pricing period, confirming your procedure is working as expected.

![Subscription waterfall](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_subscription_waterfall.png)