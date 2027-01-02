---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 218dc74f13385b29be6778660ffc36f83f50eb2ce542bbc60fabb7ac9eac0d55
title: Pro-Code Mobile Personalization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/mobile-integration/configure-mobile-personalization/personalize-mobile-experiences-procode.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-procode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63912561ebbe9c667599351e91d5ee0f87881351e031d481b41a00598cda263d
products:
  - Salesforce Personalization
---
# Pro-Code Mobile Personalization

Pro-code mobile personalization gives you full control over the Decisioning API. Instead of using a pre-built SDK plugin, you call `fetchDecisions()` directly, parse the response, and render personalized content in your own UI - and you're responsible for reporting engagement yourself.

## How It Works

1. The host app initializes the native Data 360 and Personalization modules of the Unified SDK on startup.
2. You call `fetchDecisions()` with the personalization point API Name(s) you want content for.
3. The SDK requests a decision from the backend and returns a `DecisionsResponse`.
4. You parse the response and render your own UI with the returned content.
5. You report `View` and `Click` engagement manually using the SDK's tracking APIs.

## Prerequisites

Pro-code integration depends on the same underlying native SDKs as the low-code path. Before integrating:

- Complete the [Data 360 Engagement Mobile SDK](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk.html) setup for identity, consent, and behavioral data collection.
- Configure a Mobile Connector in Data 360 and obtain your **CDP_APP_ID** and **CDP_ENDPOINT** from your Data Cloud administrator.

## Platform Guides

- [iOS Integration](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-ios.md)
- [Android Integration](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-android.md)

## When to use

Pro-code integration is best when you need multiple personalization points in a single request, or a zone lifecycle that isn't tied to UI rendering. For a full comparison, see [Low-Code vs. Pro-Code](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences.md#low-code-vs-pro-code).
