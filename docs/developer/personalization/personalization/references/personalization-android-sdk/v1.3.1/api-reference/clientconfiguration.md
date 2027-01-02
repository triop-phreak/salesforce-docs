---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e739af8e50c285f95d1bd4bee94c6ac399f593789812ab628dbe80c3433ff99
title: Class ClientConfiguration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.3.1/api-reference/clientconfiguration.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 971f947283ca1fb80c3f76d60123b19878818e6fbf3e39d6e61f68eefafc2e38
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
public java.lang.String getAccount()
```

Account within Personalization to use.

### getDataset

```java
public java.lang.String getDataset()
```

**Required** - Dataset within the Personalization account to use.

### usePushNotifications

```java
public java.lang.Boolean usePushNotifications()
```

If the app uses Firebase Cloud Messaging, allow Personalization to collect the app's Firebase token in order to support Personalization push notification campaigns.

If unspecified, defaults to `false`.

For more information, see [Push Notifications](https://developer.salesforce.com/docs/marketing/personalization/references/push-notifications.md).

**See Also**

- [`Evergage.setFirebaseToken(String)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/evergage.md#setfirebasetoken)
