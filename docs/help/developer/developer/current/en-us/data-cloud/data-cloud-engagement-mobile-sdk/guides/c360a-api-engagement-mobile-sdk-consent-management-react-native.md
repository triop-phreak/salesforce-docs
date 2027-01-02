---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76eee6dedbde00ac84c1195fce59cd31a595d55f5f638f6f359321d0006b72e8
title: Use the React Native Consent API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-engagement-mobile-sdk/guides/c360a-api-engagement-mobile-sdk-consent-management-react-native.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-consent-management-react-native.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8243b175a3f6be5f9c7ed5c8332cb284d2085fc516a42e9553bba5d611fb99dc
products:
  - Data 360
---
# Use the React Native Consent API

To read and write a user's consent state from JavaScript in React Native apps, use the `@salesforce-data-cloud/react-native-cdp` package. The package bridges React Native to consent state in the Data 360 native SDK. It provides one interface for iOS and Android.

**important:** This package doesn't initialize Data Cloud, collect tracking events, or personalize content. Before React Native starts, configure and initialize the Marketing Cloud (SFMC) SDK and the Data Cloud SDK in your native code.

## Package Specifications

The package supports these framework, platform, and native SDK versions.

| Property             | Specification                             |
| :------------------- | :---------------------------------------- |
| Package              | `@salesforce-data-cloud/react-native-cdp` |
| Version              | `1.0.0`                                   |
| License              | Apache-2                                  |
| React support        | `18.3` or `19`                            |
| React Native support | `0.76` or later, but earlier than `0.86`  |
| iOS                  | iOS 15.1 or later                         |
| Android              | API level 26 or later, Java 17            |
| iOS native SDK       | `MarketingCloud-Cdp 3.0.2`                |
| Android native SDK   | `com.salesforce.marketingcloud:cdp 3.0.1` |

## Install the Package

To install the package, run:

```
npm install @salesforce-data-cloud/react-native-cdp
```

## Native Setup Requirements

Check architecture support for your React Native version, and then complete the native configuration for iOS and Android.

### Architecture Support

React Native architecture support depends on the framework version.

| React Native Version  | Supported Architecture                   |
| :-------------------- | :--------------------------------------- |
| `0.76` through `0.81` | Legacy Architecture and New Architecture |
| `0.82` through `0.85` | New Architecture only                    |

### Native Configuration

- **Autolinking**: The package registers its native module automatically. On iOS, after you install the package, run `cd ios && pod install`.
- **Native initialization**: Initialize the native SDKs in your host app, typically in `AppDelegate.swift` on iOS and `MainApplication.kt` on Android. For a working example of native initialization and consent API usage, see the `example/` directory in the package repository.
- **Android Maven repositories**: Include the Salesforce Maven repositories in the Gradle build scripts of your host Android app.
- **Build-time configuration**: Tenant-specific `APP-ID` and `ENDPOINT` are static build-time properties that you configure in native code. They aren't runtime input from users.

## Imports and Public Exports

Import the `DataCloudModule` object to access the consent methods, as shown in the repository example.

```
import {
  DataCloudModule,
  DataCloudError,
  ErrorCode,
  type ConsentState,
  type WritableConsentState,
} from '@salesforce-data-cloud/react-native-cdp'
```

The package provides these exports.

| Export                 | Type              | Description                                                                  |
| :--------------------- | :---------------- | :--------------------------------------------------------------------------- |
| `DataCloudModule`      | object            | The canonical API surface. Contains `getConsent` and `setConsent`.           |
| `getConsent`           | function          | Named export function. Identical to `DataCloudModule.getConsent`.            |
| `setConsent`           | function          | Named export function. Identical to `DataCloudModule.setConsent`.            |
| `default`              | object            | Default export. Alias of `DataCloudModule`.                                  |
| `ConsentState`         | type              | Values that `getConsent()` returns: `'opt_in'`, `'opt_out'`, or `'pending'`. |
| `WritableConsentState` | type              | Values that `setConsent()` accepts: `'opt_in'` or `'opt_out'`.               |
| `DataCloudError`       | class             | Standard exception class that the package throws when an operation fails.    |
| `ErrorCode`            | constant and type | Stable mapping of failure codes.                                             |

## Types

The package exports two types for consent values: `ConsentState` and `WritableConsentState`.

### ConsentState

`ConsentState` describes the state returned by `getConsent()`. All values are lowercase strings.

| Value     | Description                                                                                         |
| :-------- | :-------------------------------------------------------------------------------------------------- |
| `opt_in`  | The user is explicitly opted in.                                                                    |
| `opt_out` | The user is explicitly opted out.                                                                   |
| `pending` | The native state is pending or unset. Unrecognized future native enum values also map to `pending`. |

**note:** Malformed bridge values don't map to `pending`. The operation rejects with `E_NATIVE_FAILURE` instead.

### WritableConsentState

`WritableConsentState` is the type that `setConsent()` accepts. It represents the consent choices that a user can make.

- `'opt_in'`
- `'opt_out'`

**note:** Your app can't write `'pending'` as an argument to `setConsent()`. TypeScript rejects it at compile time.

## Methods

The `DataCloudModule` object provides two methods for reading and writing consent state: `getConsent()` and `setConsent()`.

### getConsent()

Reads the current native consent state.

```
const consent: ConsentState = await DataCloudModule.getConsent()
```

**Return value**: `Promise<ConsentState>` that resolves to `'opt_in'`, `'opt_out'`, or `'pending'`.

**Rejections**: The method throws `DataCloudError` with one of these codes.

| Error Code          | Rejection Condition                                               |
| :------------------ | :---------------------------------------------------------------- |
| `E_SDK_NOT_READY`   | The native SDK isn't ready within 10 seconds.                     |
| `E_SDK_UNAVAILABLE` | The native module or React Native bridge instance is unavailable. |
| `E_NATIVE_FAILURE`  | The native read fails or returns an invalid value.                |

### setConsent()

Writes an explicit user consent choice to the native SDK.

| Parameter | Type                   | Accepted Values           |
| :-------- | :--------------------- | :------------------------ |
| `consent` | `WritableConsentState` | `'opt_in'` or `'opt_out'` |

```
await DataCloudModule.setConsent('opt_in')
await DataCloudModule.setConsent('opt_out')
```

**Return value**: `Promise<void>` that resolves when the synchronous native setter completes.

**important:** A resolved `setConsent()` promise confirms only that the native setter returned synchronously. It doesn't confirm that the consent choice was saved to persistent storage. It also doesn't confirm event processing or data delivery to a server.

**Rejections**: Throws `DataCloudError` with one of these codes.

| Error Code          | Rejection Condition                                               |
| :------------------ | :---------------------------------------------------------------- |
| `E_INVALID_CONSENT` | The supplied value isn't `'opt_in'` or `'opt_out'`.               |
| `E_SDK_NOT_READY`   | The native SDK isn't ready within 10 seconds.                     |
| `E_SDK_UNAVAILABLE` | The native module or React Native bridge instance is unavailable. |
| `E_NATIVE_FAILURE`  | The native write operation fails.                                 |

## Error Handling

When an API request fails, the package throws a `DataCloudError`. Use the error properties to identify and handle the failure.

### DataCloudError Properties

| Field     | Type      | Description                                               |
| :-------- | :-------- | :-------------------------------------------------------- |
| `name`    | string    | Fixed string identifier: `'DataCloudError'`.              |
| `code`    | ErrorCode | One of the standardized error codes in the next table.    |
| `message` | string    | Human-readable explanation of the error.                  |
| `cause`   | unknown   | Optional. The original rejection or underlying exception. |

### Error Codes

Use this guidance to respond to each error code.

| Error Code          | Meaning                                                          | Guidance                                                                                                            |
| :------------------ | :--------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------ |
| `E_INVALID_CONSENT` | The write value is invalid.                                      | Pass only `'opt_in'` or `'opt_out'`.                                                                                |
| `E_SDK_NOT_READY`   | The native SDK times out after waiting 10 seconds for readiness. | Verify native initialization. Retry only in response to an explicit user action. Avoid automatic retries in a loop. |
| `E_SDK_UNAVAILABLE` | The native module is missing, or the bridge is disconnected.     | Rebuild the native app binary. Reloading JavaScript isn't enough.                                                   |
| `E_NATIVE_FAILURE`  | A native layer operation fails.                                  | Inspect `message` to investigate the unexpected native runtime error.                                               |

### Error Handling Pattern

This pattern catches a failed `setConsent()` call and logs the error code and message.

```
try {
  await DataCloudModule.setConsent('opt_out')
} catch (error) {
  if (error instanceof DataCloudError) {
    console.error(`[${error.code}] ${error.message}`)
  }
}
```

## Integration Guidelines

Apply these guidelines when integrating the consent APIs into your app.

- **Await write calls before dependent logic.** Always `await` a write call before dependent reads or other downstream logic.

```
await DataCloudModule.setConsent('opt_in')
const consent = await DataCloudModule.getConsent()
```

- **Manage UI state.** Disable interactive controls while an asynchronous consent operation is in progress.

- **Use a single writer.** If your app also integrates `@salesforce-personalization/react-native-personalization`, maintain only one JavaScript consent writer across your codebase.

- **Avoid automatic retries.** The 10-second timeout for `E_SDK_NOT_READY` reflects SDK readiness. Trigger retries only from user actions, not from automated retry loops.

## Code Example

This React Native component reads the current consent state when it mounts and lets the user opt in or opt out. The `update()` function awaits `setConsent()` before it calls `getConsent()`, as the Integration Guidelines recommend. The component adapts `example/src/App.tsx` from the package repository.

```
import { useEffect, useState } from 'react'
import { Pressable, Text } from 'react-native'
import {
  DataCloudModule,
  type ConsentState,
  type WritableConsentState,
} from '@salesforce-data-cloud/react-native-cdp'

export function ConsentExample() {
  const [consent, setConsentState] = useState<ConsentState | null>(null)
  const [busy, setBusy] = useState(false)

  const refresh = async () => {
    setBusy(true)
    try {
      setConsentState(await DataCloudModule.getConsent())
    } finally {
      setBusy(false)
    }
  }

  const update = async (next: WritableConsentState) => {
    setBusy(true)
    try {
      await DataCloudModule.setConsent(next)
      setConsentState(await DataCloudModule.getConsent())
    } finally {
      setBusy(false)
    }
  }

  useEffect(() => {
    void refresh()
  }, [])

  return (
    <>
      <Text>{consent ?? 'unknown'}</Text>
      <Pressable disabled={busy} onPress={() => void refresh()}>
        <Text>Refresh</Text>
      </Pressable>
      <Pressable disabled={busy} onPress={() => void update('opt_in')}>
        <Text>Opt In</Text>
      </Pressable>
      <Pressable disabled={busy} onPress={() => void update('opt_out')}>
        <Text>Opt Out</Text>
      </Pressable>
    </>
  )
}
```

## See Also

- [_Salesforce Personalization Developer Guide_: React Native Low-Code Integration](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-lowcode-reactnative.html)
- [Integrate Your Mobile Applications](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk.md)
