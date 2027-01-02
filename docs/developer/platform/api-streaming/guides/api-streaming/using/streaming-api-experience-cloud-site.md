---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4be7d599bd44dc4361a625670ac815f223831e8db315267955a9a101da32bf42
title: Using an Experience Cloud Site with Streaming API-Based Features
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/streaming-api-experience-cloud-site.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/streaming-api-experience-cloud-site.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec2cabbc567df496e7aa6d9e45f458e76a9bba03ad2ea4c535b99717c513a936
products:
  - Salesforce Platform
---

# Using an Experience Cloud Site with Streaming API-Based Features

If you use an Experience Cloud site and enable features that use Streaming API in the background, such as in-app or push notifications, HTTP POST requests are sent to the `/cometd/` endpoint. Sending many CometD requests can be problematic sometimes and can cause hitting HTTP request rate limits. If your Experience Cloud site is hosted on a third-party Content Delivery Network (CDN), the HTTP POST requests will be sent to the CDN. The volume of requests depends on the number of users that are simultaneously logged in to the site. Each logged-in user gets their own Streaming API session so the more users are logged in, the more POST requests are generated.

