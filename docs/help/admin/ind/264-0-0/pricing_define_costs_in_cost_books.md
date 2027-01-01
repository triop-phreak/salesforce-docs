---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 485ef1f4c28cbf64735c2da7f590b58bbcf361ef08891000368cd58093b59d47
title: Define Costs in Cost Books
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_define_costs_in_cost_books.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_define_costs_in_cost_books.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7156115e89793e6df6868c1bb0021d40d7b38b914ea8f45b49e311cc465b8f8
description: A cost book acts as a detailed expense tracker for your products. Think of it as the place where you record every cost associated with creating or delivering a product or service. Within a cost book, you create individual entries for each specific expense, such as the cost of raw materials, manufacturing, or shipping. These detailed cost entries are then linked directly to the corresponding product in your catalog, giving you a clear, itemized view of what it truly costs to bring that item to market.
products:
  - Revenue Cloud
release: "264"
---
# Define Costs in Cost Books

A cost book acts as a detailed expense tracker for your products. Think of it as the place where you record every cost associated with creating or delivering a product or service. Within a cost book, you create individual entries for each specific expense, such as the cost of raw materials, manufacturing, or shipping. These detailed cost entries are then linked directly to the corresponding product in your catalog, giving you a clear, itemized view of what it truly costs to bring that item to market.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73426e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73426e84 ">To create and manage cost books:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73426e84 ">Salesforce Pricing Design Time User</td>

          </tr>
        </tbody>
      </table>

This cost information is the foundation for building a smart and profitable pricing strategy. Once you know the true cost of a product, you can move beyond guesswork and set selling prices that ensure a healthy profit margin or markup. This allows you to accurately analyze the profitability of each item you sell, helping you make informed decisions on everything from sales promotions to product development, and ultimately ensuring your business remains profitable.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Cost book entries record product costs for tracking purposes only. You can't use this cost data on quotes or orders. Salesforce Pricing doesn't pull cost book entries into quote lines, and doesn't calculate margins or markups from them. Additionally, you can't reference cost book data directly in pricing procedures.

- **[Example: Calculate Margin by Using a Standard Cost Book](https://help.salesforce.com/s/articleView?id=ind.pricing_calculate_margin_by_using_a_standard_cost_book.htm&release=264.0.0&type=5)**  
    Salesforce Pricing doesn't bring cost data into the quote line or calculate margin automatically. This example shows one way to surface cost on the quote line item and calculate margin from it, using standard Salesforce Pricing building blocks and custom fields.

## Create a Cost Book

1. From App Launcher, find and select **Price Management**.
2. From the app navigation menu, select **Cost Books**.
3. On the Cost Books page, click **New**.
4. Give your cost book a name.
5. Set a date range to determine the cost book’s validity.
6. Optionally, you can designate a cost book as the default.
7. Save your changes.

## Add Cost Book Entries

A cost book entry is each cost factor that is tracked as a product with the cost price.

1. From App Launcher, find and select **Price Management**.
2. From the app navigation menu, select **Cost Books**, and then select a cost book.
3. Under the Related tab, under Cost Book Entry, click **New**.
4. Search for and select a product.
    
    Each cost factor is stored as a product record.
5. Enter the cost of the product.
6. Specify the cost currency.
7. Set the date range.
8. If necessary, enter a description.
9. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note The cost book details are populated when you create the cost book entry from the cost book record. If you directly navigate to the Cost Book Entry page, you must associate the cost book entry with a cost book.