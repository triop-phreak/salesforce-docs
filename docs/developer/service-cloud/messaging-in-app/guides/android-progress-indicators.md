---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c302b91131778f5b11a66f6d46e1c2eb6465fa6c06005673b8c45478ae195e28
title: Progress Indicators
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-in-app/guides/android-progress-indicators.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-in-app/guide/android-progress-indicators.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38f8e96a3cccd1967dc6ef9d4dd78b5f8ff1d07b3d9fd422f771dc725c48abdd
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
// Setting the useProgressIndicators property to false changes the progress indicator to the animating ellipses.
@Parcelize
data class AgentConfiguration(
val useProgressIndicators: Boolean = false
) : Parcelable
```
