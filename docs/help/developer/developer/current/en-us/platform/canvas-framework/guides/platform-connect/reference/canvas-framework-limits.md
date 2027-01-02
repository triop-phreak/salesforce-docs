---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 769a3ad939d3d73df59dda990b74e3f9b249a8e6e4f990026f9e27af9e1bed1f
title: Canvas Limits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/reference/canvas-framework-limits.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-framework-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1147862b8e242614f6d0fbffc79c71643a046a93bba87a2cc83d7d2b3c08f410
products:
  - Salesforce Platform
---

# Canvas Limits

Because Canvas runs in a multitenant environment, limits are enforced to ensure protection of shared resources.

|Description|Limit|
|-----------|-----|
|Number of canvas apps per user that can be displayed on the Chatter tab. Only the first 50 canvas apps are displayed (sorted alphabetically).|50|
|Number of Canvas calls per day per user (24–hour period)|5,000 per Salesforce full user license in the org. This limit is shared across all users in the org. Requests from guest users don’t count against this limit. This limit tracks each Canvas app reload and signed request calls. Other API calls from the Canvas app are counted against the normal org API request limit. When you call a SignedRequest method, two calls are made—one for the method and one for internal logging.|
|Heroku Quick Start calls per day per user|100 Heroku accounts have their own limits on the number of calls you can make.|

**See Also**  


-   [Introducing Canvas](https://developer.salesforce.com/docs/platform/canvas-framework/introducing/canvas-framework-intro.md)
-   [Quick Start](https://developer.salesforce.com/docs/platform/canvas-framework/quick-start-simple/quick-start-simple-intro.md)
-   [Quick Start—Advanced](https://developer.salesforce.com/docs/platform/canvas-framework/quick-start/quick-start-intro.md)

