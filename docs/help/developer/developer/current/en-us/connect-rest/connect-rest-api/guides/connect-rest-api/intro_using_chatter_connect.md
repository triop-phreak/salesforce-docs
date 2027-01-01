---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d8a321a65d516c06a630078359377a6e40b24dddd32af8e4c5c94d06c2270d4
title: When to Use Connect REST API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/intro_using_chatter_connect.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_using_chatter_connect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44d7a28e2da9fc259d14669e22da1cc4df3971bad876ae93ba8c007d73bedfff
products:
  - Salesforce Platform
---
# When to Use Connect REST API

Is Connect REST API the right API for you?

Use Connect REST API to:

- Build a mobile app.
- Integrate a third-party web application with Salesforce so it can notify groups of users about events.
- Display a feed on an external system, such as an intranet site, after users are authenticated.
- Make feeds actionable and integrated with third-party sites. For example, an app that posts a Chatter item to X (formerly Twitter) whenever the post includes #tweet hashtag.
- Create simple games that interact with the feed for notifications.
- Creating a custom, branded skin for Chatter for your organization.

## How Is Connect REST API Different from Other Salesforce APIs?

Connect REST API differs from REST API in multiple ways, including:

- Data is structured for rendering on websites and mobile devices.
- Returned information is localized to the user’s time zone and language.
- Changed values that are tracked in a feed are returned as value-pair representations.
- Rate limiting for [Chatter REST API resources](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter) (a subset of Connect REST API resources) is per user, per application, per hour. Requests to resources that don’t require Chatter count toward the [Salesforce Platform total API request allocations](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm), which are per org and span a 24-hour period.

If needed, extract an ID from REST API and use it in requests to Connect REST API.

## Connect in Apex

Many Connect REST API resource actions are exposed as static methods on Apex classes in the `ConnectApi` namespace. This namespace is also referred to as _Connect in Apex_. Use Connect in Apex to develop applications on the Lightning Platform without using HTTP callouts from Apex.

The documentation for Connect in Apex is available in the _Apex Developer Guide_ and the _Apex Reference Guide_.

## See Also

- [Connect REST API Limits](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_rate_limits.md)
