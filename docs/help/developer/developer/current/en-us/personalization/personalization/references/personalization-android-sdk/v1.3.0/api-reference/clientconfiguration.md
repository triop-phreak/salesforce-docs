---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f9002de0d806b4228d3039cbe2b6478fccc5efe26358814678da6cb8f4d529c
title: Class ClientConfiguration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.3.0/api-reference/clientconfiguration.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a930ad2ccad443e594c0dd5094986a88e64897b906a7f65aa0657a0535628796
products:
  - Salesforce Personalization
---
# Class ClientConfiguration

Marketing Cloud Personalization Android configuration, provided by the client in [`Evergage.start(ClientConfiguration)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/%3Cevergage.md#start(clientconfiguration)>), built using [`ClientConfiguration.Builder`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration-builder.md).

```java
public class ClientConfiguration
extends java.lang.Object
```

**Since**

1.3.0

**See Also**

- [`Evergage.start(ClientConfiguration)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/%3Cevergage.md#start(clientconfiguration)>)
- [`ClientConfiguration.Builder`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration-builder.md)

## Nested Classes

| Nested Class                                                    | Description                        | Modifier and Type |
| --------------------------------------------------------------- | ---------------------------------- | ----------------- |
| [`ClientConfiguration.Builder`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration-builder.md) | Builder for `ClientConfiguration`. | `static class`    |

## Methods

| Methods                                           | Description                                                                                                                                                          | Modifier and Type  | Required? |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ | --------- |
| [`getAccount()`](#getaccount)                     | Account within Personalization to use.                                                                                                                               | `java.lang.String` | Yes       |
| [`getDataset()`](#getdataset)                     | Dataset within the Personalization account to use.                                                                                                                   | `java.lang.String` | Yes       |
| [`usePushNotifications()`](#usepushnotifications) | If the app uses Firebase Cloud Messaging, allow Personalization to collect the app's Firebase token in order to support Personalization push notification campaigns. | No                 |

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
