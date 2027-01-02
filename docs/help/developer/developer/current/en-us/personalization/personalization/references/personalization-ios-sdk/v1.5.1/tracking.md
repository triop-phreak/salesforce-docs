---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3cf109b2a1b19102a07ad05d3011e915508e02aae4db7d418b61e5f93b1226d
title: Tracking
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.5.1/tracking.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/tracking.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 415422de3d237b6cd46e8f30e035603c4fa4d4678c174fe98cb89fdf3a0e8a31
products:
  - Salesforce Personalization
---
# Tracking

## Tracking Screens

You can set up screen tracking either programmatically or by uploading screens and then dynamically mapping (and later remapping) them to named actions.

For information on naming screens and actions, see [`[EVGContext trackAction:]`](api-reference/EVGContext.md#trackaction:).

### Programmatic

If the screen is showing a particular item, category, or tag (brand, etc.), consider using [`[EVGContext viewItem:]`](api-reference/EVGContext.md#viewitem:), [`[EVGContext viewCategory:]`](api-reference/EVGContext.md#viewcategory:), or [`[EVGContext viewTag:]`](api-reference/EVGContext.md#viewtag:). Otherwise, you can use [`[EVGContext trackAction:]`](api-reference/EVGContext.md#trackaction:).

If you have screen refresh logic, such as "pull to refresh", it's recommended to consider it as a new screen view and call the view/track API there. Typically, you can use a single content-loading method for screen refreshes and a `viewWillAppear` or `viewDidAppear` (your preference).

The following code samples depict how you can set up screen tracking programmatically.

- Objective-C

  ```c
  // Example using viewWillAppear, could consider viewDidAppear
  - (void)viewWillAppear:(BOOL)animated {
      [super viewWillAppear:animated];
      [self refreshScreen];
  }

  - (void)onPullToRefresh {
      [self refreshScreen];
  }

  - (void)refreshScreen {
      // If screen is viewing a product:
      [self.evergageScreen viewItem:[EVGProduct productWithId:@"p123"]];

      // If screen is viewing a category, like women's merchandise:
      [self.evergageScreen viewCategory:[EVGCategory categoryWithId:@"Womens"]];

      // Or if screen is viewing a tag, like some specific brand:
      [self.evergageScreen viewTag:[EVGTag tagWithId:@"SomeBrand" type:EVGTagTypeBrand]];

      // Or maybe screen isn't related to your catalog:
      [self.evergageScreen trackAction:@"User Profile"];

      // ... your content fetching/displaying, etc.
  }
  ```

- Swift

  ```swift
  // Example using viewWillAppear, could consider viewDidAppear
  override func viewWillAppear(_ animated: Bool) {
      super.viewWillAppear(animated)
      refreshScreen()
  }

  private func onPullToRefresh() {
      refreshScreen()
  }

  private func refreshScreen() {
      // If screen is viewing a product:
      evergageScreen?.viewItem(EVGProduct.init(id: "p123"))

      // If screen is viewing a category, like women's merchandise:
      evergageScreen?.viewCategory(EVGCategory.init(id: "Womens"))

      // Or if screen is viewing a tag, like some specific brand:
      evergageScreen?.viewTag(EVGTag.init(id: "SomeBrand", type: EVGTagType.brand))

      // Or maybe screen isn't related to your catalog:
      evergageScreen?.trackAction("User Profile")

      // ... your content fetching/displaying, etc.
  }
  ```

### Code-less Screen Upload and Action Mapping

You can also dynamically map (and remap) screens to actions by uploading screen information to Marketing Cloud Personalization and simply naming the screens in the Personalization UI.

To upload screen information to Personalization, do the following.

1. In the Personalization UI, select the **Dataset**.
2. From the left-hand menu, select **Mobile** > **your app**.
3. Select **Detect New Screens**.
4. Launch your app in `DEBUG` mode with [`[EVGClientConfigurationBuilder useDesignMode]`](api-reference/EVGClientConfigurationBuilder.md#usedesignmode) enabled.
5. Hold down three fingers on the screen in the app for 5 seconds. If you are in the simulator, hold the Alt or Option key and the left mouse button for 5 seconds instead. You should see a dialog confirming you are connected to the Personalization Designer. If Wi-Fi is not detected, you should be prompted whether you wish to proceed or not.
6. Once connected, navigate through the screens of your app. Screen images and metadata are uploaded to Personalization as you navigate through the screens.

After uploading screens, you can set the action for a screen by doing the following.

1. Return to your mobile app in the Personalization UI by selecting your **Dataset**.
2. On the left-hand menu, select **Mobile** > your app.
3. In the **Untracked** section, select a screen.
4. Type an **Action Name**.
5. Select **Update Action**.
6. To see or change screens with actions, explore the **Tracked** section.

When you are done, stop the app or put it in the background to leave design mode. The next time the app is launched or brought to the foreground, it will fetch new configuration and then start sending actions matching the screens as you navigate through them. You can confirm this in the **Event Viewer**, as described in the [Testing](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/testing.md) guide.

**note:** These steps only allow you to map a simple action like [`[EVGContext trackAction:]`](api-reference/EVGContext.md#trackaction:). To map item and catalog interactions, you must still use APIs like [`[EVGContext viewItem:]`](api-reference/EVGContext.md#viewitem:), [`[EVGContext viewCategory:]`](api-reference/EVGContext.md#viewcategory:), etc.

## Tracking Items

The Personalization iOS SDK provides APIs for tracking how the user views and interacts with [`Products`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/item-references/EVGProduct.md), [`Articles`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/item-references/EVGArticle.md), and [`Blogs`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/item-references/EVGBlog.md) (collectively called [`Items`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/item-references/EVGItem.md)). Personalization understands the actions that are possible on these items (view, comment, purchase, etc.) and also how they relate to each other (categories, brands, keywords, etc.).

For more information on available item types, see [Item Reference](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/item-reference.md).

The following code samples depict how to track an item view using [`[EVGContext viewItem:]`](api-reference/EVGContext.md#viewitem:).

- Objective-C

  ```c
    // Example assumes this screen is dedicated to viewing this product
    // If not, you can call viewItem(item) to start and viewItem(null) to end as appropriate
    - (void)refreshScreen {
        // If your catalog is populated from web/etc, product id is the only required field here.
        // You can choose to provide more info (name, description, price, etc) if you potentially
        // want the app to update/expand the catalog. See "Process Catalog/Item Data" section below.
        [self.evergageScreen viewItem:[EVGProduct productWithId:@"p123"]];
    }
  ```

- Swift

  ```swift
  // Example assumes this screen is dedicated to viewing this product
  // If not, you can call viewItem(item) to start and viewItem(null) to end as appropriate
  private func refreshScreen() {
    // If your catalog is populated from web/etc, product id is the only required field here.
    // You can choose to provide more info (name, description, price, etc) if you potentially
    // want the app to update/expand the catalog. See "Process Catalog/Item Data" section below.
    evergageScreen?.viewItem(EVGProduct.init(id: "p123"))
    }
  ```

The following Item APIs are available.

- [`[EVGContext viewItem:]`](api-reference/EVGContext.md#viewitem:)
- [`[EVGContext viewItemDetail:]`](api-reference/EVGContext.md#viewitemdetail:)
- [`[EVGContext viewCategory:]`](api-reference/EVGContext.md#viewcategory:)
- [`[EVGContext viewTag:]`](api-reference/EVGContext.md#viewtag:)
- [`[EVGContext addToCart:]`](api-reference/EVGContext.md#addtocart:)
- [`[EVGContext purchase:]`](api-reference/EVGContext.md#purchase:)
- [`[EVGContext review:]`](api-reference/EVGContext.md#review:)
- [`[EVGContext review:reviewDetails:]`](api-reference/EVGContext.md#review:reviewdetails:)
- [`[EVGContext share:]`](api-reference/EVGContext.md#share:)
- [`[EVGContext comment:]`](api-reference/EVGContext.md#comment:)
- [`[EVGContext favorite:]`](api-reference/EVGContext.md#favorite:)

## Process Catalog/Item Data

To process catalog and item data from mobile, you must first enable **Process Item Data from Native Mobile Apps** in the Personalization UI. This option controls how Personalization processes mobile data about items. By default, Personalization ignores all mobile catalog data. To enable this option, do the following.

To enable this setting, do the following.

1. Select the **Dataset** from the Personalization UI.
2. Click **Settings** > **General Setup**.
3. Under **Advanced Options**, enable **Process Item Data from Native Mobile Apps**.

**important:** Don't enable this option until you've tested against a test dataset. Since Personalization merges catalog data from mobile and web traffic within a dataset, a mobile catalog integration could affect items on the web.

To start sending catalog data using APIs like [`[EVGContext viewItem:]`](api-reference/EVGContext.md#viewitem:), first send some test events. For more information on verifying these test events, see the [Testing](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/testing.md) guide. Before sending web and mobile data to the same dataset, confirm that the mobile and web items have the same types and IDs. If the item data for web and mobile are the same, you can send item metadata, such as name, URL, image URL, etc., from mobile. First, confirm that the metadata you send from mobile is the same as on the website. Then include the extra data when creating [`EVGItems`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/item-references/EVGItem.md). To accept this additional data in Personalization, enable the second checkbox **Also allow the events to create new items and update existing item metadata**.

## Next

- To verify events and actions being sent, see the [Testing](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/testing.md) guide.
- To work with push notifications, see [Push Notifications](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/push-notifications.md).
- For information on custom data campaigns, see [Mobile Data Campaigns Guide](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/mobile-data-campaigns.md).
