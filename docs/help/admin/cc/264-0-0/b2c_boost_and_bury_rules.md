---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 522cbee795d61bf7a6160cb319ed5f543f073edc35a0120bbd275cf2c68a8c5f
title: Boost and Bury Rules for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_boost_and_bury_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_boost_and_bury_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f7cb64d537cd18b22d29982fc63bf0203b14e9ae0ca0ab2f12dc59a0ec8260a
description: Boost and bury rules influence product ranking in search keyword and category results while preserving standard relevance and sorting logic.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Boost and Bury Rules for B2C Commerce

Boost and bury rules influence product ranking in search keyword and category results while preserving standard relevance and sorting logic.

Use boost and bury rules to promote seasonal or high-margin products, deemphasize products that you don't want to dominate results, and apply targeted merchandising logic for specific search terms or categories. You can run rules during a set time window and target products by type or by shopper behavior metrics, such as revenue and sales velocity. The rules adjust product scores before final sorting to promote or deprioritize strategic products without hard overrides.

## How Boost and Bury Rules Work

The rule defines the products to target, the context in which the rule applies, and how strongly to adjust the ranking. A boost and bury rule has these components.

- Rule definition: Specify the boost or bury behavior, the value, and if the rule is active. A product must still be relevant to appear in the search results. Buried products are deprioritized but not removed from the search results.
- Targets: Identify which products the rule impacts, by using criteria, such as product IDs and attributes. Targets are evaluated independently of search terms and cached to avoid increasing query times.
- Qualifiers: Define when the rule applies for a search term or category. Rules without qualifiers apply site-wide.

## Boost and Bury Rules and Sort Rules

Boost and bury rules work with the existing sort rules rather than replace them.

When a boost or bury rule is active, it influences ranking by modifying the values of the text\_relevance and category\_position sort attributes. All other sort attributes remain unchanged. This table describes how boost and bury rules influence the text\_relevance and category\_position sort attributes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d200402e71">Sort Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d200402e74">How the Attribute Is Adjusted</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Sort Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d200402e71 ">text_relevance</td>

            <td data-label="How the Attribute Is Adjusted" class="slds-cell-wrap" style="vertical-align:top;" headers="d200402e74 ">
              <p>For search experiences:</p>
              <ul>
                <li>Boosted products receive a higher relevance score.</li>

                <li>Buried products receive a lower relevance score.</li>

                <li>Sorting then proceeds normally by using the adjusted values.</li>

              </ul>
              <p style="margin-bottom:0;">This approach lets boosted products compete fairly based on how relevant the
                products are to the search term.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sort Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d200402e71 ">category_position</td>

            <td data-label="How the Attribute Is Adjusted" class="slds-cell-wrap" style="vertical-align:top;" headers="d200402e74 ">
              <p>For category experiences, the attribute is modified only when the shopper is
                viewing a category by navigating directly to a category page or by reaching
                category results through search.</p>
              <p>If the shopper isn't in a category context, the category_position attribute isn't
                affected.</p>
              <p>This approach prevents category merchandising rules from
                unintentionally impacting pure keyword searches.</p>
              <p style="margin-bottom:0;">Boosting products without a
                category position doesn’t push down products that have a category position.
                Products with a category position are sorted before products that don’t have a
                category position. A boost rule acts as a tie-breaker only between products that
                share position value.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Supported Operators and Data Types

You can use these data types: string, boolean, integer, number, date, and date-time. See [Supported Data Types for Search and Sorting Rules](https://help.salesforce.com/s/articleView?id=cc.b2c_supported_data_types_for_search_and_sorting_rules.htm&type=5&language=en_US). Boost and bury rules support these operators:

- Equals
- Contains
- Is defined
- Is not defined
- Does not equal
- Starts with
- Greater than
- Less than

If you're using an Active Data attribute, the rule can't include the Contains or Starts with operators. Custom Active Data attributes follow the same operator restriction. If a product attribute and an Active Data attribute share a name, the rule uses the product attribute. After you rebuild the Active Data search index, the rule uses the new values.

Availability attributes support a subset of these operators. See [Availability Attributes](https://help.salesforce.com/s/articleView?id=cc.b2c_boost_and_bury_rules.htm&release=264.0.0&type=5).

Greater than and Less than exclude the value that you enter. Greater than or equal to and Less than or equal to aren't supported.

## Boost and Bury Rule Precedence

If multiple rules apply to a product, the system selects one rule based on scope in this order of precedence.

- Search term scope (most specific)
- Category scope (subcategories don’t inherit rules from their parent categories)
- Site-wide scope (least specific)

If multiple rules of the same specificity match a product, the most recently created rule takes precedence.

## Condition Logic

The ANY or ALL conditions affect the results of the targeted products. For example, both of these rules target the category Mens Shoes. The first rule boosts only men’s blue sneakers. The second rule boosts blue sneakers and slip-on sneakers.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_example.png)

Example

Target: Mens | Clothing | Shoes

Rule Name: Boost Blue Sneakers

ALL Conditions:

Attribute: Refinement Color, Operator: Equals, Value: blue

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_example.png)

Example

Target: Mens | Clothing | Shoes

Rule Name: Boost Sneakers

ANY Conditions:

Attribute: Refinement Color, Operator: Equals, Value: blue

Attribute: Refinement Type, Operator: Equals, Value: slip-on

## Feature Toggles for Boost and Bury

Some boost and bury capabilities depend on feature toggles. For information about turning on toggles, see [Set Feature Switches (Toggles) in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_feature_switches.htm&type=5&language=en_US).

  
| Toggle | Default | Controls |
| --- | --- | --- |
| **Enable Boost and Bury for Search** | Off | Boost and bury |
| **Enable Product Type for Boost and Bury** | On | Product Type as a rule attribute |
| **Enable Active Data for Boost and Bury** | Off | Active Data attributes in rule conditions |
| **Enable Availability for Boost and Bury** | On | Available to Sell (ATS), Availability, SKU Coverage, Orderable, and Time to Out of Stock attributes in rule conditions |
| **Enable Boost and Bury Rule Scheduling** | Off | Start and end times for rules |

## Product Types

Target rules by product type, such as to boost bundles or bury variation base products. After you add Product Type as a rule attribute, you can select one of these values in a rule condition.

- Product
- Product Bundle
- Product Set
- Variation Base Product

## Active Data Attributes

Use Active Data attributes in a rule condition to merchandise products based on shopper behavior, such as sales velocity, orders, and revenue. For example, boost bestsellers by revenue or bury slow movers. B2C Commerce also supports Custom Active Data attributes of any data type.

A rule reads Active Data values through the Active Data search index. When you rebuild the index and it goes live, the rule cache refreshes. If a product attribute and an Active Data attribute have the same name, the product attribute takes precedence. To set up Active Data attributes for use in rules, see [Prepare Attributes for Boost and Bury Rules](https://help.salesforce.com/s/articleView?id=cc.b2c_enable_boost_and_bury.htm&release=264.0.0&type=5 "Boost and bury rules in Visual Merchandising use attributes that you prepare on your B2C Commerce site.").

## Availability Attributes

Use availability attributes in a rule condition to merchandise products based on inventory and availability data, such as available to sell (ATS) and whether a product can be ordered. For example, you can create a rule that buries products that are out of stock or boosts products with plenty of available stock. To set up availability attributes for use in rules, see [Prepare Attributes for Boost and Bury Rules](https://help.salesforce.com/s/articleView?id=cc.b2c_enable_boost_and_bury.htm&release=264.0.0&type=5 "Boost and bury rules in Visual Merchandising use attributes that you prepare on your B2C Commerce site.").

This table lists the availability attributes, their values, and the operators that each attribute supports. Use the attribute ID when you import rules.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:18.181818181818183%">
          <col style="width:18.181818181818183%">
          <col style="width:36.36363636363637%">
          <col style="width:27.27272727272727%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d200402e425">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d200402e428">Attribute ID</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d200402e431">Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d200402e434">Supported Operators</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d200402e425 "><strong class="uicontrol">ATS</strong></td>

            <td data-label="Attribute ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d200402e428 "><code>ats</code></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d200402e431 ">The number of units available to sell.</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d200402e434 ">Equals, Does not equal, Greater than, Less than, Is defined, and Is
              not defined</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d200402e425 "><strong class="uicontrol">Availability</strong></td>

            <td data-label="Attribute ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d200402e428 "><code>availability</code></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d200402e431 ">The product's normalized availability, from 0.0 through 1.0. See <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_using_availability_ranking.htm&amp;release=264.0.0&amp;type=5" title="Order search results based on the availability of items. Availability is set through the inventory feature in B2C Commerce.">Availability Ranking</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d200402e425 "><strong class="uicontrol">SKU Coverage</strong></td>

            <td data-label="Attribute ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d200402e428 "><code>skuCoverage</code></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d200402e431 ">The share of a product's variations that are available, from 0.0 through 1.0.
              A standard product is 1.0 if it's in stock and 0.0 if it isn't.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d200402e425 "><strong class="uicontrol">Orderable</strong></td>

            <td data-label="Attribute ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d200402e428 "><code>isOrderable</code></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d200402e431 "><code>true</code> if shoppers can order the product, otherwise
              <code>false</code>.
            </td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d200402e434 ">Equals, Does not equal, Is defined, and Is not defined</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d200402e425 "><strong class="uicontrol">Time to Out of Stock</strong></td>

            <td data-label="Attribute ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d200402e428 "><code>timeToOutOfStock</code></td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d200402e431 ">The estimated number of hours until the product sells out. See the details
              after this table.</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d200402e434 ">Equals, Does not equal, Greater than, Less than, Is defined, and Is not
              defined</td>

          </tr>
        </tbody>
      </table>

Time to Out of Stock is a product's ATS divided by its sales velocity for the most recent day. Some products get a fixed value instead:

- 1.0: the product has perpetual inventory, or its sales velocity is 0.
- 0.0: the product has no sales velocity data, or its minimum order quantity is greater than its ATS.

For example, a rule that buries products with a Time to Out of Stock less than 24 also buries products with perpetual inventory and products without sales velocity data. Time to Out of Stock uses the site's active data. If the site has no active data, a rule that targets Time to Out of Stock doesn't match any products.

## Variation Products and Availability Attributes

For a base product, availability reflects its variation products. A base product counts as orderable if at least one of its variation products is orderable. For the other availability attributes, the base product value is calculated from its variation products:

- ATS: the sum of the variation products
- Availability, SKU Coverage, and Time to Out of Stock: the average of the variation products

For ATS, Availability, and Orderable, if the base product has its own inventory record, the system uses that record instead of calculating the value from the variation products. SKU Coverage and Time to Out of Stock are always calculated from the variation products.

## Example: Bury Out-of-Stock Products

There's no preset out-of-stock condition. To push out-of-stock products down in search and category results, choose the condition that matches what you mean by out of stock:

- Products that shoppers can't order: **Orderable** equals `false`. A base product matches only if none of its variation products can be ordered.
- Products with no units available to sell: **ATS** less than `1`. A base product matches only if the ATS of all its variation products adds up to less than 1.

To set up the rule:

1. Turn on **Enable Boost and Bury for Search** and **Enable Availability for Boost and Bury**.
2. In Visual Merchandising **Preferences**, add the **Orderable** or **ATS** attribute, and then rebuild the Availability index. See [Prepare Attributes for Boost and Bury Rules](https://help.salesforce.com/s/articleView?id=cc.b2c_enable_boost_and_bury.htm&release=264.0.0&type=5 "Boost and bury rules in Visual Merchandising use attributes that you prepare on your B2C Commerce site.").
3. Create a rule with the condition, and select **Bury**. See [Create a Boost or Bury Rule](https://help.salesforce.com/s/articleView?id=cc.b2c_create_boost_and_bury_rules.htm&release=264.0.0&type=5 "Create a rule that boosts or buries products in your B2C Commerce storefront based on a search term, a category, or site-wide context."). To create the rule by import, use a negative value. See [Import Boost and Bury Rules](https://help.salesforce.com/s/articleView?id=cc.b2c_import_boost_and_bury_rules.htm&release=264.0.0&type=5 "Use search import and export to create, update, or replace boost and bury rules in bulk on your B2C Commerce storefront.").

## Boost and Bury Rule Scheduling

By default, an active rule applies right away and stays in effect until you change it. To plan merchandising ahead of time, set a schedule with a start or end date and time, or both. The rule applies in that time period, so no manual intervention is necessary. Scheduling is useful for seasonal promotions, product launches, and limited-time campaigns.

Enter the start and end times in your site time zone.

- If you set only a start time, the rule starts at that time and doesn't end.
- If you set only an end time, the rule applies right away and ends at that time.
- If you set neither, the rule is always in effect.

The status of each rule appears on the rule card in Business Manager and is dependent on the current time and the rule's schedule.

 
| Status | Description |
| --- | --- |
| Scheduled | The start time hasn't passed. The rule has no effect on search results. |
| Active | The current time is within the schedule, or the rule has no schedule. The rule influences search results. |
| Expired | The end time has passed. The rule has no effect on search results. |

A rule that you set to inactive doesn't apply, regardless of its schedule.

To use scheduling, turn on **Enable Boost and Bury Rule Scheduling**. Otherwise, the Schedule section doesn’t appear in the rule, and all rules are treated as active.

- **[Prepare Attributes for Boost and Bury Rules](https://help.salesforce.com/s/articleView?id=cc.b2c_enable_boost_and_bury.htm&release=264.0.0&type=5)**  
    Boost and bury rules in Visual Merchandising use attributes that you prepare on your B2C Commerce site.
- **[Create a Boost or Bury Rule](https://help.salesforce.com/s/articleView?id=cc.b2c_create_boost_and_bury_rules.htm&release=264.0.0&type=5)**  
    Create a rule that boosts or buries products in your B2C Commerce storefront based on a search term, a category, or site-wide context.
- **[Import Boost and Bury Rules](https://help.salesforce.com/s/articleView?id=cc.b2c_import_boost_and_bury_rules.htm&release=264.0.0&type=5)**  
    Use search import and export to create, update, or replace boost and bury rules in bulk on your B2C Commerce storefront.

#### See Also

- [Visual Merchandising for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_visual_merchandising.htm&language=en_US)