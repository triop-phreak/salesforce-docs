---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f84c463cc7b1eab783016d57f13c4821850fd3d75f707ffd03c69257dbb3e13
title: Interaction Event Options in the SalesforceInteractions Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/event-api/event-options-salesforceinteractions.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/event-options-salesforceinteractions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5e25ed2708f1918c941c4c17510b2d420ce0ce7deedd19c29679b152f988ccd
products:
  - Salesforce Personalization
---
# Interaction Event Options in the SalesforceInteractions Namespace

The following code sample details the event options available in the `SalesforceInteractions` namespace in the Personalization module of the Salesforce Interactions SDK.

```javascript
interface ActionEvent<InteractionType extends Interaction> {
    interaction: InteractionType;
    debug?: boolean;
    flags?: boolean;
    user?: User;
    account?: Account;
    source?: Source;
    consents?: Consent[];
    explain?: boolean; // If true, then return additional information in the response about why campaigns did or did not render. Requires authentication.
    pageView?: boolean; // If true, indicates that the event was triggered from a page load.
    time?: number; // The date and time of the event (in milliseconds) elapsed since the UNIX epoch. This field is optional and will be auto-populated with the current time if null.
    performance?: PerformanceMetrics;
    campaignStats?: CampaignStat[],
}
```

## The interaction Object

The `interaction` object has the following structure.

```javascript
{
    interaction: Interaction,
    ...
}
```

### Interaction

You can use the `Interaction` field to capture user engagement data. The `Interaction` field has the following structure.

```javascript
interface Interaction {
  name: string;
}
```

### CatalogObjectInteraction

This type of `Interaction` is used to capture engagement data about catalog objects.

```javascript
interface CatalogObjectInteraction extends Interaction {
    name: CatalogObjectInteractionName;
    catalogObject: CatalogObject;
}

interface CatalogObject {
    type: string;
    id: string;
    attributes?: { [key: string]: any };
    relatedCatalogObjects?: { [catalogObjectType: string]: string[] };
}

enum CatalogObjectInteractionName {
    ViewCatalogObject = 'View Catalog Object',
    ViewCatalogObjectDetail = 'View Catalog Object Detail',
    QuickViewCatalogObject = 'Quick View Catalog Object',
    ShareCatalogObject = 'Share Catalog Object',
    ReviewCatalogObject = 'Review Catalog Object', // This Interaction is not supported in Marketing Cloud Personalization
    CommentCatalogObject = 'Comment Catalog Object',
    FavoriteCatalogObject = 'Favorite Catalog Object'
}

```

#### The location Object

You can use the `location` object to send location data on a `catalogObject` via the Event API or using the Sitemap. The following is an example of how to structure a `catalogObject` to include location data.

```json
"catalogObject": {
    "id": "test_product_one",
    "type": "Product",
    "attributes": {
        "location": {
            "longlat": [-71.1502415, 42.3571222],
            "city": "Boston",
            "stateProvinceCode": "MA",
            "postalCode": "02134",
            "countryNumericCode": "840"
        }
    }
}
```

The following examples depict sending data for locations outside the US.

```json
"catalogObject": {
    "id": "test_product_two",
    "type": "Product",
    "attributes": {
        "location": {
            "longlat": [144.963058, -37.813629],
            "city": "Melbourne",
            "stateProvinceCode": "VIC",
            "postalCode": "3005",
            "countryNumericCode": "036"
        }
    }
}
```

```json
"catalogObject": {
    "id": "test_product_three",
    "type": "Product",
    "attributes": {
        "location": {
            "longlat": [139.691711, 35.689487],
            "city": "Tokyo",
            "stateProvinceCode": "13",
            "postalCode": "100-0004",
            "countryNumericCode": "392"
        }
    }
}
```

### CartInteraction

This type of `Interaction` is used to capture engagement data about the contents of a user's cart.

```javascript
enum CartInteractionName {
    AddToCart = 'Add To Cart',
    RemoveFromCart = 'Remove From Cart',
    ReplaceCart = 'Replace Cart'
}

interface CartInteraction extends Interaction {
    name: CartInteractionName;
}

interface AddToCartInteraction extends CartInteraction {
    name: CartInteractionName.AddToCart;
    lineItem: LineItem;
}

interface RemoveFromCartInteraction extends CartInteraction {
    name: CartInteractionName.RemoveFromCart;
    lineItem: LineItem;
}

interface ReplaceCartInteraction extends CartInteraction {
    name: CartInteractionName.ReplaceCart;
    lineItems: LineItem[];
}

```

**note:** At this time, the [Personalization Event Stream report](https://developer.salesforce.com/docs/marketing/personalization/web-integration/sitemap-event-validation.md#event-validation-using-the-event-stream-report) doesn't display `ReplaceCart` interactions. Instead, if you use `SalesforceInteractions.CartInteractionName.ReplaceCart`, the associated `ReplaceCart` interactions appear in the Event Stream report as "View Cart" interactions.

### OrderInteraction

This type of `Interaction` is used to capture engagement data about the items in a user's order. Only the `PurchaseOrderInteraction` affects and updates a user's current order.

```javascript
interface Order {
    id: string;
    lineItems?: LineItem[];
    totalValue?: number;
    currency?: string;
    attributes?: { [key: string]: any };
}

enum OrderInteractionName {
    Purchase = 'Purchase',
    Preorder = 'Preorder',
    Cancel = 'Cancel',
    Ship = 'Ship',
    Deliver = 'Deliver',
    Return = 'Return',
    Exchange = 'Exchange'
}

interface OrderInteraction extends Interaction {
    name: OrderInteractionName;
    order: Order;
}

interface PurchaseOrderInteraction extends OrderInteraction {
    name: OrderInteractionName.Purchase;
    order: Order;
}

interface PreorderOrderInteraction extends OrderInteraction {
    name: OrderInteractionName.Preorder;
    order: Order
}

interface CancelOrderInteraction extends OrderInteraction {
    name: OrderInteractionName.Cancel;
    order: Order
}

interface ShipOrderInteraction extends OrderInteraction {
    name: OrderInteractionName.Ship;
    order: Order
}

interface DeliverOrderInteraction extends OrderInteraction {
    name: OrderInteractionName.Deliver;
    order: Order
}

interface ReturnOrderInteraction extends OrderInteraction {
    name: OrderInteractionName.Return;
    order: Order
}

interface ExchangeOrderInteraction extends OrderInteraction {
    name: OrderInteractionName.Exchange;
    order: Order
}

```

### Line Item

A `LineItem` represents a single item in a cart or transaction. A `LineItem` object has the following structure.

```javascript
interface LineItem {
  catalogObjectType: string;
  catalogObjectId: string;
  quantity: number;
  price: number;
  currency?: string;
  attributes?: { [key: string]: any }; // Include sku under attributes
}
```

The following table describes the properties that a `LineItem` object accepts.

| Property            | Value Type                                      | Description                                                                                                                                                                              |
| ------------------- | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `catalogObjectType` | String                                          | The type representing the catalog object.                                                                                                                                                |
| `catalogObjectId`   | String                                          | A unique ID representing the catalog object.                                                                                                                                             |
| `quantity`          | Number                                          | The number of catalog objects in the line item.                                                                                                                                          |
| `price`             | Number                                          | The price of the catalog object in the line item. **Important:** `price` is mandatory only when using `LineItem` in a purchase or cart interaction, and optional for other interactions. |
| `currency`          | String                                          | Optional. Currency code of purchase. If currency is unspecified or `null`, it defaults to the dataset's configured currency.                                                             |
| `attributes`        | `{[key: string]: string \| number \| boolean }` | Optional. Key-value pairs that are stored as metadata on the `LineItem`. You can include `sku` within `attributes`.                                                                      |

The following is an example of a line item used within an `AddToCart` interaction.

```javascript
// Example: Without SKU
{
	interaction: {
		name: "Add To Cart",
		lineItem: {
			catalogObjectType: "Product",
			catalogObjectId: "product-1",
			quantity: 1,
			price: 9.99,
			currency: "USD",
			attributes: {
				giftWrapping: 1
			}
		}
	}
}

// Example: With SKU
{
	interaction: {
		name: "Add To Cart",
		lineItem: {
			catalogObjectType: "Product",
			quantity: 1,
			price: 9.99,
			currency: "USD",
			attributes: {
				sku: {
					id: "sku12345"
				}
			}
		}
	}
}
```

**note:** At this time, the Personalization Event Stream doesn't display `price` for `AddToCart` events.

## The consent Object

The `consent` field accepts an array of consent objects for the user. The following table describes the various properties available in the `consent` object.

| Property   | Value Type | Description                                                  |
| ---------- | ---------- | ------------------------------------------------------------ |
| `purpose`  | String     | The purpose for the consent. For example, `Personalization`. |
| `provider` | String     | The consent provider                                         |
| `status`   | String     | The consent status. For example, `OptIn` or `OptOut`         |

## The debug Object

The `debug` object contains fields that help investigate issues that could arise when developing campaigns.

The following table describes the properties available in the `debug` object.

| Property       | Value Type | Description                                                                                                                                                                                                                                                                       |
| -------------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `testMessages` | String     | A comma-separated list of campaign experience IDs to be forced to return in the event, ignoring rules that otherwise prevent the campaign from returning. Alternatively, you can use the string value `true` to return all campaigns in testing mode but all rules are respected. |

## The flags Object

The `flags` object contains properties that alter default event processing. By default, all flags are `false` if not present on the event.

The following table describes the various properties available in the `flags` object.

| Property         | Value Type | Description                                                                                                                                                      |
| ---------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `noCampaigns`    | Boolean    | If `true`, don’t return campaigns in the response.                                                                                                               |
| `nonInteractive` | Boolean    | If `true`, a visit isn’t created (or updated) for the given user in the event. Additionally, no visit referrer nor originating referrer is created for the user. |

## Source

The `Source` object contains properties that help describe where an event is coming from. This object has the following structure.

```javascript
interface Source {
    channel?: string,
    application?: string,
    pageType?: string,
    url?: string,
    urlReferrer?: string,
    locale?: string,
    contentZones?: string,
    configVersion?: number,
    userAgent?: string,
    clientIp?: string,
    operatingSystem?: string // only applicable for mobile events
    operatingSystemVersion?: string // only applicable for mobile events
    device?: string // only applicable for mobile events
    surveyId?: string // set through the Survey Gear
    surveyStartTime?: string // set through the Survey Gear
}
```

The following table describes the various properties available in the `Source` object.

| Property                 | Value Type | Description                                                                                                                                                                            |
| ------------------------ | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `channel`                | String     | The originating source of the event (For example, `Web`, `MobileApp`, `CallCenter`).                                                                                                   |
| `application`            | String     | The originating application level source of the event (For example, `ReactApp`, `3rdParty`, `ReactNative`)                                                                             |
| `pageType`               | String     | The type of page from which you’re sending the event (For example, `PDP`, `Blog`, `Pricing`).                                                                                          |
| `url`                    | String     | The URL of the page from which you’re sending the event.                                                                                                                               |
| `urlReferrer`            | String     | The previous URL visited by the user. `urlReferrer` is populated from `document.referrer` by default on the web. It can be overwritten in the sitemap to any other value if necessary. |
| `locale`                 | String     | The locale of the current page, as defined by ISO 639 alpha-2 language codes and ISO 3166 alpha-2 country codes (For example, `en_US`, `de_DE`).                                       |
| `contentZones`           | `string[]` | An array of content zones on the current page.                                                                                                                                         |
| `configVersion`          | Number     | Version number of the configuration for the SDK.                                                                                                                                       |
| `userAgent`              | String     | The user agent for the event. `userAgent` is populated automatically but can be overwritten if necessary                                                                               |
| `clientIp`               | String     | The IP Address sending the event. `clientIp` is populated automatically but can be overwritten if necessary                                                                            |
| `operatingSystem`        | String     | Only applicable for mobile events.                                                                                                                                                     |
| `operatingSystemVersion` | String     | Only applicable for mobile events.                                                                                                                                                     |
| `device`                 | String     | Only applicable for mobile events.                                                                                                                                                     |
| `surveyId`               | String     | The ID of the survey being submitted. Set automatically for events sent through the Survey Gear                                                                                        |
| `surveyStartTime`        | String     | The start time of the survey being submitted. Set automatically for events sent through the Survey Gear                                                                                |

## The User Object

The `User` object describes the user associated with an event.

```javascript
interface User {
  anonymousId?: string;
  identities?: {
    [key: string]: string,
  };
  attributes?: {
    [key: string]: string | number | boolean,
  };
  profileObjects?: {
    [profileObjectType: string]: ProfileObject[],
  };
}
```

The following table describes the various properties available in the `user` object.

| Property         | Value Type                                         | Description                                                                                                                                                                 |
| ---------------- | -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `anonymousId`    | String                                             | The ID of an anonymous user.                                                                                                                                                |
| `identities`     | `[key: string]: string`                            | Key-value pairs that are stored as identity information of a user.                                                                                                          |
| `encryptedId`    | String                                             | The encrypted ID returned from an event that contains the ID field. Encrypted IDs are returned in the response to events that provide identities.                           |
| `attributes`     | `{ [key: string]: string \| number \| boolean }`   | Key-value pairs that are stored as metadata on the user. These attributes must be defined in the platform.                                                                  |
| `profileObjects` | `{ [profileObjectType: string]: ProfileObject[] }` | Key-value pairs of profile objects that are stored as metadata on the user. Profile objects, their attributes, and related catalog objects must be defined in the platform. |

### Profile Object

You can use the `profileObjects` field to send new or update existing profile objects via the Event API or using the Web SDK. You can send multiple profile objects of one type or multiple types in a single event.

```javascript
interface ProfileObject {
  id: string;
  relatedCatalogObjects?: { [catalogObjectType: string]: string[] };
  attributes?: { [key: string]: string | number | boolean };
}
```

**note:** To enable **Strict Profile Object Security**, log on to the Personalization UI and navigate to **Settings** > **Catalog and Profile Objects** > **User Profile Object Settings**. Enabling this setting restricts profile object updates to authenticated event sources such as ETL and Event API calls that use `channel: Server` and the `/authevent` endpoint. After it’s enabled, updates to profile objects from unauthenticated channels such as `Web` are ignored.

**important:** - If an event causes a user to exceed 100 profile objects of a specific type, the 100 most recent objects are retained based on their creation date.
- You can’t selectively update the fields of a profile object. You can only replace each instance of a profile object entirely. If you're updating an existing profile object, fields in the incoming event entirely replace the user's existing profile object fields.
- You can't entirely replace a set of profile objects of a given type with another set or an empty set. For example, an event with `profileObjects: { Lease: [] }` doesn't clear out all `Leases` on that given user.
- You can only create new or replace existing profile objects with Event API calls and not remove them.

The following table describes the properties that a `ProfileObject` accepts.

| Property                | Value Type                                       | Description                                                                                                                           |
| ----------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                    | String                                           | The ID of a Profile Object.                                                                                                           |
| `relatedCatalogObjects` | `{ [catalogObjectType: string]: string[] }`      | Related catalog objects key-value pairs. These related catalog objects must be defined in the platform.                               |
| `attributes`            | `{ [key: string]: string \| number \| boolean }` | Attribute key-value pairs that are stored as metadata on the profile object record. These attributes must be defined in the platform. |

The following example depicts sending a single “Lease” profile object record with attributes and related catalog objects.

```json
"profileObjects": {
    "Lease": [
        {
            "id": "55X1V44",
            "relatedCatalogObjects": {
                "Color": ["red", "blue"],
                "Make": ["car company"]
            },
            "attributes": {
                "duration": 365,
                "startDate": 1641502977863
            }
        }
    ]
}
```

## The Account Object

The `Account` object describes the account associated with an event.

```javascript
interface Account {
  id?: string;
  attributes?: {
    [key: string]: string | number | boolean,
  };
}
```

The following table describes the various properties available in the `account` object.

| Property     | Value Type                                       | Description                                                                                                   |
| ------------ | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| `id`         | String                                           | The ID of an account.                                                                                         |
| `attributes` | `{ [key: string]: string \| number \| boolean }` | Key-value pairs that are stored as metadata on the account. These attributes must be defined in the platform. |

## The PerformanceMetrics Object

The `PerformanceMetrics` object has properties that measure loading, parsing, and network performance.

```javascript
interface Performance {
  sdkLoadTimeMs?: number;
  sdkParseTimeMs?: number;
  pageLoadTimeMs?: number;
  networkTimeMs?: number;
}
```

The following table describes the various properties available in the `PerformanceMetrics` object.

| Property         | Value Type | Description                                                                    |
| ---------------- | ---------- | ------------------------------------------------------------------------------ |
| `sdkLoadTimeMs`  | Number     | (Web SDK) Time, in milliseconds, for the network to load the web SDK.          |
| `sdkParseTimeMs` | Number     | (Web SDK) Time, in milliseconds, for the beacon to be parsed during page load. |
| `pageLoadTimeMs` | Number     | (Web SDK) Time, in milliseconds, for the DOM to load.                          |
| `networkTimeMs`  | Number     | (Web SDK) Time, in milliseconds, for the previous request to return.           |

## The campaignStats Object

You can use the `campaignStats` object to track campaign statistics for an associated event.

For more information on sending campaign statistics on the web, refer to the [Campaign Stats Tracking](https://developer.salesforce.com/docs/marketing/personalization/campaign-development/templates/campaign-stats-tracking.md) documentation.

The `campaignStats` object has the following structure.

```javascript
{
    ...
    {
        campaignStats: CampaignStat[]
    }
    ...
}
```

### The CampaignStat Object

The `CampaignStat` object has the following structure.

```javascript
{
    experienceId: string,
    stat: "Impression" | "Click" | "Dismissal",
    control: boolean,
    catalog: {
        <ItemType>: string[]
    }
}
```

The following table describes the properties a `CampaignStat` object accepts.

| Property       | Value Type                               | Description                                                                                                    |
| -------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `experienceId` | String                                   | The experience ID of the campaign on which the given statistic is being tracked                                |
| `stat`         | `"Impression" \| "Click" \| "Dismissal"` | The type of statistic being tracked.                                                                           |
| `control`      | Boolean                                  | If `true`, the statistic is tracked for the control group of the given experience.                             |
| `catalog`      | `{ <ItemType>: string[] }`               | A mapping of catalog item types to a list of corresponding item IDs on which to attribute the given statistic. |

The following is an example of a mapping of catalog item types.

```javascript
...
catalog: {
    Product: ["product1", "product2"]
}
...
```
