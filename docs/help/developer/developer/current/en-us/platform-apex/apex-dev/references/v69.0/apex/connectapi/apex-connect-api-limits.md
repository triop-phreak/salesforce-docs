---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dcc26d266dc134972b8147b9b44244e31736cc5907920bb937cd11c64d5e2f7
title: Understanding Limits for ConnectApi Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/connectapi/apex-connect-api-limits.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connect-api-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac8b5a33e3ebf2231b2830eda91b0aef4af514a28e0b35475af90258908eea06
products:
  - Salesforce Platform
---

# Understanding Limits for `ConnectApi` Classes

Limits for methods in the `ConnectApi` namespace are different than the limits for other Apex classes.

For classes in the `ConnectApi` namespace, every write operation costs one DML statement against the Apex governor limit. `ConnectApi` method calls are also subject to rate limits. Most `ConnectApi` method calls count toward the [Salesforce Platform total API request allocations](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm), which are per org and span a 24-hour period. Only `ConnectApi` method calls that require Chatter are subject to a per user, per namespace, per hour rate limit. The documentation for every `ConnectApi` method indicates whether Chatter is required. When you exceed the rate limit, a `ConnectApi.RateLimitException` is thrown. Your Apex code must catch and handle this exception.

When testing code, a call to the Apex `Test.startTest` method starts a new rate limit count. A call to the `Test.stopTest` method sets your rate limit count to the value it was before you called `Test.startTest`.
