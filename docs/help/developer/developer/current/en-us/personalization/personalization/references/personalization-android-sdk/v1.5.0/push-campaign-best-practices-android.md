---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cac1fc5b2def948682f1f0b3c25f2fe38d4aa72ff3400b4108c706e9352a1b7
title: Push Campaign Best Practices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.5.0/push-campaign-best-practices-android.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/push-campaign-best-practices-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfa70fabf8dfb70a317ff4108edb9d4ab4c7a9cdfc3cad882c9e301dbd1448e8
products:
  - Salesforce Personalization
---
# Push Campaign Best Practices

This section covers best practices for managing push tokens, tracking delivery metrics, and personalizing campaigns in the Android SDK. Follow these practices to improve token reliability, maximize delivery visibility, and optimize campaign performance.

## Push Token Lifecycle

- Make sure you enable push in the SDK by using [`usePushNotifications(true)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/clientconfiguration.md#usepushnotifications).
- Call [`setFirebaseToken()`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#setfirebasetoken) during every app launch sequence. Don't limit this call to instances when Firebase issues a new token.
- Call [`Evergage.getInstance().setFirebaseToken(token)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#setfirebasetoken) from [`FirebaseMessagingService.onNewToken()`](https://firebase.google.com/docs/reference/android/com/google/firebase/messaging/FirebaseMessagingService#public-void-onnewtoken-string-token).
- When a token changes, during an app reinstallation or a new token issuance by Firebase, the SDK captures both the previous and new tokens and forwards them to the platform. The platform then deactivates the deprecated token and activates the new one.
- Tokens are associated with the most recent user set using [`setUserId`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#setuserid). As a result, push campaigns target only the most recent user for each token.
- To view a user's registered push endpoints such as their platform, status, and last update timestamp, use the user profile page in the Personalization UI.

## Token Validation and Send-Time Behavior

- The SDK doesn't send empty or null tokens to the server. The SDK ignores duplicate tokens.
- Tokens are accepted only when the user grants notification permissions at the OS level.
- During send time, the platform automatically skips users without a valid, enabled token.
- Empty token updates are discarded by the platform.
- If a device switches between multiple users, the push token is automatically transferred. The token is deactivated on the previous user profile and activated on the new user profile.
- Each user can have up to 10 push endpoints per app per platform combination.
- There is no pre-send API to check token coverage. To evaluate token availability, track campaign send metrics by comparing the number of eligible endpoints against actual sends.

## Push Delivery Feedback and Campaign Metrics

### Immediate Feedback

- The platform detects invalid or disabled tokens at send time, prompting the system to automatically disable the endpoint for all future sends.
- An expired Firebase server key causes immediate campaign failures that are reflected in the campaign's error count.

### Asynchronous Feedback

- When Firebase reports that a message wasn't delivered (due to an invalid token or an unregistered device), the platform logs the event and increments the campaign's delivery failure count.

### Campaign Performance Metrics

The Personalization UI surfaces the following metrics to track campaign delivery and engagement:

- Send requests
- Sends by platform/channel
- Send errors
- Delivery failures and delivery failure rate
- Clickthroughs and clickthrough rate

### Clickthrough Tracking

Clickthrough tracking on Android requires a manual call to [`trackClickthrough(Intent)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/%3Capi-reference/context.md#trackclickthrough(intent)>) or [`trackClickthrough(Map)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/%3Capi-reference/context.md#trackclickthrough(map)>) when handling notification taps.

### Delivery Validation Limitation

Firebase doesn't acknowledge successful message delivery. The platform infers successful delivery only when no upstream gateway failure is returned. To best measure confirmed delivery, monitor the Clickthrough Rate.

## Push Message Personalization

### Send-Time Personalization

Contextualize push message titles and bodies per recipient at send time using dynamic variables. Supported data types include:

- User Attributes: `${user.attributes.firstName}`

- Account Data: `${account.attributes.companyName}`

- Location Data: `${user.location.city}`

- Product or Item Data: `${item.name}, ${item.price}, ${item.imageUrl}`

### Advanced Experimentation & Targeting

Use automatic user assignments in a campaign to deploy multiple experiences.

- User Percentage (A/B Testing): Splits audiences by percentage with sticky assignments to make sure that the user experience stays consistent.

- Rules-Based Targeting: Evaluates segment and attribute criteria to match users to specific experiences.

- Multivariate Testing (MVT): Allocates traffic to percentage-based test groups across dimensions.

### Dynamic Product Recommendations

Automatically select tailored product recommendations for your users based on user behavior. This feature is powered by the recommendations engine, custom query-based selections, or contextual algorithms, and includes a configurable lookback window for historical behavioral data.

### Platform-Specific Payloads

Configure distinct JSON data payloads for iOS and Android within a single unified campaign. These payload configurations support the ingestion of dynamic variables.

### Control Groups

Use built-in holdout groups to isolate target segments and accurately measure the incremental impact and lift of your push campaigns.

## Android-Specific Considerations

- Android 8+ requires notification channels. The SDK doesn't create notification channels automatically, therefore, make sure the app creates the channels.
- Android 13+ requires `POST_NOTIFICATIONS` runtime permission.
