---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9ef047a5225b5e1f5aa84fff5a13bdee3466ce4d69813160a89382b79cc5d89
title: Record Audio-Only Visual Remote Assistant (VRA) Sessions for Privacy and Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fieldservice_264_vra_audio_only_recording.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_vra_audio_only_recording.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e27914d0e366b35d049adf90e94e8a22825dd31d960f21a24e98a0c9a5dc475d
description: Capture VRA sessions with audio only to meet regulatory requirements, reduce visual privacy risk, and lower cloud storage costs. Agents keep full live video during the call, but only the voice stream is saved to the session archive. The result is a verifiable voice audit trail that keeps personally identifiable information (PII) out of your stored recordings.
products:
  - Cross Cloud
release: "264"
---
# Record Audio-Only Visual Remote Assistant (VRA) Sessions for Privacy and Compliance

Capture VRA sessions with audio only to meet regulatory requirements, reduce visual privacy risk, and lower cloud storage costs. Agents keep full live video during the call, but only the voice stream is saved to the session archive. The result is a verifiable voice audit trail that keeps personally identifiable information (PII) out of your stored recordings.

**Where:** This feature is available in Lightning Experience in Enterprise, Unlimited, and Developer editions with the Field Service managed package and Visual Remote Assistant installed.

**How:** Go to the App Launcher, search for Visual Remote Assistant Configuration, and go to the Session Recording Settings section and enable **Audio-Only Recording**. After you turn it on, VRA sets session audio toggles to active by default, so every recorded session captures the voice stream and no video file is saved. Review archived voice recordings in the Visual History component.

#### See Also

- [_Salesforce Help_: Set Up Visual Remote Assistant for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_intro_visual_assistance.htm&type=5&language=en_US)