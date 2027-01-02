---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ebd836e01ca571172d5723340ed8161e8396d387711fde0816be5aaceda6df2b
title: Call Recordings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-record-calls.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-record-calls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e44fd4d44f04045846433c336361ddfea712765ac360f2c63bb2e69b1733069
products:
  - Service Cloud Voice
---

# Call Recordings

Each voice call supports one call recording. If a participant is added to the call, each of the component voice calls can be updated to list the recording URL and duration details.

During the [Post-Call Call Telephony Record (CTR) Sync](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-setup-post-call-ctr.md), you can call the [Update Voice Call API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_update.htm) with the following fields to add call recording information to a voice call.

- **recordingLocation:** A complete call recording URL. This URL belongs to your domain, and can be accessed only if the rep is logged into the telephony system through SSO or a login page. Otherwise, the rep sees a message indicating that they don’t have access or need to log into the phone system. This URL can be a public URL or a URL only accessible through a rep SSO or login page.
- **totalHoldDuration:** The total number of seconds the call was on hold. If an audio recording doesn’t include hold time, this value is zero.
- **agentInteractionDuration:** The total number of seconds the call wasn’t on hold.

**note:** The call recording duration shown in the Call Audio Player is the sum of the agentInteractionDurationand and totalHoldDuration values. If this sum doesn’t equal the recording’s actual duration, the recording might appear to end before or after the boundaries of the slider.

![Call audio player window.](https://developer.salesforce.com/media/voice-pt-dev-guide/call_audio_player.png)

The callDurationInSeconds field on voice calls is determined by calculating the difference between the startTime and endTime fields, and is unrelated to call recording duration.

**note:** The date in the top-right corner of the media player is the call’s start time, and it matches the start time shown in the Voice Call details. If the date doesn’t display properly on an inbound call, verify that:

- The start time is sent correctly when calling the Create Voice Call API
- The start time in the Voice Call details is correct

**Trusted URL:** To allow recordings to be loaded, add your domain as a Trusted URL in Salesforce Setup. To learn more, see [Manage Trusted URLs](https://help.salesforce.com/articleView?id=trusted_urls_manage.htm).

**Example and testing:** See [Use the Demo Connector](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-demo-connector.md) for a demonstration of calling [Update Voice Call API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_update.htm) with a recording URL and duration details. The recording link is capped at 1,000 characters and must not exceed this length. The Call Recording section in the Voice Call Simulator enables you to experiment with the recording feature.

![Call recording window.](https://developer.salesforce.com/media/voice-pt-dev-guide/call_recording.png)

## getSignedRecordingUrl

In order to provide recording URLs based on the vendorCallKey, Salesforce Voice Call ID, or recordingUrl inserted via [Update Voice Call API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_update.htm), vendors can implement Service Cloud Connector API getSignedRecordingUrl in their connectors. This API accepts vendorCallKey, callId, recordingUrl as parameters and returns a SignedRecordingUrlResult object.

The vendor specifies _hasSignedRecordingUrl_ as true. When the recording component loads, Salesforce issues a request to the Service Cloud Connector API getSignedRecordingUrl to get the recording URL for the Voice Call. Using this method, the vendor can provide updated recording URLs when requested by the Voice Call Recording component.

```nolang
// Create a signed recording url capability
function getCapabilities() {
   return new CapabilitiesResult({
        hasSignedRecordingUrl: true
   });
}

function getSignedRecordingUrl(recordingUrl, vendorCallKey, callId) {
   // Implementation goes in here
}
```

## Pause and Resume Recording

Reps can pause and resume recording while on a call. This feature can be used when call participants want to share confidential details and don’t want them to be recorded.

Implement these Service Cloud Connector APIs to allow users to pause and resume recording:

- pauseRecording(call)
- resumeRecording(call)

![Omni-Channel utility with recording button highlighted.](https://developer.salesforce.com/media/voice-pt-dev-guide/call_control_recording.png)

## Universal Call Recording Playback

Contact centers can be configured so that you can share voice calls (and the associated voice call recordings) with other users in your contact center. This feature can be enabled with the **Universal Call Recording Access** checkbox on the contact center record details page.

This feature applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect

|                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------- |
| [View supported editions](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&language=en_US&type=5). |

To view this configuration setting, the following requirements must be met:

1.  Partners must set the `supportsUniversalCallRecordingAccess` capability to true in their [ConversationVendorInfo](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationvendorinfo.htm) object.
2.  The contact center must be connected to the partner telephony system.
3.  The Apex integration class must implement the `RecordingMediaProvider` interface. This interface includes the `getSignedUrls` method, which is called to fetch the signed recording URL from the partner telephony system for loading the voice call recording playback.

After these requirements are met, check **Let any Salesforce user listen to this contact center’s recordings**.

![Universal call recording checkbox](https://developer.salesforce.com/media/voice-pt-dev-guide/voice_pt_universal_call_recording.png)

When a warning dialog appears, click **Allow**.

![Allow universal call recording](https://developer.salesforce.com/media/voice-pt-dev-guide/voice_pt_universal_call_recording_allow.png)

**warning:** Users who aren’t part of the contact center can hear unredacted recordings. See [this known issue](https://issues.salesforce.com/issue/a02Ka00000eNxZYIA0/for-service-cloud-voice--salesforce-users-who-are-not-added-to-call-center-are-able-to-listen-to-un-redacted-call-recordings).

**See Also**

- [_Service Cloud Connector API Reference_](https://developer.salesforce.com/docs/service/service-connector-api/overview)

- [_Service Cloud Connector API Reference_: Get Started with the Service Cloud Connector API](https://developer.salesforce.com/docs/service/service-connector-api/guide/service-connector-api-get-started.html)
