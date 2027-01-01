---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc6085038ce1c6739415b8705bc4d3fd4a0e4c36117da78e213577edc13c52ae
title: "Skills Reference for Salesforce in Claude: B2B Commerce"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/claude_b2b_commerce_skills_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.claude_b2b_commerce_skills_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 581ad34dcda97d9011b172568eb10a2fcbb8d70a5f01cae28ef90baa6dfed75d
description: Browse the skills for B2B Commerce teams available in Salesforce in Claude, organized by use case. Analyze store performance, create promotions, manage buyer quotes, and place orders for your buyers.
products:
  - Platform
release: "264"
---
# Skills Reference for Salesforce in Claude: B2B Commerce

Browse the skills for B2B Commerce teams available in Salesforce in Claude, organized by use case. Analyze store performance, create promotions, manage buyer quotes, and place orders for your buyers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires Claude Team or Claude Enterprise</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Use of Salesforce in Claude is subject to the Order Form Supplement for AIforce Software at [https://www.salesforce.com/company/legal/](https://www.salesforce.com/company/legal/).

Skills are prebuilt prompts that specify exactly what data to pull and what action to take. Claude automatically matches your request to the right skill. You don't need to know a skill's name, but you can run a skill directly by typing "/" followed by the skill ID. See [How Skills Work in Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.how_skills_work.htm&release=264.0.0&type=5 "Learn how skills automatically match your requests to the right action in Salesforce in Claude.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Skills marked with an asterisk (\*) can create and update records. Your admin decides whether Salesforce in Claude can change records. See [How Record Creation and Updates Work in Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.salesforce_in_claude_record_crud.htm&release=264.0.0&type=5 "Learn how record creation, editing, permissions, and validation rules function when managing records in Salesforce in Claude.").

These skills require B2B Commerce. Each skill works only with the B2B Commerce features that your org has licenses for and that you have access to.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note The store and account insights skills require Data 360. Insights currently support single-currency orgs only.

Jump to category:

- [Store and Account Insights](#claude_b2b_commerce_skills_ref__store_and_account_insights)
- [Quotes](#claude_b2b_commerce_skills_ref__quotes)
- [Orders on Behalf of Buyers](#claude_b2b_commerce_skills_ref__orders_on_behalf_of_buyers)

## Store and Account Insights

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:23.809523809523814%">
          <col style="width:42.85714285714287%">
          <col style="width:33.333333333333336%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2214e139">Skill</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2214e142">What It Does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2214e145">Try Asking</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e139 ">Get Store Insights (<code>b2b-insights</code>)</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e142 ">Get a combined view of your store's revenue, orders, products, inventory, and accounts, including sales trends, growth against targets, and conversion rates.</td>

            <td data-label="Try Asking" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e145 ">
              <ul>
                <li><q>How is our US store doing this quarter?</q></li>

                <li><q>How are sales, inventory, and accounts trending across our US store?</q></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e139 ">Check Store Performance (<code>b2b-insights-store-performance</code>)</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e142 ">See your store's revenue, total orders, average order value, period-over-period growth, and fulfillment breakdown.</td>

            <td data-label="Try Asking" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e145 ">
              <ul>
                <li><q>Show me the revenue trend for the past 6 months for my US Store.</q></li>

                <li><q>How good are our sales from the last 2 years?</q></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e139 ">Review Product Performance (<code>b2b-insights-product-performance</code>)</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e142 ">Rank your products and categories by sales, including top sellers, units ordered, sales trends, growth rates, and products that haven't sold.</td>

            <td data-label="Try Asking" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e145 ">
              <ul>
                <li><q>What were our best-selling products last quarter?</q></li>

                <li><q>Which products haven't sold this month?</q></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e139 ">Review Inventory and Returns (<code>b2b-insights-inventory-returns</code>)</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e142 ">Review your stock levels, stale inventory, inventory value, and days of supply, along with return rates and the reasons buyers return products.</td>

            <td data-label="Try Asking" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e145 ">
              <ul>
                <li><q>Which products in our US store have stale stock?</q></li>

                <li><q>What are our return rates and top return reasons this quarter?</q></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e139 ">Check Account Health (<code>b2b-insights-account-health</code>)</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e142 ">Check an account's purchase frequency, recency, spending changes, and buyer logins, and find accounts at risk of going inactive.</td>

            <td data-label="Try Asking" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e145 ">
              <ul>
                <li><q>Which accounts from the US Store are at risk?</q></li>

                <li><q>Check the account health for Acme.</q></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Quotes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:23.809523809523814%">
          <col style="width:42.85714285714287%">
          <col style="width:33.333333333333336%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2214e305">Skill</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2214e308">What It Does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2214e311">Try Asking</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e305 ">Manage Buyer Quotes * (<code>b2b-quote-management</code>)</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e308 ">Review the quote requests that your buyers submit, adjust prices and discounts, add products from the buyer's catalog, add notes that your buyer can see, and approve or reject the quote.</td>

            <td data-label="Try Asking" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e311 ">
              <ul>
                <li><q>Show me pending quotes for Acme.</q></li>

                <li><q>Give Acme a 15% goodwill discount on this quote.</q></li>

                <li><q>Add a free case of nitrile gloves to the Acme quote.</q></li>

                <li><q>Approve this quote.</q></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Orders on Behalf of Buyers

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:23.809523809523814%">
          <col style="width:42.85714285714287%">
          <col style="width:33.333333333333336%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2214e375">Skill</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2214e378">What It Does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2214e381">Try Asking</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e375 ">Place an Order for a Buyer * (<code>b2b-checkout-anywhere</code>)</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e378 ">Place a new order or reorder a past one on a buyer's behalf, from finding products to checking out, without switching to the storefront.</td>

            <td data-label="Try Asking" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e381 ">
              <ul>
                <li><q>Start a new order for Acme with PO 4500124.</q></li>

                <li><q>Place an order on behalf of Acme.</q></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e375 ">Find Products for a Buyer (<code>b2b-product-discovery</code>)</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e378 ">Browse a buyer's catalog categories, search by keyword or SKU, and see product details, variations, and the buyer's own prices.</td>

            <td data-label="Try Asking" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e381 ">
              <ul>
                <li><q>Show me the top-level categories in Acme's catalog.</q></li>

                <li><q>What's Acme's price for SKU GLV-1001?</q></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e375 ">Manage a Buyer's Cart * (<code>b2b-cart-management</code>)</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e378 ">View and edit a buyer's cart, including adding products from their catalog, changing quantities, removing items or clearing the cart, applying or removing coupon codes, and rerunning promotions.</td>

            <td data-label="Try Asking" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e381 ">
              <ul>
                <li><q>Add 5 cases of nitrile gloves to Acme's cart.</q></li>

                <li><q>Change the quantity of SKU GLV-1232 in Acme's cart to 20.</q></li>

                <li><q>Show me Acme's cart totals.</q></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e375 ">Check Out a Cart * (<code>b2b-checkout</code>)</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e378 ">Check out a buyer's cart by choosing their billing and shipping addresses and a delivery method, paying with a purchase order number, and placing the order.</td>

            <td data-label="Try Asking" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e381 ">
              <ul>
                <li><q>Check out Acme's cart with standard shipping and PO 4500123.</q></li>

                <li><q>Resume the checkout for Acme.</q></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e375 ">Review and Reorder Orders * (<code>b2b-order-management</code>)</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e378 ">Look up a buyer's past orders and order details, including line items, payments, and adjustments, and reorder a past order into the buyer's cart.</td>

            <td data-label="Try Asking" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e381 ">
              <ul>
                <li><q>Show me Acme's recent orders.</q></li>

                <li><q>Pull up order 00001234.</q></li>

                <li><q>Reorder Acme's last order.</q></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Skill" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e375 ">Suggest and Create Promotions * (<code>b2b-promotion-management</code>)</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e378 ">Get promotion suggestions based on your store's performance, and then draft, validate, and create active promotions for your storefront.</td>

            <td data-label="Try Asking" class="slds-cell-wrap" style="vertical-align:top;" headers="d2214e381 ">
              <ul>
                <li><q>Suggest promotions to move our slow-selling products.</q></li>

                <li><q>Create a 10% off promotion on cleaning supplies for the next 30 days.</q></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>