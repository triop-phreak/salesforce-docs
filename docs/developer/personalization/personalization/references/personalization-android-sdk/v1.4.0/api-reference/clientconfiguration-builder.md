---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c93a22efc4309700bb61982f2c7eadea163cf02ceb64f44ec0fee41c93d6be2
title: Class ClientConfiguration.Builder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.4.0/api-reference/clientconfiguration-builder.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration-builder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67ce92c0cb8d5547d4658a8fd9394a7c527347452cb1b35f006fd26235f3c57f
products:
  - Salesforce Personalization
---
# Class ClientConfiguration.Builder

Builder for [`ClientConfiguration`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration.md).

```java
public static class ClientConfiguration.Builder
extends java.lang.Object
```

See Also:

- [`Evergage.start(ClientConfiguration)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/evergage.md#startclientconfiguration)
- [`ClientConfiguration`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration.md)

## Methods

| Methods                                                                                 | Description                                                                                                                                                          | Modifier and Type                                               |
| --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| [`account(java.lang.String account)`](#account)                                         | The Personalization account to use.                                                                                                                                  | [`ClientConfiguration.Builder`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration-builder.md) |
| [`build()`](#build)                                                                     | Produces [`ClientConfiguration`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration.md) and resets the builder.                                                                                     | [`ClientConfiguration`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration.md)                 |
| [`dataset(java.lang.String dataset)`](#dataset)                                         | The dataset within the Personalization account to use.                                                                                                               | [`ClientConfiguration.Builder`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration-builder.md) |
| [`usePushNotifications(java.lang.Boolean usePushNotifications)`](#usepushnotifications) | If the app uses Firebase Cloud Messaging, allow Personalization to collect the app's Firebase token in order to support Personalization push notification campaigns. | [`ClientConfiguration.Builder`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration-builder.md) |

### account

```java
public ClientConfiguration.Builder account(java.lang.String account)
```

**See Also**

- [`ClientConfiguration.getAccount()`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration.md#getaccount)

### dataset

```java
public ClientConfiguration.Builder dataset(java.lang.String dataset)
```

**See Also**

- [`ClientConfiguration.getDataset()`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration.md#getdataset)

### usePushNotifications

```java
public ClientConfiguration.Builder usePushNotifications(java.lang.Boolean usePushNotifications)
```

**See Also**

- [`ClientConfiguration.usePushNotifications()`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration.md#usepushnotifications)

### build

```java
public ClientConfiguration build()
```

Produces [`ClientConfiguration`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration.md) and resets the builder.
