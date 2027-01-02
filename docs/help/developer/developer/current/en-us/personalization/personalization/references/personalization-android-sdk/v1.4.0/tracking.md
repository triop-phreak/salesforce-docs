---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 144ae58e7350b5c7f0c56ce4902d43e5d94362c600bafb8d8af9605248f6df7b
title: Tracking Guide
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.4.0/tracking.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/tracking.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7115fd412d65b74eeb5f977ecd8e8f7781cabd40343c98b55f1bab4950e88b4f
products:
  - Salesforce Personalization
---
# Tracking Guide

## Tracking Screens

You can set up screen tracking programmatically. If the screen is showing a particular item, category, or tag (brand, etc.), consider using one of the following view APIs:

- [`viewItem(Item)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewitem)
- [`viewCategory(Category)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewcategory)
- [`viewTag(Tag)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewtag)

For information on naming the screen and action, see [`trackAction(String)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#trackaction).

If you have screen refresh logic, such as "pull to refresh", it's recommended to consider the refreshed screen as a new screen view and call the view/track API there, too. Typically, you can use a single content-loading method for refresh and `onStart` or `onResume` (your preference), as shown in the following example.

```java
// Example using onStart, could consider onResume
@Override
protected void onStart() {
    super.onStart();
    refreshScreen();
}

private void onPullToRefresh() {
    refreshScreen();
}

private void refreshScreen() {
    // Evergage track screen view
    Screen screen = Evergage.getInstance().getScreenForActivity(this);
    if (screen != null) {
        // If screen is viewing a product:
        screen.viewItem(new Product("p123"));

        // If screen is viewing a category, like women's merchandise:
        screen.viewCategory(new Category("Womens"));

        // Or if screen is viewing a tag, like some specific brand:
        screen.viewTag(new Tag("SomeBrand", Tag.Type.Brand));

        // Or maybe screen isn't related to your catalog:
        screen.trackAction("User Profile");
    }

    // ... your content fetching/displaying, etc.
}
```

## Tracking Items

The Personalization Android SDK provides APIs for tracking how the user views and interacts with [`Articles`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item-reference/article.md), [`Blogs`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item-reference/blog.md), and [`Products`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item-reference/product.md), collectively called [`Items`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item-reference/item.md). Personalization understands the possible actions on these items (view, comment, purchase, etc.) and how they relate to each other (categories, brands, keywords, etc.). For a list of available item types, see [Item Reference](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item-reference.md).

The following is an example of how to track an item view using [`viewItem(Item)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewitem).

```java
// Example assumes this screen is dedicated to viewing this product
// If not, you can call viewItem(item) to start and viewItem(null) to end as appropriate
private void refreshScreen() {
    // Evergage track screen view
    Screen screen = Evergage.getInstance().getScreenForActivity(this);
    if (screen != null) {
        // If your catalog is populated from web/etc, product id is the only required field here.
        // You can choose to provide more info (name, description, price, etc) if you potentially
        // want the app to update/expand the catalog. See "Process Catalog/Item Data" section below.
        screen.viewItem(new Product("p123"));
    }
    // ... your content fetching/displaying, etc.
}
```

The following Item APIs are available. For more information, see [`Context`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md).

- [`viewItem(Item)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewitem)
- [`viewItemDetail(Item)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewitemdetail)
- [`viewCategory(Category)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewcategory)
- [`viewTag(Tag)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewtag)
- [`addToCart(LineItem)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#addtocart)
- [`purchase(Order)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#purchase)
- [`review(Item)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#review)
- [`review(Item, Review)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/%3Capi-reference/context.md#review(item-review)>)
- [`share(Item)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#share)
- [`comment(Item)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#comment)
- [`favorite(Item)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#favorite)

### Process Catalog/Item Data

To process catalog and item data from mobile, you must first enable **Process Item Data** from **Native Mobile Apps** in the Personalization UI. This option controls how Personalization processes mobile data about items. By default, Personalization ignores all mobile catalog data.

To enable this option, do the following.

1. Log into the Personalization UI.
2. Select your **Dataset**.
3. Navigate to **Settings** > **General Setup**.
4. Under **Advanced Options**, enable **Process Item Data** from **Native Mobile Apps**.

**warning:** Only enable this option once you have tested against a testing dataset. Perzonalization merges catalog data from mobile and web traffic within a dataset. Therefore, a mobile catalog integration could affect items on the web.

Before you start sending catalog data using APIs like [`viewItem(Item)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewitem), first send some test events. For guidance on verifying events and actions being sent, see the [Testing](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/testing.md) guide.

Before sending web and mobile data to the same dataset, confirm that the mobile and web items have the same types and IDs. If the item data for web and mobile are the same, you can send item metadata, such as name, URL, image URL, etc., from mobile. First, confirm that the metadata you send from mobile is the same as on the website. Then include the extra data when creating [`Items`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item-reference/item.md).

**important:** To accept this additional data in Personalization, enable the second checkbox **Also allow the events to create new items and update existing item metadata** when enabling **Process Item Data** for your dataset.

## Next

- For guidance on verifying events and actions being sent, see the [`Testing`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/testing.md) guide.
- For guidance on working with push notifications, see [Push Notifications](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/push-notifications.md).
- For information on custom data campaigns, see [Mobile Data Campaigns](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/mobile-data-campaigns.md).
