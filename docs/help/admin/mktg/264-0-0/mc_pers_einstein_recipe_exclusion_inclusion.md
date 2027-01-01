---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b97aaf60252d66253f30caa017b2740d868d3bab354daba30e09377425f003e
title: Exclusions and Inclusions in Einstein Recipes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_einstein_recipe_exclusion_inclusion.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_einstein_recipe_exclusion_inclusion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7ddd4f0f2894db06ad01a8075a6cdae817724f2d30eaf5265c834afba381afa
description: Use exclusions and inclusions to add filtering criteria to your Einstein Recipes to control which items to recommend to your customers. For example, you can add an exclusion to show only items from the same category as the item a customer is viewing. A customer who views a specific hat brand only sees recommendations for other hats, and not items from the same brand.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Exclusions and Inclusions in Einstein Recipes

Use exclusions and inclusions to add filtering criteria to your Einstein Recipes to control which items to recommend to your customers. For example, you can add an exclusion to show only items from the same category as the item a customer is viewing. A customer who views a specific hat brand only sees recommendations for other hats, and not items from the same brand.

When configuring exclusions or inclusions for Einstein recipes, keep the following in mind:

- Creating an exclusion for any items (articles, blogs, products, and so on) includes all other items that are not explicitly excluded.
- Creating an inclusion for any items (articles, blogs, products, and so on) excludes all other items that are not explicitly included.
- All applied exclusions and inclusions are evaluated using logical AND operations.
- If a customer comments on an article or blog post, Personalization can save the article’s ID as a custom attribute called Most recently commented. If you exclude all articles or blogs with that custom attribute, Personalization doesn’t recommend the article or blog the customer most recently commented on.
- Numerical attributes (**Integer** and **Decimal**) are not available selections when using the **From user attribute** option.
- You define catalog objects as compatible or incompatible with one another through each item’s Relationship page in your catalog. This relationship association is unidirectional, so make sure to configure each related item.
- Exclusion or Inclusion based on compatibility filters tags or categories using their compatibility with anchor items. For example, if you mark Brand A as incompatible with Brand B, and Brand A is an anchor item, Personalization doesn’t recommend anything from Brand B. Conversely, if you mark Brand A as compatible with Brand B, and Brand A is the anchor item, Personalization recommends only items from Brand B.

This table includes the built-in exclusions and inclusions in Personalization. You can also create a custom object in your catalog to use as an exclusion or inclusion in Einstein Recipes. For more information, see [Create a Custom Catalog Object](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_object_custom.htm&release=264.0.0&type=5 "Personalization collects behavioral data in the context of the catalog that you create and uses catalog objects to assess and analyze customer engagement and affinities. You can add more detail to your catalog by using custom objects. The more detailed you make your catalog, the more granular your insights are regarding customer engagement and affinity.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.474358974358974%">
          <col style="width:30.448717948717945%">
          <col style="width:27.403846153846157%">
          <col style="width:20.673076923076923%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d40042e95">Exclusion or Inclusion</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d40042e98">Description</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d40042e101">Items Excluded or Included</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d40042e104">Available When Recommending</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Exclusion or Inclusion" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e95 ">
              <p style="margin-bottom:0;">Article</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e98 ">
              <p style="margin-bottom:0;">Filters articles to recommend or not recommend.</p>
            </td>

            <td data-label="Items Excluded or Included" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e101 ">
              <ul>
                <li><strong class="uicontrol">Being viewed</strong>: Item the customer is
                  viewing.</li>

                <li><strong class="uicontrol">In cart</strong>: Items in the customer’s cart.</li>

                <li><strong class="uicontrol">Last purchased</strong>: The most recent item the
                  customer purchased.</li>

                <li><strong class="uicontrol">From explicit selection</strong>: An item’s name or
                  ID.</li>

                <li><strong class="uicontrol">From user attribute</strong>: Value of the selected
                  attribute.</li>

              </ul>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e104 ">
              <p style="margin-bottom:0;">Articles</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Exclusion or Inclusion" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e95 ">
              <p style="margin-bottom:0;">Author</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e98 ">
              <p style="margin-bottom:0;">Filters by an author.</p>
            </td>

            <td data-label="Items Excluded or Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d40042e101 ">
              <ul>
                <li><strong class="uicontrol">Being viewed</strong>: Items the customer is
                  viewing.</li>

                <li><strong class="uicontrol">From explicit selection</strong>: An item’s name or
                  ID.</li>

              </ul>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e104 ">
              <p style="margin-bottom:0;">Articles, blog posts, authors</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Exclusion or Inclusion" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e95 ">
              <p style="margin-bottom:0;">Blog post</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e98 ">
              <p style="margin-bottom:0;">Filters blog posts to recommend or not recommend.</p>
            </td>

            <td data-label="Items Excluded or Included" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e101 ">
              <ul>
                <li><strong class="uicontrol">Being viewed</strong>: Item the customer is
                  viewing.</li>

                <li><strong class="uicontrol">In cart</strong>: Items in the customer’s cart.</li>

                <li><strong class="uicontrol">Last purchased</strong>: The most recent item the
                  customer purchased.</li>

                <li><strong class="uicontrol">From explicit selection</strong>: An item’s name or
                  ID</li>

                <li><strong class="uicontrol">From user attribute</strong>: Value of the selected
                  attribute.</li>

              </ul>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e104 ">
              <p style="margin-bottom:0;">Blog posts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Exclusion or Inclusion" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e95 ">
              <p style="margin-bottom:0;">Category</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e98 ">
              <p style="margin-bottom:0;">Filters items in the same category as the current item.</p>
            </td>

            <td data-label="Items Excluded or Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d40042e101 ">
              <ul>
                <li><strong class="uicontrol">Being viewed</strong>: Items the customer is
                  viewing.</li>

                <li><strong class="uicontrol">In cart</strong>: Items in the customer’s cart.</li>

                <li><strong class="uicontrol">Last purchased</strong>: The most recent item the
                  customer purchased.</li>

                <li><strong class="uicontrol">From explicit selection</strong>: An item’s name or
                  ID.</li>

                <li><strong class="uicontrol">From user attribute</strong>: Value of the selected
                  attribute.</li>

              </ul>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e104 ">
              <p style="margin-bottom:0;">Products, articles, blog posts, categories</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Exclusion or Inclusion" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e95 ">
              <p style="margin-bottom:0;">Class</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e98 ">
              <p style="margin-bottom:0;">Filters by an item’s classes.</p>
            </td>

            <td data-label="Items Excluded or Included" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e101 ">
              <ul>
                <li><strong class="uicontrol">Being viewed</strong>: Item the customer is
                  viewing.</li>

                <li><strong class="uicontrol">In cart</strong>: Items in the customer’s cart.</li>

                <li><strong class="uicontrol">Last purchased</strong>: The most recent item the
                  customer purchased.</li>

                <li><strong class="uicontrol">From explicit selection</strong>: An item’s name or
                  ID.</li>

              </ul>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e104 ">
              <p style="margin-bottom:0;">Products, item classes</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Exclusion or Inclusion" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e95 ">
              <p style="margin-bottom:0;">Compatibility</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e98 ">
              <p style="margin-bottom:0;">Filters tags or categories that are compatible or incompatible with the
                current anchor items.</p>
            </td>

            <td data-label="Items Excluded or Included" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e101 ">
              <p style="margin-bottom:0;">Exclude or include items explicitly marked incompatible or compatible with a
                specified anchor item. For example, marking competing brands as
                <strong class="uicontrol">incompatible</strong>, or complimentary products as
                <strong class="uicontrol">compatible</strong>.
              </p>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e104 ">
              <p style="margin-bottom:0;">Products, articles, blog posts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Exclusion or Inclusion" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e95 ">
              <p style="margin-bottom:0;">Content class</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e98 ">
              <p style="margin-bottom:0;">Filters by a content class.</p>
            </td>

            <td data-label="Items Excluded or Included" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e101 ">
              <ul>
                <li><strong class="uicontrol">Being viewed</strong>: Item the customer is
                  viewing.</li>

                <li><strong class="uicontrol">From explicit selection</strong>: An item’s name or
                  ID</li>

              </ul>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e104 ">
              <p style="margin-bottom:0;">Articles, blog posts, content classes</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Exclusion or Inclusion" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e95 ">
              <p style="margin-bottom:0;">Department</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e98 ">
              <p>Filters items in the same department as the current item.</p>
              <p style="margin-bottom:0;">For example, instead of excluding or including within a category (like
                Men’s|Shoes), this option excludes or includes anything in the item’s
                department (like the entire Men’s department).</p>
            </td>

            <td data-label="Items Excluded or Included" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e101 ">
              <ul>
                <li><strong class="uicontrol">Being viewed</strong>: Items the customer is
                  viewing.</li>

                <li><strong class="uicontrol">In cart</strong>: Items in the customer’s cart.</li>

                <li><strong class="uicontrol">Last purchased</strong>: The most recent item the
                  customer purchased.</li>

                <li><strong class="uicontrol">From explicit selection</strong>: An item’s name or
                  ID.</li>

                <li><strong class="uicontrol">From user attribute</strong>: Value of the selected
                  attribute.</li>

              </ul>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e104 ">
              <p style="margin-bottom:0;">Products, articles, blog posts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Exclusion or Inclusion" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e95 ">
              <p style="margin-bottom:0;">Favorited</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e98 ">
              <p style="margin-bottom:0;">Filters items a customer has marked as favorites.</p>
            </td>

            <td data-label="Items Excluded or Included" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e101 ">
              <p style="margin-bottom:0;">Selected items the customer marked as favorites. You can configure
                Personalization to apply filtering based on a specified number of times
                and within a specified number of days an item is marked as a
                favorite.</p>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e104 ">
              <p style="margin-bottom:0;">All</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Exclusion or Inclusion" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e95 ">
              <p style="margin-bottom:0;">Gender</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e98 ">
              <p style="margin-bottom:0;">Filters by an item’s associated gender.</p>
            </td>

            <td data-label="Items Excluded or Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d40042e101 ">
              <ul>
                <li><strong class="uicontrol">Being viewed</strong>: Item the customer is
                  viewing.</li>

                <li><strong class="uicontrol">In cart</strong>: Items in the customer’s cart.</li>

                <li><strong class="uicontrol">Last purchased</strong>: The most recent item the
                  customer purchased.</li>

                <li><strong class="uicontrol">From explicit selection</strong>: An item’s name or
                  ID.</li>

                <li><strong class="uicontrol">From user attribute</strong>: Value of the selected
                  attribute</li>

              </ul>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e104 ">
              <p style="margin-bottom:0;">Products, genders</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Exclusion or Inclusion" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e95 ">
              <p style="margin-bottom:0;">Inventory count</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e98 ">
              <p style="margin-bottom:0;">Filters items with an inventory count above, below, or between specified
                values.</p>
            </td>

            <td data-label="Items Excluded or Included" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e101 ">
              <ul>
                <li><strong class="uicontrol">At least</strong>: Items with an inventory count
                  greater than the specified number.</li>

                <li><strong class="uicontrol">At most</strong>: Items with an inventory count less
                  than the specified number.</li>

                <li><strong class="uicontrol">In between</strong>: Items with an inventory count
                  within the specified range.</li>

              </ul>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e104 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Exclusion or Inclusion" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e95 ">
              <p style="margin-bottom:0;">Keyword</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e98 ">
              <p style="margin-bottom:0;">Filters by an item’s keywords.</p>
            </td>

            <td data-label="Items Excluded or Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d40042e101 ">
              <ul>
                <li><strong class="uicontrol">Being viewed</strong>: Item the customer is
                  viewing.</li>

                <li><strong class="uicontrol">In cart</strong>: Items in the customer’s cart.</li>

                <li><strong class="uicontrol">Last purchased</strong>: The most recent item the
                  customer purchased.</li>

                <li><strong class="uicontrol">From explicit selection</strong>: An item’s name or
                  ID.</li>

              </ul>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e104 ">
              <p style="margin-bottom:0;">Products, articles, blog spots, keywords</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Exclusion or Inclusion" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e95 ">
              <p style="margin-bottom:0;">Location</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e98 ">
              <p>Filters items by their distance to the
                customer or to the item the customer is viewing.</p>
              <p style="margin-bottom:0;">Location filtering
                uses latitude and longitude when determining distances to customers or
                items. </p>
            </td>

            <td data-label="Items Excluded or Included" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e101 ">
              <ul>
                <li><strong class="uicontrol">Item</strong>: Items within the specified distance of
                  the viewed item.</li>

                <li><strong class="uicontrol">User</strong>: Items within the specified distance of
                  the customer.</li>

              </ul>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e104 ">
              <p style="margin-bottom:0;">All</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Exclusion or Inclusion" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e95 ">
              <p style="margin-bottom:0;">Price</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e98 ">
              <p style="margin-bottom:0;">Filters items according to various pricing aspects.</p>
            </td>

            <td data-label="Items Excluded or Included" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e101 ">
              <ul>
                <li><strong class="uicontrol">Numeric</strong>: Items greater than or less than a
                  specified price, or between a specified price range.</li>

                <li><strong class="uicontrol">Percentage</strong>: Items less than or greater than a
                  percentage of a viewed item’s price.</li>

                <li><strong class="uicontrol">Cart value</strong>: Items with a price that, when
                  added to a partially filled cart, satisfy a specified cart price
                  target.</li>

              </ul>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e104 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Exclusion or Inclusion" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e95 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e98 ">
              <p style="margin-bottom:0;">Filters items to recommend or not recommend, based on specific settings
                or recent customer activity.</p>
            </td>

            <td data-label="Items Excluded or Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d40042e101 ">
              <ul>
                <li><strong class="uicontrol">In cart</strong>: Items in the customer’s cart.</li>

                <li><strong class="uicontrol">Last purchased</strong>: The most recent item the
                  customer purchased.</li>

                <li><strong class="uicontrol">From explicit selection</strong>: An item’s name or
                  ID.</li>

                <li><strong class="uicontrol">From user attribute</strong>: Value of the selected
                  attribute.</li>

              </ul>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e104 ">
              <p style="margin-bottom:0;">Products</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Exclusion or Inclusion" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e95 ">
              <p style="margin-bottom:0;">Product list</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e98 ">
              <p style="margin-bottom:0;">Filters items based on a static list you create.</p>
            </td>

            <td data-label="Items Excluded or Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d40042e101 ">
              <ul>
                <li><strong class="uicontrol">Being viewed</strong>: Item the customer is
                  viewing.</li>

                <li><strong class="uicontrol">In cart</strong>: Items the customer has in their
                  cart.</li>

                <li><strong class="uicontrol">Last purchased</strong>: The most recent item the
                  customer purchased.</li>

                <li><strong class="uicontrol">From explicit selection</strong>: An item’s name or
                  ID.</li>

                <li><strong class="uicontrol">From user attribute</strong>: Value of the selected
                  attribute.</li>

              </ul>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e104 ">
              <p style="margin-bottom:0;">Products</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Exclusion or Inclusion" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e95 ">
              <p style="margin-bottom:0;">Purchased</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e98 ">
              <p style="margin-bottom:0;">Filters based on items the customer has previously purchased.</p>
            </td>

            <td data-label="Items Excluded or Included" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e101 ">
              <p style="margin-bottom:0;">Selected items the customer purchased. You can configure Personalization
                to apply filtering based on a specified number of times and within a
                specified number of days items were purchased.</p>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e104 ">
              <p style="margin-bottom:0;">Products</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Exclusion or Inclusion" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e95 ">
              <p style="margin-bottom:0;">Rating</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e98 ">
              <p style="margin-bottom:0;">Filters based on items with an average rating that is above, below, or
                between specified values.</p>
            </td>

            <td data-label="Items Excluded or Included" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e101 ">
              <ul>
                <li><strong class="uicontrol">Greater than</strong>: Items with a rating greater than
                  the specified value.</li>

                <li><strong class="uicontrol">Less than</strong>: Items with a rating less than the
                  specified value.</li>

                <li><strong class="uicontrol">Between</strong>: Items with a rating within the
                  specified range.</li>

              </ul>
              <p style="margin-bottom:0;">You can also include items that have no rating or a rating of zero.</p>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e104 ">
              <p style="margin-bottom:0;">All</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Exclusion or Inclusion" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e95 ">
              <p style="margin-bottom:0;">Recommended</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e98 ">
              <p style="margin-bottom:0;">Filters items a customer has previously received as recommendations.</p>
            </td>

            <td data-label="Items Excluded or Included" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e101 ">
              <p style="margin-bottom:0;">Selected items the customer received as recommendations. You can
                configure Personalization to apply filtering based on a specified number
                of times and within a specified number of days recommendations were
                received.</p>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e104 ">
              <p style="margin-bottom:0;">Products, articles, blog posts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Exclusion or Inclusion" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e95 ">
              <p style="margin-bottom:0;">Viewed</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40042e98 ">
              <p style="margin-bottom:0;">Filters items a customer has previously viewed.</p>
            </td>

            <td data-label="Items Excluded or Included" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e101 ">
              <p style="margin-bottom:0;">Selected items the customer viewed. You can configure Personalization to
                apply filtering based on a specified number of times and within a
                specified number of days items were viewed.</p>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d40042e104 ">
              <p style="margin-bottom:0;">All</p>
            </td>

          </tr>
        </tbody>
      </table>