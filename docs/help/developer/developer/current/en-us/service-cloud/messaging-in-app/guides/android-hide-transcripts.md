---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12357b288cc28b2cfcc902b6a1a0721f5a65feebbf61a130343e26f28e20dfc8
title: Hide Transcripts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-in-app/guides/android-hide-transcripts.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-in-app/guide/android-hide-transcripts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4704c30d7ed3fc073851dcd6ba5045c7bf20f24c7755a2a231298956fb43ce9a
products:
  - Digital Engagement
---
# Hide Transcripts

Use the [`TranscriptConfiguration` parameter in the `UIConfiguration` class](https://salesforce-async-messaging.github.io/messaging-in-app-android/sdk/core/com.salesforce.android.smi.core.data.domain.remoteConfiguration/-transcript-configuration/index.html?query=typealias%20TranscriptConfiguration%20=%20com.salesforce.android.smi.network.internal.dto.response.remoteconfig.TranscriptConfiguration) to hide the transcript button in the participant client menu.

This article applies to the following implementations:

| UI SDK | Core SDK |
| :----: | :------: |
|   ✅   |          |

**important:** This feature requires version 1.7.0 or later of the Enhanced In-App Chat SDK.


```
// Hide the transcript option from the menu. Setting the allowTranscriptDownload property to true hides the transcript option from the end user.
@Parcelize
data class TranscriptConfiguration(
    val allowTranscriptDownload: Boolean = true
) : Parcelable
```
