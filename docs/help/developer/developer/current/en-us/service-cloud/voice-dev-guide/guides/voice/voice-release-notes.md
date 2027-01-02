---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8db00b3ca3467b4b0326be19f843b88e1dfddd8fe11bec27a96259abee2e9d00
title: Salesforce Voice with Telephony Providers Implementation Guide Release Notes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-release-notes.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-release-notes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c00a2fb1679f0a71acd0d323c302b407069b749c8c4f0034c17c3b357a05e24
products:
  - Service Cloud Voice
---

# Salesforce Voice with Telephony Providers Implementation Guide Release Notes

This section describes recent changes that have been made to this guide.

To see the latest feature updates for Voice, visit Voice release notes in the Contact Center section of [Service release notes](https://help.salesforce.com/s/articleView?id=release-notes.rn_service.htm).

## Updates for Winter ’27

- Added Chile (CL), Hong Kong (HK), South Korea (KR), and Thailand (TH) as supported `countryCode` values for [Reserve a Routable Number](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-reserve-routable-number.md).
- Added [JwtTokenRotatorFunction Lambda Function](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-jwtrotator.md) content.
- Added Colombia (CO) and Singapore (SG) as supported `countryCode` values for [Reserve a Routable Number](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-reserve-routable-number.md) Telephony Integration API.
- Updated [CTRDataSyncFunction Lambda Function](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-ctrdatasyncfunction.md):

  - Noted that the CallAcceptDateTime value is an empty string if a call never connected on the vendor side.
  - Provided more context about CallDurationInSeconds and clarified how the value is calculated.

## Updates for Summer ’26

- Updated the [Request a Callback](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-callback.md) Telephony Integration API for new scheduled callbacks and callback preview functionality.
- Rebranded the Service Cloud Voice Implementation Guide as the Salesforce Voice for Telephony Providers Implementation Guide to align with the recent product name change.

## Updates for Spring ’26

- Added this release notes page to serve as a changelog for this guide.
- Added the [Route a Voice Call](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-route-call.md) API to the Telephony Integration API.
- Added the [Request a Callback](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-callback.md) API to the Telephony Integration API.
- Updated the [InvokeTelephonyIntegrationApiFunction Lambda Function](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-invoketelephonyintegration.md) for the new APIs to route a voice call and request a callback.
