---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3753d2d1f77098ce0a99d8706b6fb0ebf8e14e9db34f11c1446ad0f1cd0cf872
title: Recommendation Filter Operators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_recommender_filters_operators.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filters_operators.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ebe88583f32975bb477e30fa21e65a9e19e7339554d8cb785fe8940218f5522
description: Select the appropriate operator to compare catalog fields against static values, customer profile attributes, or session context to refine recommendation logic.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Recommendation Filter Operators

Select the appropriate operator to compare catalog fields against static values, customer profile attributes, or session context to refine recommendation logic.

## Static Filter Operators

A static operator compares a catalog field against a fixed value that you enter manually. The evaluation uses your Salesforce org’s time zone setting.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17289e48">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17289e51">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17289e54">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17289e57">Usage Tips</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e48 ">Has Value</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e51 ">Matches fields that contain any data.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e54 ">Text, Number, Date</td>

            <td data-label="Usage Tips" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e57 ">Use to require that a recommended item has critical data, like a description or image URL.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e48 ">Has No Value</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e51 ">Identifies fields that are null or missing.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e54 ">Text, Number, Date</td>

            <td data-label="Usage Tips" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e57 ">Use to exclude items with incomplete catalog data from being shown to visitors.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e48 ">Is Equal To</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e51 ">Matches the catalog value exactly to the provided resource value.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e54 ">Text, Number</td>

            <td data-label="Usage Tips" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e57 ">Best for filtering by specific attributes, such as an In Stock status or a specific brand.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e48 ">Is Not Equal To</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e51 ">Excludes items that match the provided resource value.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e54 ">Text, Number</td>

            <td data-label="Usage Tips" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e57 ">Use to filter out product types, such as excluding clearance items from a full-price gallery.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e48 ">Is Less Than</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e51 ">Matches values that are lower than the specified number.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e54 ">Number</td>

            <td data-label="Usage Tips" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e57 ">Ideal for budget friendly sections where items must be under a specific price point.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e48 ">Is Less Than Or Equal To</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e51 ">Matches values that are lower than or equal to the specified number.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e54 ">Number</td>

            <td data-label="Usage Tips" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e57 ">Use to set inclusive upper limits for numeric attributes, such as maximum weight or price.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e48 ">Is Greater Than</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e51 ">Matches values that are higher than the specified number.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e54 ">Number</td>

            <td data-label="Usage Tips" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e57 ">Useful for identifying high-performance items with a rating above a certain score.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e48 ">Is Greater Than Or Equal To</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e51 ">Matches values that are higher than or equal to the specified number.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e54 ">Number</td>

            <td data-label="Usage Tips" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e57 ">Use for minimum requirements, such as items with a 4-star and up customer rating.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e48 ">Is Between</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e51 ">Matches values or dates within an inclusive range.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e54 ">Number, Date, DateTime</td>

            <td data-label="Usage Tips" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e57 ">Ideal for seasonal or holiday promotions.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e48 ">Is Today</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e51 ">Matches the catalog date to the current calendar date.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e54 ">Date, DateTime</td>

            <td data-label="Usage Tips" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e57 ">Use for Deal of the Day.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e48 ">Last Number of Days</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e51 ">Filters for items with a date within a set number of days in the past.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e54 ">Date, DateTime</td>

            <td data-label="Usage Tips" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e57 ">Use for recently added New Arrivals sections.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e48 ">Next Number of Days</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e51 ">Filters for items with a date within a set number of days in the future.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e54 ">Date, DateTime</td>

            <td data-label="Usage Tips" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e57 ">Use to promote upcoming Events or pre-orders.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e48 ">Is Before Current DateTime</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e51 ">Matches items with a catalog date that occurs before the present moment.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e54 ">Date, DateTime</td>

            <td data-label="Usage Tips" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e57 ">
              <ul>
                <li><strong class="uicontrol">Include Filter:</strong> Use with StartDate to show active
                  items.</li>

                <li><strong class="uicontrol">Exclude Filter:</strong> Use with EndDate to hide expired
                  items.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e48 ">Is After Current DateTime</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e51 ">Matches items with a catalog date that occurs after the present moment.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e54 ">Date, DateTime</td>

            <td data-label="Usage Tips" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e57 ">
              <ul>
                <li><strong class="uicontrol">Include Filter:</strong> Use with EndDate to show non-expired
                  items.</li>

                <li><strong class="uicontrol">Exclude Filter: </strong>Use with StartDate to hide future
                  launches.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Decision Context and Profile Data Graph Filter Operators

These operators compare catalog fields against dynamic values, such as customer profile attributes, calculated insights, or the item a visitor is viewing.

You can’t use date operators because you can’t compare catalog date fields against dynamic values.

   
| Operator | Description | Data Type | Requirement |
| --- | --- | --- | --- |
| Is Subset | Matches if every value in the catalog attribute is contained within the resource. | Text | Both left- and right-hand sides of the filter’s resource must have 1:N relationships. See [Filter Items with the Is Subset Operator](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filters_is_subset.htm&release=264.0.0&type=5 "Create strict eligibility rules before showing a recommendation or promotion."). |
| Match Any | Includes items if any catalog value is found within the resource. | Text | The right-hand resource must be mapped as a 1:N relationship. |
| Does Not Match | Excludes items if any catalog value is listed within the resource. | Text | The right-hand resource must be mapped as a 1:N relationship. |
| Is Equal To | Matches the catalog value exactly to the provided resource value. | Text, Number | Requires a value. Doesn’t evaluate nulls. |
| Is Not Equal To | Excludes items that match the provided resource value. | Text, Number |   |
| Is Less Than | Matches items with a numeric value lower than the resource. | Number |   |
| Is Less Than Or Equal To | Matches items with a numeric value lower than or equal to the resource. | Number |   |
| Is Greater Than | Matches items with a numeric value higher than the resource. | Number |   |
| Is Greater Than Or Equal To | Match items with a numeric value higher than or equal to the resource. | Number |   |

## Filter Use Cases

Review these common business scenarios to create personalized recommendation logic.

## Static Filter Use Cases

**Show Only In-Stock Items**

Prevent orders for unavailable products by showing only items that are in stock.

- **Condition tab:** Include
- **Item Data Graph Resource:** Availability
- **Filter type:** Static
- **Operator:** Is Equal To
- **Value:** In Stock

**Hide Expired Items**

Show shoppers only active promotions by removing products that have passed the expiration date.

- **Condition tab:** Exclude
- **Item Attribute:** Expiration Date
- **Filter type:** Static
- **Operator:** Is Before Current DateTime
- **Value:** \[leave blank for system time\]

## Dynamic Filter Use Cases

**Recommend Items by Color**

Create a visually consistent experience, such as a More in this Color gallery, by recommending products that are the same color as the item the visitor is viewing.

- **Condition tab:** Include
- **Item Data Graph Resource:** Color
- **Filter type:** Decision Context
- **Operator:** Match Any
- **Decision Context Resource:** Color

**Boost Cross-Category Discovery**

Encourage customers to explore new product lines by recommending items from categories that they haven’t interacted with.

- **Condition tab:** Include
- **Item Data Graph Resource:** Category
- **Filter type:** Profile Data Graph
- **Operator:** Does Not Match
- **Profile Data Graph Resource:** Profile > Recent\_Interaction\_Categories

**Exclude Previously Purchased Items**

Increase recommendation variety by excluding products that the customer has already bought.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)

Note Before configuring this filter, create a calculated insight in Data 360 that aggregates product IDs from past sales order data.

- **Condition tab:** Exclude
- **Item Data Graph Resource:** Product ID
- **Filter type:** Profile Data Graph
- **Operator:** Is Equal To
- **Profile Data Graph Resource:** Profile > Recent\_Purchases\_IDs

#### See Also

- [Add Recommendation Filters](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filters_configure.htm&release=264.0.0&type=5 "Use filters during guided setup or when you edit a recommender to control exactly which items appear in your recommendations.")