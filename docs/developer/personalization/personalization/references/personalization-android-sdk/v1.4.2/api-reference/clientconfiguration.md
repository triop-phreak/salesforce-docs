---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 875a7092a296521aa47180ededde9548948d91f8842afb5e3a0b5d3c2e2c4481
title: Class ClientConfiguration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.4.2/api-reference/clientconfiguration.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d1515085f0daca77fd8a82644147c573952f91b280b8e8ad82e1463b1a65f12
products:
  - Salesforce Personalization
---
# Class ClientConfiguration

Marketing Cloud Personalization Android configuration, provided by the client in [`Evergage.start(ClientConfiguration)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/evergage.md#startclientconfiguration), built using [`ClientConfiguration.Builder`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration-builder.md).

```java
public class ClientConfiguration
extends java.lang.Object
```

**See Also**

- [`Evergage.start(ClientConfiguration)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/evergage.md#startclientconfiguration)
- [`ClientConfiguration.Builder`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration-builder.md)

## Nested Classes

| Nested Class                                                    | Description                        | Modifier and Type |
| --------------------------------------------------------------- | ---------------------------------- | ----------------- |
| [`ClientConfiguration.Builder`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration-builder.md) | Builder for `ClientConfiguration`. | `static class`    |

## Methods

| Methods                                           | Description                                                                                                                                                          | Modifier and Type | Required? |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- | --------- |
| [`getAccount()`](#getaccount)                     | Account within Personalization to use.                                                                                                                               | String            | Yes       |
| [`getDataset()`](#getdataset)                     | Dataset within the Personalization account to use.                                                                                                                   | String            | Yes       |
| [`usePushNotifications()`](#usepushnotifications) | If the app uses Firebase Cloud Messaging, allow Personalization to collect the app's Firebase token in order to support Personalization push notification campaigns. | Boolean           | No        |

### getAccount

```java
public String getAccount()
```

Account within Personalization to use.

### getDataset

```java
public String getDataset()
```

**Required** - Dataset within the Personalization account to use.

### usePushNotifications

```java
public Boolean usePushNotifications()
```

If the app uses Firebase Cloud Messaging, allow Personalization to collect the app's Firebase token in order to support Personalization push notification campaigns.

If unspecified, defaults to `false`.

For more information, see [Push Notifications](https://developer.salesforce.com/docs/marketing/personalization/references/push-notifications.md).

**See Also**

- [`Evergage.setFirebaseToken(String)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/evergage.md#setfirebasetoken)
