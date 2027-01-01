---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e62beb7048905dc70f6e5b86668394466869225255cbeffd218109bbfc2d6f4d
title: Accelerate Transcription and Insights with Vendor Transcripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_sales_eci_vendor_transcripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_eci_vendor_transcripts.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5c83a06bd5956f96e76bead0a2540914b8e2ef4ddc571a1fffda4aae086a6b2
description: With Vendor Transcript Processing, your sales teams can quickly access call summaries and critical call insights. Sales managers can quickly deliver coaching tips to their reps and see how they’re doing. Existing ECI customers can toggle the feature on. New customers have it auto-enabled and can’t turn it off.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Accelerate Transcription and Insights with Vendor Transcripts

With Vendor Transcript Processing, your sales teams can quickly access call summaries and critical call insights. Sales managers can quickly deliver coaching tips to their reps and see how they’re doing. Existing ECI customers can toggle the feature on. New customers have it auto-enabled and can’t turn it off.

**Where:** This change applies to Einstein Conversation Insights in Lightning Experience. Einstein Conversation Insights is available in Enterprise, Performance, Unlimited, and Agentforce 1 Sales editions.

**Why:** Use vendor transcripts for video call processing instead of our native transcription service to speed up processing time.

**How:** Vendor Transcript Processing is on by default for orgs newly enabling Einstein Conversation Insights. The feature can’t be turned off after it’s enabled.

![Vendor Transcript Processing setup section in Salesforce Go](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/sales/eci_vendor_setup.png)

To enable Vendor Transcript Processing, from Salesforce Go, enter Einstein Conversation Insights under Features. Then enable **Vendor Transcript Processing**.

In order to ensure that transcriptions are available in Salesforce, we recommend that you turn on auto-transcribe in your video provider’s setup page. This ensures that you don’t miss processing any calls that you might forget to transcribe. More information is available on each provider’s site:

- [Google Meet](https://workspaceupdates.googleblog.com/2024/10/admin-settings-for-automatic-google-meet-recording-transcripts-take-notes-with-gemini.html)
- [Microsoft Teams](https://learn.microsoft.com/en-us/microsoftteams/meeting-transcription-captions)
- [Zoom](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0065911)

#### See Also

- [_Salesforce Help:_ Connect Video Recording Providers](https://help.salesforce.com/s/articleView?id=sales.ci_setup_recording_providers_video.htm&language=en_US)
- [_Salesforce Help:_ Vendor Transcript Processing](https://help.salesforce.com/s/articleView?id=sales.eci_vendor_transcript.htm&language=en_US)