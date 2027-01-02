---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05edb004a7ddedc242f7336584bbfac40e3963ef1f56400f5fc5aa500ad6f08e
title: Consent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/interactions-sdk/guides/c360a-api-consent.md
canonical_url: https://developer.salesforce.com/docs/data/salesforce-interactions-sdk/guide/c360a-api-consent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89b237a78b06f5ed33eb92b777c43a89f004df9192789469351d248bd8300534
products:
  - Data 360
---
# Consent

The Salesforce Interactions SDK is designed to fully respect user privacy and doesn’t store or transmit any collected data until it has been granted explicit consent. If your site has existing consent management features, you must integrate them with the SDK to signal the user's consent status.

The SDK waits for a valid `Opt In` signal before beginning data collection.

## Provide User Consent to the SDK

There are two primary ways to provide or update the user's consent status in the SDK:

- During [Initialization](https://developer.salesforce.com/docs/data/salesforce-interactions-sdk/guide/c360a-api-initialization.md) for first load
- Using `updateConsents()` for real-time changes

The recommended approach is to provide a JavaScript `Promise` for the `consent` object within the `SalesforceInteractions.init()` configuration. The SDK waits for the `Promise` to resolve before it starts collecting data. The `Promise` must resolve with an array of consent data objects, as shown in this example.

```javascript
SalesforceInteractions.init({
  consents: new Promise((resolve) => {
    // This function will resolve the Promise when the user takes an action.

    // Example: User clicks the button that grants consent
    document.getElementById("opt-in").addEventListener(
      "click",
      () => {
        resolve([
          {
            provider: "Test Provider",
            purpose: SalesforceInteractions.ConsentPurpose.Tracking,
            status: SalesforceInteractions.ConsentStatus.OptIn,
          },
        ]);
      },
      { once: true },
    );

    // Example: User clicks the button that revokes consent
    document.getElementById("opt-out").addEventListener(
      "click",
      () => {
        resolve([
          {
            provider: "Test Provider",
            purpose: SalesforceInteractions.ConsentPurpose.Tracking,
            status: SalesforceInteractions.ConsentStatus.OptOut,
          },
        ]);
      },
      { once: true },
    );
  }),
});
```

## Consent Methods

### getConsents()

Use the `getConsents()` method to retrieve the current consent state. This method returns the currently stored consent statuses along with metadata about when the status was last updated and when it was last included in a transmitted event.

The syntax for this method is `getConsents(): ConsentWithMetadata[]`.

Here's an example of using the `getConsents()` method.

```javascript
const currentConsent = SalesforceInteractions.getConsents();
// currentConsent => [{ consent: {...}, lastUpdatedTime: Date, lastSentTime: Date }]
```

For details on the structure of the `Consent` and `ConsentWithMetadata` objects, see [Consent Data](https://developer.salesforce.com/docs/data/salesforce-interactions-sdk/guide/c360a-api-consent-data.md).

### updateConsents()

Use the `updateConsents()` method to update a user's consent status at any time after the initial SDK configuration. For example, when a user changes their consent preferences mid-session.

The syntax for updating consent using this method is `SalesforceInteractions.updateConsents(consents: Consent | Consent[]): void`. The `updateConsents` method accepts either a single `Consent` object or an array of `Consent` objects and does not return a value.

Here's an example of calling the `updateConsents()` method directly from a third-party consent management provider's event handler.

```javascript
// Example: Calling directly from your OneTrust or custom consent management provider's code
// When the user opts in
SalesforceInteractions.updateConsents({
  purpose: SalesforceInteractions.ConsentPurpose.Tracking,
  provider: "OneTrust",
  status: SalesforceInteractions.ConsentStatus.OptIn,
});

// When the user opts out and revokes tracking
SalesforceInteractions.updateConsents({
  purpose: SalesforceInteractions.ConsentPurpose.Tracking,
  provider: "OneTrust",
  status: SalesforceInteractions.ConsentStatus.OptOut,
});
```
