---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c116090a651aeb0e1f88ea530b37b7f1843460e9e092c81afdaa24eac738d53
title: Consent Management (Version 3.x)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-engagement-mobile-sdk/guides/c360a-api-engagement-mobile-sdk-consent-management-v3.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-consent-management-v3.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9de1c312d21ab4070b801b35eabb3227799f13a936bf7629d8c73e5dcbbb0f7f
products:
  - Data 360
---
# Consent Management (Version 3.x)

The Engagement Mobile SDK provides a comprehensive, managed solution for handling user consent regarding the collection and transmission of event data. This feature is essential for compliance with privacy regulations such as GDPR, CCPA, and other regional privacy laws that require explicit user consent before collecting personal data.

Your mobile application is responsible for:

- **Presenting clear consent options** to device owners about data collection practices
- **Collecting user preferences** through appropriate UI components (consent dialogs, settings screens, etc.)
- **Setting the Data 360 Module consent property** based on user choice
- **Handling consent changes** when users modify their preferences
- **Storing consent state** persistently across app sessions

The SDK automatically manages data collection behavior based on the consent state you set, ensuring compliance and providing a seamless user experience.

## Consent States

This table describes the Data 360 Module consent states.

| iOS Values        | Android Values    | Description                                                                                                                                                                                                            |
| ----------------- | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Consent.optIn`   | `Consent.OPT_IN`  | In this state, events are transmitted to the configured Data 360 endpoint for collection. If queued events are present, the Data 360 Module transmits them immediately to Data 360.                                    |
| `Consent.optOut`  | `Consent.OPT_OUT` | In this state, events created by the mobile application are ignored by the SDK. The events are never queued or transmitted off the device. If queued events are present, the Data 360 Module deletes them from memory. |
| `Consent.pending` | `Consent.PENDING` | The default consent value for a newly initialized Data 360 Module. This state cannot be set manually — it is managed by the SDK. Only `optIn` and `optOut` can be assigned. See the platform-specific behavior below.  |

### Pending State Behavior

The `pending` state behaves differently on each platform:

- **iOS:** Engagement and profile events are **blocked** — they are neither queued nor transmitted. Lifecycle and behavior events (app foreground/background, screen views) are allowed through, as they are needed to bootstrap a session. Once `optIn` is set, a new `deviceId` is generated and the SDK begins transmitting.
- **Android:** Events are **queued locally** while consent is pending. If the user opts in, queued events are flushed and transmitted to Data 360. If the user opts out, queued events are deleted without being sent.

## Grant or Revoke Consent

The Data 360 Module can't transmit events from a mobile device to Data 360 until the mobile application has collected customer consent for data collection.

If no prior consent has been set, then the initial state is pending. See the consent states table for platform-specific behavior during the pending state. If consent is granted, events begin transmitting to Data 360 (on Android, any queued events are flushed). If revoked, any queued events are deleted.

```
import Cdp

// when a user consents to data collection — property style
CdpModule.shared.consent = .optIn

// when a user does not consent to data collection — property style
CdpModule.shared.consent = .optOut

// method style (equivalent; also Objective-C compatible)
CdpModule.shared.setConsent(consent: .optIn)
```

```
import com.salesforce.marketingcloud.cdp.CdpSdk
import com.salesforce.marketingcloud.cdp.consent.Consent

// when a user consents to data collection
CdpSdk.requestSdk { sdk -> sdk.consent = Consent.OPT_IN }

// when a user does not consent to data collection
CdpSdk.requestSdk { sdk -> sdk.consent = Consent.OPT_OUT }

// Consent.PENDING cannot be set manually — attempting to assign it
// throws an IllegalArgumentException
```

## Read Consent State

Access the current state of consent in the Data 360 Module:

```
let consent = CdpModule.shared.getConsent()
```

```
CdpSdk.requestSdk { sdk ->
  val consent = sdk.consent
}
```
