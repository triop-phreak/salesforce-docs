---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a62666ba4de971ececf03c87ff625b6e8efafb53c0c7c0806c3a7d63bab3db41
title: Connect REST API Limits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/intro_rate_limits.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_rate_limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8dc0050a08cff336fe619420d0c50f1243a87e2a4692dbf874fdcfe8daf8e261
products:
  - Salesforce Platform
---
# Connect REST API Limits

Most Connect REST API requests are subject to the same rate limits as other Salesforce APIs. Only requests to Chatter REST API resources (a subset of Connect REST API resources) are subject to a per user, per application, per hour rate limit. When you exceed the rate limit, Connect REST API resources return a 503 Service Unavailable error code.

## Rate Limits

Only requests to [Chatter REST API resources](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter) are subject to a per user, per application, per hour rate limit. The documentation for every Chatter resource specifies that Chatter is required. Requests to resources that don’t require Chatter count toward the [Salesforce Platform total API request allocations](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm), which are per org and span a 24-hour period.

**note:** Load, performance, and other system issues can prevent some limits from being reached. Limits can change without notice. Ensure that your applications make efficient use of available requests and gracefully handle the 503 error code.

For applications using a session ID from Salesforce, the rate limit is per user, per hour—there isn’t a separate bucket for applications. All applications the user accesses with a session ID use this general quota. To take advantage of the per user, per application, per hour limit, use OAuth tokens.

To build apps that don’t hit the rate limit, use these guidelines.

- If you hit limits when running tests, use multiple users to simulate a real-world scenario.
- When polling for feed updates, don’t exceed 1 poll per minute (60 polls per hour). To return more results in one request, increase the page size.
- When polling for private messages, don’t exceed 60 polls per hour.
- To avoid making multiple requests, cache metered static assets such as file and dashboard renditions (group and user profile pictures are not metered).
- Set up two client apps: one for automated testing and one for manual testing and development. Don’t share client apps with other developers.
- Use a unique client app for the production environment.
- Don’t share client apps between applications.

**important:** To extract data, use REST API or SOAP API to operate on sObjects. Do not use Connect REST API to extract data.

Salesforce Platform REST API rate limits and query language work better for these use cases.

- Migrate or synchronize user profiles between systems.
- Create analytic applications.
- Write queries that return records and fields.

## Integer Limits

Connect REST API supports most 64-bit integers. Integers greater than 2<sup>31</sup>-1 and less than 10<sup>18</sup> must be in quotes. Integers larger than 10<sup>18</sup> aren’t supported.

## See Also

- [When to Use Connect REST API](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_using_chatter_connect.md)
