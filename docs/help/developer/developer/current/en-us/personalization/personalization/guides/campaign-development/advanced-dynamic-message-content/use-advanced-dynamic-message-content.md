---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 945fe1812c40e411ad08c2d53c3714851b2784f39468998abca97f46f479380b
title: Use Advanced Dynamic Message Content
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/campaign-development/advanced-dynamic-message-content/use-advanced-dynamic-message-content.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/use-advanced-dynamic-message-content.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ac8eafd29273508e00e1deee32b0d8e9be03bb4355667e12c57c6756ee2d97b
products:
  - Salesforce Personalization
---
# Use Advanced Dynamic Message Content

You can use ADMC in the message content of your Mobile Data Campaigns and while creating Open-Time Email Campaigns and item templates. With ADMC, you can:

- Access the current product, article, blog, or category a visitor is currently viewing
- Access products in a visitor's cart
- Access multiple items by ID
- Specify the minimum and maximum number of items to be returned in campaigns
- Access items that visitors have viewed, sorted by recency, and not restricted to their current visit
- Match the least viewed or purchased items globally
- Sort matching items by name, price, or other fields to present the most relevant items to the campaign audience
- Match items based on a statistic from a lookback period other than the default one week
- Match only items that meet certain conditions, such as those with image URLs or containing specific keywords like "clearance"

## Currently Viewed Item or Category

To access the item (Product, Article, or Blog) the visitor is currently viewing, use the `$page.item` variable. To access the category the visitor is currently viewing (or the category of the Item currently being viewed), use the `$page.category` variable. The `$page.category` variable can either be used directly within the message content or passed to a global or user query using `$itemOptions.withCategory($page.category.id)`. You can also use `$page.brand` and `$page.gender` to include the brand and gender. If there’s more than one applicable category, brand, or gender, Personalization shows the first one found on the page (based on how the page is coded).

For more information, see [Item Options](#item-options).

## Products Currently in Cart

To show data about the current items contained in the visitor's shopping cart, use `$tools.user.order.current()`.

Or to show only the list of unique products in the visitor's cart, use `$tools.user.order.currentItems()`.

## Specific Items

A single, specific item can be promoted using the **Static** subtab of the **Promoted Content** tab, but to promote more than one specific Item, use the `$tools.global.products.findById` function as shown in the following example.

```html
$tools.global.products.findById("501")
```

You can replace `products` with `categories`, `brands`, or other groupings configured in your Personalization Catalog, to show items in those groupings. For example, to show brands, use `$tools.global.brands.findById`. To show multiple items, use `$tools.global.products.findByIds`, which works similarly and accepts a list of up to 10 IDs. This function returns all items found in order by ID. Items that aren’t found are skipped.

```html
$tools.global.products.findByIds( ["501", "993"])
```

## User’s Recently Viewed Items

For options that can be passed to the “viewed” function to specify minimum and maximum results, sorting, filtering, and other options, see [Item Options](#item-options).

To show items the visitor has recently viewed, with last viewed item first, the `$tools.user.products.viewed` function can be used. You can access additional item types by replacing `products` with `categories`, `brands`, or other groupings configured in your Personalization Catalog. The lookback time period can’t be adjusted and is always this visit.

## User’s Most Viewed or Purchased Items

For options that can be passed to the `viewCount`, `viewTime`, and `purchaseCount` functions to specify minimum and maximum results, sorting, filtering, lookback time period, and other options, see [Item Options](#item-options).

To show items that the visitor has viewed the most times, use the `$tools.user.products.viewCount` function.

To show items that the visitor has spent the most time viewing, use the `$tools.user.products.viewTime` function. Additional item types can be shown by replacing “products” with “categories”, “brands”, or other groupings configured in your Personalization Catalog. For example, `$tools.user.brands.viewTime`.

To show items that the visitor has purchased the most times, use the `$tools.user.products.purchaseCount` function.

## Most Viewed or Purchased Items Globally

To access Items that have been viewed the most times globally, use the `$tools.global.products.viewCount` function.

To access Items that visitors have spent the most time viewing globally, use the `$tools.global.products.viewTime` function. Additional item types can be shown by replacing “products” with “categories”, “brands”, or other groupings configured in your Personalization Catalog. For example, `$tools.global.brands.viewTime`.

To access Items purchased the most times globally, use the `$tools.global.products.purchaseCount` function.

## Most Recently Published Items Globally

For options that can be passed to the `publishedDate` function to specify minimum and maximum results, sorting, filtering, lookback time period, and other options, see [Item Options](#item-options).

To find items were recently published, sorted by published date, use the `$tools.global.products.publishedDate` function.

## Item Options

The `$tools.(user|global).products.(viewed|viewCount|viewTime|purchaseCount)` query functions can all be passed a set of item options to refine the results. Item options can specify minimum and maximum results, lookback time period, filtering, sorting, and so on.

Item options are created by calling multiple functions on the `$itemOptions` object. For example, to create a set of item options that shows the top three items people spent the most time viewing today, sorted by product name, you could use:

```html
$tools.global.viewTime($itemOptions.minItems(3).maxItems(3).time($time.today()).displaySort($productSort.name()))
```

### Min/Max Results

By default, a message containing advanced dynamic queries renders only if there is at least 1 result, and a maximum of 5 results are returned. You can increase the minimum using `$itemOptions.minItems(n)` and the maximum using `$itemOptions.maxItems(n)`. You can’t increase the maximum beyond 10.

For example, to render the message only if there are at least 3 results and to limit the number of results shown to 3, use:

```html
$itemOptions.minItems(3).maxItems(3)
```

### Lookback Time Period

By default, queries consider item data from the past week. To use a different lookback period, use the `$itemOptions.time` function. For example, to consider today only, use:

```html
$itemOptions.time($time.today())
```

The following functions are provided by the `$time` singleton object:

- `today` - today
- `thisWeek` - current calendar week (with Monday as first day of week)
- `thisMonth` - current calendar month
- `since(date)` - since the specified date; date format is `mm/dd/yyyy` (for example, `07/07/2017`)
- `lastNDays(n)` - last n days, including today; `lastNDays(1)` would mean today and yesterday
- `allTime` - don’t define a specific date range

### Filtering by Category, Brand or Gender

To filter results to contain products with a particular category, use `$itemOptions.withCategory(categoryId)`. For example, to filter by the category the visitor is viewing, use:

```html
$itemOptions.withCategory($page.category.id)
```

To filter by the visitor's most purchased category, use:

```html
$itemOptions.withCategory($tools.user.categories.purchaseCount()[0])
```

To filter results to contain only products with a specific brand, use `$itemOptions.withBrand(brandId)`. For example, to filter by visitor's most purchased brand, use:

```html
$itemOptions.withCategory($tools.user.brands.purchaseCount()[0])
```

To filter by gender:

```html
$itemOptions.withGender($page.gender)
```

### Filtering Based on Item Fields

Results can be filtered based on Item field values using any of the following conditions:

- Field has a value
- Field doesn’t have a value
- Field’s value contains a substring
- Field’s value doesn’t contain a substring

To only include Items that have image URLs, use:

```html
$itemOptions.whereImageUrl().exists()
```

To only include Items that have “clearance” in their descriptions, use:

```html
$itemOptions.whereDescription().contains(“clearance”)
```

The following functions are available, each corresponding to a different field:

- `whereName`
- `whereCreated`
- `wherePublished`
- `whereDescription`
- `whereUrl`
- `whereImageUrl`
- `wherePriceDescription` (Products only)

The preceding functions correspond to the four types of conditions:

- `exists`
- `doesNotExist`
- `contains(substring)`
- `doesNotContain(substring)`

**note:** The functions `contains` and `doesNotContain` are case-insensitive.

### Query Result Order

By default, query results are returned in descending order with the most popular or most recently viewed Items listed first. To reverse the order, and return the least popular or least recently viewed Items first, use:

```html
$itemOptions.descending()
```

### Display Sorting

To sort the results for display, use the `$itemOptions.displaySort` function. Use `$productSort` for products, `$articleSort` for articles, and `$blogSort` for blogs. For example, to sort the results by product name, use:

```html
$itemOptions.displaySort($productSort.name())
```

The following functions are available on `$productSort`, corresponding to different product fields:

- `name`
- `price`

The following functions are available on `$articleSort` and `$blogSort`, corresponding to different article or blog fields:

- `name`
- `publishedDate`

By default, display sorting is done in ascending order. To use descending order instead, you can use the `descending` function:

```html
$itemOptions.displaySort($productSort.name().descending())
```

### Include Items Being Viewed or Products in Cart

By default, items the visitor is viewing are excluded from query results. To include them, use:

```html
$itemOptions.includeItemsBeingViewed()
```

By default, Products that are currently in the visitor's cart are excluded from query results. To include them, use:

```html
$itemOptions.includeItemsInCart()
```

### Exclude Items Previously Viewed or Purchased

By default, items the visitor has viewed can be included in query results. To exclude any item the visitor has viewed, use:

```html
$itemOptions.excludeViewedItems()
```

By default, Products that the visitor has purchased can be included in query results. To exclude any product the visitor has purchased, use:

```html
$itemOptions.excludePurchasedItems()
```

### Formatting Numbers

Typically, prices are the only numbers you need formatted. There are two options for how to format them.

#### Option 1

The simpler option formats the price with the default dataset currency symbol using the default dataset locale:

```html
$tools.formatPrice(${item.price})
```

If the default dataset currency is US dollars and the default dataset locale is US, the formatted currency would look like: `$1,234.50`

And for Euros with a French locale: `1 234,50 €`

#### Option 2

The other option is to format the number only using a fixed number of digits after the decimal point. Then, the currency symbol or word can be added as part of the message. For example:

```html
$tools.formatNumber(${item.price}, 0) ￥
```

Which would display as: `1,234 ￥`

## See Also

- [Advanced Dynamic Message Content Cheatsheet](https://developer.salesforce.com/docs/marketing/personalization/guide/advanced-dynamic-message-content-cheatsheet.md)
- _Salesforce Help_: [Dynamic Message Content](https://help.salesforce.com/s/articleView?id=sf.mc_pers_mobile_campaign_dynamic_message_content.htm)
- _Salesforce Help_: [Open Time Email Campaigns](https://help.salesforce.com/s/articleView?id=sf.mc_pers_email_campaign.htm)
