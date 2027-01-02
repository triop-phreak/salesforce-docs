---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdd20dc78e38e3db2f757b90372ef0a2d08f3e3d337358c811700b82ba1d0360
title: Progress Indicators
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-in-app/guides/ios-progress-indicators.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-in-app/guide/ios-progress-indicators.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a40b23a79697754c196bd02974aeefd741779b69b86465d64a95e29b16cf7d1
products:
  - Digital Engagement
---
# Progress Indicators

Set the `AgentConfiguration` parameter in the `UIConfiguration` object to `false` to use an animated ellipses typing indicator instead of a progress indicator. This will only affect progress indicators of service reps, not progress indicators of AI agents and bots.

**important:** This feature requires version 1.9.0 or later of the Enhanced In-App Chat SDK.


This article applies to the following implementations:

| UI SDK | Core SDK |
| :----: | :------: |
|   ✅   |          |


```
/**
 * Setting the useProgressIndicators property to false changes the progress
 * indicator to the animating ellipses.
 */
let configuration = UIConfiguration(serviceAPI: <String>, organizationId: <String>, developerName: <name>, conversationId: <UUID>)
configuration.agentConfiguration = AgentConfiguration(useProgressIndicators: false)
```
