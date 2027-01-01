---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12238dab2380ceb785f2ed31d405e95719b6cd3d14b828c754ddce0a9c679f92
title: Set Up Rates for Usage-Based Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_understand_usage_selling_rate_cards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_understand_usage_selling_rate_cards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d106103ae61547780c542472cf1af9837bf36180838c49113f47f39b8061e2d
description: When you sell a usage-based product, the rate definitions and the rating discovery procedure that you set up in rate management retrieves the rate for these products. These rates are available with the product details when you browse the product catalog.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Rates for Usage-Based Products

When you sell a usage-based product, the rate definitions and the rating discovery procedure that you set up in rate management retrieves the rate for these products. These rates are available with the product details when you browse the product catalog.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

## Configure Rate Cards and Rate Card Entries

Rate cards define the type of rate that you want to set for the service. A base-type rate card defines the standard per-unit cost, whereas a tier— or adjustment-type rate card defines a discounted price based on the defined tiers or volume. For more information, see [Create a Rate Card Entry For Tier Rate Cards](https://help.salesforce.com/s/articleView?id=ind.rm_create_a_tier_rate_card_entry.htm&type=5&language=en_US).

To define the actual rate, standard or discounted, applicable to a service, use rate card entries. These rate card entries contain the actual financial data ($1 per minute). You can mark the entries as negotiable, allowing sales reps to update the rate during the selling process.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note The rate defined in the rate card entries is applicable only if these entries are set to Active. If they’re Draft or Inactive, the corresponding rates won’t appear.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If rate cards don’t appear in the Price By Usage modal, verify the required setup. For details, see [Unable to See Rate Cards in Price By Usage Modal](https://help.salesforce.com/s/articleView?id=004630362&type=1&language=en_US).

## Configure Tier Rate Cards for Commitment-Based Usage Products

In a commitment-based business model, tier rate cards determine how discounts apply on the volume, quantity, or monetary spend a customer has promised to consume.

To apply a resource-specific discount, create a rate card entry and specify a usage resource, such as Compute Hours or API Calls. Whereas to create a blanket discount that’s common across a user's entire account, leave the usage resource field empty.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

Token Commitment—you can configure both, blanket or resource-specific discounts.

- **Blanket discount**—A customer commits to consuming 1,000 tokens. You configure a "Token Commitment Flat" product that applies a flat discount of 10% across all usage resources. In this scenario, you leave the usage resource field empty. Therefore, every resource tied to the commitment receives the 10% discount.
- **Resource-specific discount**—A customer commits to 5,000 tokens. Instead of a flat rate, you configure tier adjustments where you select the rates for each resource separately. In this scenario, you can select the usage resource for which you want the discount to apply. For example, you can define that their token commitment grants them a 30% discount specifically on DB Storage, while other resources might receive a different discount or no discount at all. You can also select a token resource while creating a rate card entry to provide a discount on tokens.

Monetary Commitment—similar to token commitments, you can configure both, blanket or resource-specific discounts.

- **Blanket discount**—A customer agrees to spend $10,000. You configure a "Monetary Commitment Flat" product that applies a flat discount of 10% across all usage resources. In this scenario, you leave the usage resource field empty. Therefore, every resource tied to the commitment receives the 10% discount.
- **Resource-specific discount:** A customer agrees to spend $5,000 in exchange for special rates. When setting up the tier adjustments, you can use the Is Included checkbox to specify the resources that benefit from the discount. For example, you can set up a 5% discount for Compute Time and a 10% discount for DB Storage, marking both as included. If you don’t mark a resource, such as Text Messages as included, it doesn’t benefit from the monetary commitment and is charged at the standard, undiscounted rate.

Quantity Commitment—quantity commitments are resource-specific, as the customer promises to consume a specific quantity of a usage resource.

- **Resource-specific discount:** A customer commits to consuming 1,000 GB of DB Storage and 1,000 minutes of Compute Time. So, you define specific tier rate card entries for each resource. A 20% discount for every unit of DB Storage consumed, and a 10% discount for every minute of Compute Time consumed. As long as the customer doesn’t exceed their 1,000-unit limit for each respective resource, the discounted rates apply.

## Map Rate Card to Price Books

When a sales rep creates a quote and selects a price book, make sure that you’ve linked the selected price book to the applicable rate card. Otherwise, the usage selling process can’t retrieve accurate rates applicable to a service.

## Activate the Rating Discovery Procedure

Make sure that you select the applicable Rating Discovery Procedure in Revenue Settings. The selected procedure fetches the correct rates and discounts during the quoting process. For more information, see [Select Rating Discovery Procedure](https://help.salesforce.com/s/articleView?id=ind.select_a_rating_discovery_procedure.htm&type=5&language=en_US).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

Here are some use cases on how we can set up rate cards for our usage products.

For a standard mobile plan, the setup looks like this:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146417e189">Product</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146417e192">Resource</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146417e195">uOm</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146417e198">Rate Uom</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146417e201">Rate</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146417e205">Note</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Product" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d146417e189 ">Mobile Plan</td>

                <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d146417e192 ">Text Messages</td>

                <td data-label="uOm" class="slds-cell-wrap" style="vertical-align:top;" headers="d146417e195 ">Count</td>

                <td data-label="Rate Uom" class="slds-cell-wrap" style="vertical-align:top;" headers="d146417e198 ">USD</td>

                <td data-label="Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d146417e201 ">0.75</td>

                <td data-label="Note" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d146417e205 ">Text Messages are counted per message, and Data is measured per
                  GB. Both are rated in USD.</td>

              </tr>
              <tr class="">
                <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d146417e192 ">Data</td>

                <td data-label="uOm" class="slds-cell-wrap" style="vertical-align:top;" headers="d146417e195 ">GB</td>

                <td data-label="Rate Uom" class="slds-cell-wrap" style="vertical-align:top;" headers="d146417e198 ">USD</td>

                <td data-label="Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d146417e201 ">1.25</td>

              </tr>
            </tbody>
          </table>

Calculating your bill: After the customer consumes the service, the system calculates their final charge based on the overage, which is the amount of usage that goes beyond any grants included in their plan. The system then applies the rate to that overage quantity. Here's how the charges are calculated based on your consumption:

- Data: The customer consumed 102 GB. Because the plan includes a 2-GB grant, payment is only for the 100-GB overage (102 - 2 = 100). At a rate of $1.25 per GB, the charge is $125 (100 x $1.25).
- Text Messages: The customer consumed 4500 messages. With a 4000 message grant, there’s a 500 message overage (4500 - 4000 = 500). At a rate of $0.75 per message, your charge is $375 (500 x $0.75).

For a mobile token-based plan, here's how the setup looks:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146417e287">Product</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146417e290">Resource</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146417e293">Uom</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146417e296">Rate Uom</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146417e299">Rate</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Product" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d146417e287 ">Mobile Plan</td>

                <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d146417e290 ">Tokens</td>

                <td data-label="Uom" class="slds-cell-wrap" style="vertical-align:top;" headers="d146417e293 ">Each </td>

                <td data-label="Rate Uom" class="slds-cell-wrap" style="vertical-align:top;" headers="d146417e296 ">USD</td>

                <td data-label="Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d146417e299 ">0.75</td>

              </tr>
              <tr class="">
                <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d146417e290 ">Text Messages</td>

                <td data-label="Uom" class="slds-cell-wrap" style="vertical-align:top;" headers="d146417e293 ">Count</td>

                <td data-label="Rate Uom" class="slds-cell-wrap" style="vertical-align:top;" headers="d146417e296 ">Token</td>

                <td data-label="Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d146417e299 ">5</td>

              </tr>
              <tr class="">
                <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d146417e290 ">Data</td>

                <td data-label="Uom" class="slds-cell-wrap" style="vertical-align:top;" headers="d146417e293 ">GB</td>

                <td data-label="Rate Uom" class="slds-cell-wrap" style="vertical-align:top;" headers="d146417e296 ">Token</td>

                <td data-label="Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d146417e299 ">10</td>

              </tr>
            </tbody>
          </table>

To use tokens with a usage-based rate card, you're essentially creating a two-step currency conversion process for your products. First, customers buy virtual currency (tokens), and then they use those tokens to pay for their usage of a product or service. In this model, your rate card has two types of entries: one for the tokens themselves and another for each resource you offer.

   
| Resource | Consumption | TOKEN Rate | Final Tokens |
| --- | --- | --- | --- |
| Data | 102 GB | 10 tokens per GB | 102 x 10 = 1020 tokens |
| Text Messages | 5500 messages | 5 tokens per message | 5500 x 5 = 27500 tokens |

Calculating your bill: Usage Management calculates the total number of tokens used for each resource and then converts that total into a monetary value. The total number of tokens used is 28,520. If the customer had a grant of 5,000 tokens, their final overage is 28,520 - 5,000 = 23,520 tokens. At a Product Per Point (PPP) rate of $0.75 per token, the final charge is $17,640.

#### See Also

- [Enable Rate Management](https://help.salesforce.com/s/articleView?id=ind.rm_enable_rate_management.htm&type=5&language=en_US)
- [Rate Card and Rate Card Entries](https://help.salesforce.com/s/articleView?id=ind.rm_rate_cards_and_rate_card_entries.htm&type=5&language=en_US)
- [Clone the Default Rating Discovery Procedure](https://help.salesforce.com/s/articleView?id=ind.rm_clone_the_default_rating_discovery_procedure.htm&type=5&language=en_US)
- [View Applicable Rates for Individual Assets](https://help.salesforce.com/s/articleView?id=ind.um_track_usage_with_unified_dashboard.htm&type=5&language=en_US)